/**
 * J 组：React 根卸载后的产品行为（M3 T4 B4；方案 §15.7 / §19.2，B3 r0 §3.7 R12）。
 *
 * 每个用例一个独立子进程（`ui.` 前缀，真实生产 renderer + 生产 preload + 生产菜单）。验证的是真实 React 根因提交阶段抛错而整体卸载之后：
 * 模块级的会话 store、菜单命令桥、保存控制器、守卫控制器与 beforeunload 仍然工作，保存结果经致命提示呈现。
 * - 触发：测试侧页面脚本让状态栏 `data-source-version` 的属性写入抛错（产品没有测试钩子），随后一次真实输入使 React 在提交阶段
 *   写该属性 → 根错误 → `onUncaughtError` → 根卸载。输入先进入 store、再由 React 提交，因此触发崩溃的那个字符也属于未保存的修改。
 * - 根卸载后没有状态栏与保存诊断区可读：页面状态只从致命提示（`.muse-fatal-error`）读取，写盘结果只从磁盘读取。
 */

import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { classifyConsole, expectEqual, expectTrue, verdict } from './context';
import type { ConsoleEntry, SmokeContext } from './context';
import type { IsolatedCase } from './casesIsolated';
import { editorWindow, focusSource, readEditor, waitPage } from './casesEditingInput';
import { diskFacts, saveDir, scoreFile } from './casesSave';
import { clickMenu, openViaMenu, typeAtEnd } from './casesUi';
import { delay, waitFor } from './harness';
import { isRecord } from './replies';
import type { SmokeWindow } from './windows';

const INJECTED = 'injected commit failure';
const DIRTY_TEXT = '当前有未保存的修改';
const CLEAN_TEXT = '当前没有未保存的修改';

/** 只对 `data-source-version` 的写入抛错；其余属性写入不变。 */
const ARM_COMMIT_FAILURE = `(() => {
  const original = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (name === 'data-source-version') throw new Error('${INJECTED}');
    return original.call(this, name, value);
  };
  return true;
})()`;

interface FatalView {
  readonly rootChildren: number;
  readonly notices: number;
  readonly role: string | null;
  readonly text: string;
  /** 提示有面积且其中心命中自身（没有被遮挡、在视口内）。 */
  readonly visible: boolean;
}

const READ_FATAL = `(() => {
  const all = document.querySelectorAll('.muse-fatal-error');
  const el = all[0] ?? null;
  const r = el === null ? null : el.getBoundingClientRect();
  return {
    rootChildren: document.getElementById('root')?.childNodes.length ?? -1,
    notices: all.length,
    role: el === null ? null : el.getAttribute('role'),
    text: el === null ? '' : el.textContent,
    visible: r !== null && r.width > 0 && r.height > 0 && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === el,
  };
})()`;

async function readFatal(window: SmokeWindow): Promise<FatalView | null> {
  const result = await window.call(READ_FATAL, 2_000);
  if (!result.ok || !isRecord(result.value)) return null;
  const v = result.value;
  return { rootChildren: Number(v.rootChildren), notices: Number(v.notices), role: typeof v.role === 'string' ? v.role : null, text: String(v.text), visible: v.visible === true };
}

/** 等致命提示的文案包含 `part`；超时返回最后一次读取（调用方断言随之失败）。 */
async function waitFatal(window: SmokeWindow, part: string, timeoutMs: number): Promise<FatalView | null> {
  const deadline = Date.now() + timeoutMs;
  let last: FatalView | null = null;
  while (Date.now() < deadline) {
    last = await readFatal(window);
    if (last?.text.includes(part) === true) return last;
    await delay(100);
  }
  return last;
}

/** 可编辑的生产窗口 + 打开隔离目录中的 X，并输入一个字符使其 dirty。 */
async function dirtyFile(ctx: SmokeContext, problems: string[]) {
  const { window, consoleEntries, ready } = await editorWindow(ctx, true);
  const dir = await saveDir(ctx);
  const path = await scoreFile(dir, 'x.jcx');
  expectTrue(problems, 'editable window with X opened', ready && (await openViaMenu(ctx, window, path)) !== null);
  expectTrue(problems, 'typed (dirty)', await typeAtEnd(window, 'a'));
  return { window, consoleEntries, dir, path };
}

/** 在源码末尾再输入 `text` 触发崩溃；返回崩溃后应当仍在 store 中的完整源码。 */
async function crashByTyping(window: SmokeWindow, problems: string[], text: string): Promise<string> {
  const before = await readEditor(window);
  const armed = await window.call(ARM_COMMIT_FAILURE);
  expectTrue(problems, 'commit failure armed', armed.ok && armed.value === true);
  expectTrue(problems, 'focus source', before !== null && (await focusSource(window, before.value.length)));
  await window.win.webContents.insertText(text);
  expectTrue(problems, 'root unmounted', await waitPage(window, `document.getElementById('root')?.childNodes.length === 0 && document.querySelector('.muse-fatal-error') !== null`, 5_000));
  return `${before?.value ?? ''}${text}`;
}

const UNMOUNTED = { rootChildren: 0, notices: 1, role: 'alert', visible: true };
const shape = (view: FatalView | null) => (view === null ? null : { rootChildren: view.rootChildren, notices: view.notices, role: view.role, visible: view.visible });

/** 控制台：根错误恰记录一次；其它 error 级消息都不预期。 */
function expectOnlyRootError(problems: string[], entries: readonly ConsoleEntry[]): void {
  const rootError = new RegExp(`\\[muse\\] uncaught render error.*${INJECTED}`, 's');
  expectEqual(problems, 'uncaught render error recorded once', entries.filter((entry) => rootError.test(entry.message)).length, 1);
  expectEqual(problems, 'unexpected console errors', classifyConsole(entries, [], [rootError]).unexpected, []);
}

/** 失败的用例可能留下 dirty 窗口：destroy，避免收尾时被 beforeunload 卡住。 */
function destroyLeftover(window: SmokeWindow): void {
  if (!window.win.isDestroyed()) window.win.destroy();
}

async function expectClosable(window: SmokeWindow, problems: string[]): Promise<void> {
  window.win.close();
  expectTrue(problems, 'clean close succeeds', await waitFor(() => window.win.isDestroyed(), 3_000));
}

/**
 * dirty 时根卸载：提示可见且说明有未保存的修改；关窗仍被阻止；Open 被拒绝（不弹对话框）。
 * 保存失败（磁盘已被外部修改）与随后的 Save As 成功都经致命提示呈现；写出的内容含触发崩溃的那次输入。
 */
const uiRootUnmountDirty: IsolatedCase = {
  id: 'ui.root-unmount-dirty',
  realDialog: false,
  timeoutMs: 40_000,
  run: async (ctx) => {
    const problems: string[] = [];
    const x = await dirtyFile(ctx, problems);
    try {
      const source = await crashByTyping(x.window, problems, 'b');
      const crashed = await waitFatal(x.window, DIRTY_TEXT, 3_000);
      expectEqual(problems, 'fatal notice', shape(crashed), UNMOUNTED);
      expectTrue(problems, 'notice says there are unsaved changes', crashed?.text.includes(DIRTY_TEXT) === true);
      expectTrue(problems, 'no save result before saving', crashed?.text.includes('保存：') === false);

      x.window.win.close();
      await delay(800);
      expectTrue(problems, 'dirty close blocked after unmount', !x.window.win.isDestroyed());
      if (x.window.win.isDestroyed()) return verdict(problems);

      const chooserCalls = ctx.chooser.calls.length;
      expectTrue(problems, 'open clicked', clickMenu('open', x.window.win));
      await delay(500);
      expectEqual(problems, 'Open refused without a host: chooser not called', ctx.chooser.calls.length, chooserCalls);

      // 保存失败的出口：外部改动 X 之后 Save 必须拒绝覆盖，提示同时说明原因与仍未保存。
      const external = 'X:1\nT:external\nK:C\nC|\n';
      await writeFile(x.path, external, 'utf8');
      const externalFacts = await diskFacts(x.path);
      expectTrue(problems, 'save clicked', clickMenu('save', x.window.win));
      const refused = await waitFatal(x.window, '保存：文件已在磁盘上被修改，未保存。', 8_000);
      expectEqual(problems, 'refused save shown, still dirty', refused === null ? null : [refused.text.includes('保存：文件已在磁盘上被修改，未保存。'), refused.text.includes(DIRTY_TEXT)], [true, true]);
      expectEqual(problems, 'external change not overwritten', await diskFacts(x.path), externalFacts);

      const target = join(x.dir, 'rescued.jcx');
      ctx.saveChooser.enqueue({ kind: 'path', path: target });
      expectTrue(problems, 'save as clicked', clickMenu('saveAs', x.window.win));
      const rescued = await waitFatal(x.window, '保存：已另存为 rescued.jcx', 15_000);
      expectEqual(problems, 'save as shown, clean', rescued === null ? null : [rescued.text.includes('保存：已另存为 rescued.jcx'), rescued.text.includes(CLEAN_TEXT)], [true, true]);
      expectEqual(problems, 'notice still single and visible', shape(rescued), UNMOUNTED);
      expectEqual(problems, 'rescued file holds the full source (including the crashing input)', await readFile(target, 'utf8'), source);
      expectEqual(problems, 'X still holds the external change', await readFile(x.path, 'utf8'), external);
      expectOnlyRootError(problems, x.consoleEntries);
      await expectClosable(x.window, problems);
    } finally {
      destroyLeftover(x.window);
    }
    return verdict(problems);
  },
};

/**
 * 守卫询问期间根卸载：询问随宿主消失而取消——不弹对话框、不写盘、修改保留；准入租约已释放（随后的 Save 不是 busy，而是成功写盘），
 * 之后的 Open 仍被拒绝。
 */
const uiRootUnmountGuard: IsolatedCase = {
  id: 'ui.root-unmount-guard',
  realDialog: false,
  timeoutMs: 40_000,
  run: async (ctx) => {
    const problems: string[] = [];
    const x = await dirtyFile(ctx, problems);
    try {
      const facts = await diskFacts(x.path);
      const chooserCalls = ctx.chooser.calls.length;
      expectTrue(problems, 'open clicked', clickMenu('open', x.window.win));
      expectTrue(problems, 'guard asks', await waitPage(x.window, `document.querySelector('.replacement-guard')?.getAttribute('data-guard-phase') === 'asking' && document.activeElement?.getAttribute('data-guard-choice') === 'cancel'`, 5_000));

      const source = await crashByTyping(x.window, problems, 'b');
      const crashed = await waitFatal(x.window, DIRTY_TEXT, 3_000);
      expectEqual(problems, 'fatal notice', shape(crashed), UNMOUNTED);
      expectTrue(problems, 'changes kept', crashed?.text.includes(DIRTY_TEXT) === true);
      await delay(500);
      expectEqual(problems, 'ask canceled: chooser not called', ctx.chooser.calls.length, chooserCalls);
      expectEqual(problems, 'ask canceled: X untouched', await diskFacts(x.path), facts);

      expectTrue(problems, 'save clicked', clickMenu('save', x.window.win));
      const saved = await waitFatal(x.window, '保存：已保存 x.jcx', 8_000);
      expectEqual(problems, 'saved (lease released), clean', saved === null ? null : [saved.text.includes('保存：已保存 x.jcx'), saved.text.includes(CLEAN_TEXT)], [true, true]);
      expectEqual(problems, 'X holds the full source (including the crashing input)', await readFile(x.path, 'utf8'), source);

      // 提示文案建议的菜单撤销：撤销后又有未保存的修改，保存结果标「上次保存时」，不与之矛盾；重做回到已保存的内容。
      expectTrue(problems, 'undo clicked', clickMenu('undo', x.window.win));
      const undone = await waitFatal(x.window, DIRTY_TEXT, 3_000);
      expectEqual(problems, 'undo after save: dirty, result marked as earlier', [undone?.text.includes(DIRTY_TEXT), undone?.text.includes('保存：上次保存时：已保存 x.jcx')], [true, true]);
      expectTrue(problems, 'redo clicked', clickMenu('redo', x.window.win));
      const redone = await waitFatal(x.window, CLEAN_TEXT, 3_000);
      expectTrue(problems, 'redo returns to clean', redone?.text.includes(CLEAN_TEXT) === true);

      // clean 时也没有宿主：Open 仍拒绝，文档不被替换。
      expectTrue(problems, 'open clicked again', clickMenu('open', x.window.win));
      await delay(500);
      expectEqual(problems, 'Open refused after unmount: chooser not called', ctx.chooser.calls.length, chooserCalls);
      expectOnlyRootError(problems, x.consoleEntries);
      await expectClosable(x.window, problems);
    } finally {
      destroyLeftover(x.window);
    }
    return verdict(problems);
  },
};

export const ROOT_UNMOUNT_CASES: readonly IsolatedCase[] = [uiRootUnmountDirty, uiRootUnmountGuard];
