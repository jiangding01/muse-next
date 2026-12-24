/**
 * M3 T4 B5：W-DISK 的两个拒绝用例（matrix）——目标只读（三平台）与目标被其它进程占用（仅 Windows）。
 *
 * - 两者都断言：未提交、错误码、目标零改动、无残留临时文件；障碍解除后同一凭据能再次保存（失败只由该障碍造成）。
 * - Windows 上普通 Save 在产品里是无操作（编辑未开放），这里经 IPC 直接验证 main 的保存能力。
 * - 占用只覆盖「允许读、不允许替换」：连读都不共享的占用会在读指纹时失败（`file-modified-on-disk`），不在本用例范围。
 */

import { spawn } from 'node:child_process';
import { renameSync } from 'node:fs';
import { chmod, readFile } from 'node:fs/promises';

import { openActive } from './casesCapability';
import { codeOf, diskFacts, grantedId, requestTarget, SAVED_SOURCE, saveAsTo, saveDir, saveTo, scoreFile, temps } from './casesSave';
import { expectEqual, SECOND_SOURCE, verdict } from './context';
import type { SmokeCase } from './context';
import { withTimeout } from './harness';

const READ_ONLY_MODE = 0o444;
const WRITABLE_MODE = 0o644;

const outcomeOf = (reply: Record<string, unknown>): { outcome: unknown; code: unknown } => ({ outcome: reply.outcome, code: codeOf(reply) });

const saveReadonlyRefused: SmokeCase = {
  id: 'save.readonly-refused',
  run: async (ctx) => {
    const dir = await saveDir(ctx);
    const current = await scoreFile(dir, 'current.jcx');
    const other = await scoreFile(dir, 'other.jcx', SECOND_SOURCE);
    const window = await ctx.windows.create();
    const ticket = await openActive(ctx, window, current);
    const problems: string[] = [];
    const refused = { outcome: 'not-committed', code: 'permission-denied' };
    try {
      await chmod(current, READ_ONLY_MODE);
      await chmod(other, READ_ONLY_MODE);
      const before = [await diskFacts(current), await diskFacts(other)];
      expectEqual(problems, 'save refused', outcomeOf(await saveTo(window, ticket, SAVED_SOURCE)), refused);
      const target = grantedId(await requestTarget(ctx, window, other, ticket.capabilityId));
      expectEqual(problems, 'save-as refused', outcomeOf(await saveAsTo(window, target, ticket.documentId, ticket.capabilityId, SAVED_SOURCE)), refused);
      expectEqual(problems, 'files untouched', [await diskFacts(current), await diskFacts(other)], before);
      expectEqual(problems, 'temp files', await temps(dir), []);
    } finally {
      // Windows 上只读文件不能删除：无论成败都恢复可写，运行目录才能清理。
      await chmod(current, WRITABLE_MODE);
      await chmod(other, WRITABLE_MODE);
    }
    expectEqual(problems, 'save after restoring', (await saveTo(window, ticket, SAVED_SOURCE)).outcome, 'saved');
    expectEqual(problems, 'bytes after restoring', await readFile(current, 'utf8'), SAVED_SOURCE);
    return verdict(problems);
  },
};

const HOLD_TIMEOUT_MS = 15_000;
const RELEASE_TIMEOUT_MS = 5_000;
const BUSY_CASE_TIMEOUT_MS = 45_000;

/**
 * 占用脚本：两个文件都以 `FileShare.Read` 打开成功后才打印 `held`，stdin 到 EOF 后释放。
 * `Stop` 使打开失败立即终止脚本，不会误报 `held`。路径经环境变量传入，不拼进脚本。
 */
const HOLD_SCRIPT = [
  "$ErrorActionPreference = 'Stop'",
  "$first = [IO.File]::Open($env:MUSE_HOLD_FIRST, 'Open', 'Read', 'Read')",
  "$second = [IO.File]::Open($env:MUSE_HOLD_SECOND, 'Open', 'Read', 'Read')",
  "[Console]::Out.WriteLine('held')",
  '[Console]::Out.Flush()',
  'while ($null -ne [Console]::In.ReadLine()) { }',
  '$first.Dispose()',
  '$second.Dispose()',
].join('; ');

/** 用另一个进程占住两个文件；占用生效后返回释放函数（等到该进程退出），失败时该进程已退出。 */
async function holdFiles(first: string, second: string): Promise<() => Promise<void>> {
  const child = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', HOLD_SCRIPT], {
    env: { ...process.env, MUSE_HOLD_FIRST: first, MUSE_HOLD_SECOND: second },
    stdio: ['pipe', 'pipe', 'pipe'],
    windowsHide: true,
  });
  let output = '';
  let diagnostics = '';
  const exited = new Promise<void>((resolve) => {
    child.once('close', () => resolve());
    child.once('error', (error) => {
      diagnostics += error.message;
      resolve();
    });
  });
  const held = new Promise<void>((resolve, reject) => {
    child.stdout.on('data', (chunk: Buffer) => {
      output += chunk.toString('utf8');
      if (/^held\r?$/m.test(output)) resolve();
    });
    void exited.then(() => reject(new Error('file holder exited early')));
  });
  child.stderr.on('data', (chunk: Buffer) => {
    diagnostics += chunk.toString('utf8');
  });
  // 占用进程先退出时关闭 stdin 会报 EPIPE；结论由 exited 给出。
  child.stdin.on('error', () => undefined);

  const release = async (): Promise<void> => {
    child.stdin.end();
    await withTimeout(exited, RELEASE_TIMEOUT_MS, 'file holder release').catch(() => {
      child.kill();
    });
    await exited;
  };
  try {
    await withTimeout(held, HOLD_TIMEOUT_MS, 'file holder start');
  } catch (error) {
    await release();
    // 该用例只在 CI 上运行：启动超时与提前退出都带上占用进程的错误输出。
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`${reason}; stderr: ${diagnostics.replace(/\s+/g, ' ').trim()}`);
  }
  return release;
}

/** 直接替换被占用的文件，返回实际 errno；替换意外成功返回 null。 */
function renameErrno(from: string, to: string): string | null {
  try {
    renameSync(from, to);
    return null;
  } catch (error) {
    return error instanceof Error && 'code' in error ? String(error.code) : 'unknown';
  }
}

const saveTargetBusy: SmokeCase = {
  id: 'save.target-busy',
  timeoutMs: BUSY_CASE_TIMEOUT_MS,
  run: async (ctx) => {
    const dir = await saveDir(ctx);
    const current = await scoreFile(dir, 'current 占用.jcx');
    const other = await scoreFile(dir, 'other.jcx', SECOND_SOURCE);
    const probe = await scoreFile(dir, 'probe.jcx', 'probe');
    const window = await ctx.windows.create();
    const ticket = await openActive(ctx, window, current);
    const before = [await diskFacts(current), await diskFacts(other)];
    const problems: string[] = [];
    const refused = { outcome: 'not-committed', code: 'target-busy' };
    const release = await holdFiles(current, other);
    let errno: string | null = null;
    try {
      // 先证明占用真实生效并记录实际 errno；不成立就立即结束，避免连带失败掩盖原因。
      errno = renameErrno(probe, current);
      if (errno === null || !['EBUSY', 'EPERM', 'EACCES'].includes(errno)) return verdict([`rename over held file: ${String(errno)}`]);
      expectEqual(problems, 'save refused', outcomeOf(await saveTo(window, ticket, SAVED_SOURCE)), refused);
      const target = grantedId(await requestTarget(ctx, window, other, ticket.capabilityId));
      expectEqual(problems, 'save-as refused', outcomeOf(await saveAsTo(window, target, ticket.documentId, ticket.capabilityId, SAVED_SOURCE)), refused);
      expectEqual(problems, 'files untouched', [await diskFacts(current), await diskFacts(other)], before);
      expectEqual(problems, 'temp files', await temps(dir), []);
    } finally {
      await release();
    }
    expectEqual(problems, 'save after release', (await saveTo(window, ticket, SAVED_SOURCE)).outcome, 'saved');
    expectEqual(problems, 'bytes after release', await readFile(current, 'utf8'), SAVED_SOURCE);
    // 目标凭据是一次性的：重新申请后才能再次另存为。
    const again = grantedId(await requestTarget(ctx, window, other, ticket.capabilityId));
    expectEqual(problems, 'save-as after release', (await saveAsTo(window, again, ticket.documentId, ticket.capabilityId, SAVED_SOURCE)).outcome, 'saved');
    expectEqual(problems, 'save-as bytes after release', await readFile(other, 'utf8'), SAVED_SOURCE);
    expectEqual(problems, 'temp files after release', await temps(dir), []);
    return verdict(problems, { errno });
  },
};

export const SAVE_REFUSAL_CASES: readonly SmokeCase[] = [
  saveReadonlyRefused,
  // POSIX 的 rename 不受其它进程打开目标影响：占用用例只在 Windows 登记（electronIpcSmokeSummary 中同步只列 win32）。
  ...(process.platform === 'win32' ? [saveTargetBusy] : []),
];
