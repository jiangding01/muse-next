/**
 * M3 T4 B3a-2：根卸载后保存结果的非 React 出口（`fatalError.ts`，R12；B3 r0 §3.7）。
 *
 * 致命提示同时订阅 dirty 与保存视图：保存结果（成功 / 失败）实时追加在提示末尾；取消订阅同时解除两者。
 * 文案（`fatalSaveText`）：不显示崩溃之前的旧结果；结果之后源码又变过时标「上次保存时」（总方案 §19.1）。
 */

import { describe, expect, it } from 'vitest';

import { createFatalNotice, fatalNoticeText, fatalSaveText } from '../../../src/renderer/app/fatalError';
import { createDemoSession } from '../../../src/renderer/app/editor/sessionFactory';
import type { SaveMessage } from '../../../src/renderer/app/save/saveMessages';

describe('fatalError —— 保存结果出口（R12）', () => {
  it('保存结果变化时实时更新；没有保存结果时与原文案相同；取消订阅解除两者', () => {
    const element = { textContent: null as string | null };
    let emitDirty: (dirty: boolean) => void = () => undefined;
    let emitSave: (text: string | null) => void = () => undefined;
    const off: string[] = [];
    const show = createFatalNotice({
      create: () => element,
      attach: () => undefined,
      subscribeDirty: (listener) => {
        emitDirty = listener;
        listener(true);
        return () => off.push('dirty');
      },
      subscribeSave: (listener) => {
        emitSave = listener;
        listener(null);
        return () => off.push('save');
      },
    });
    const stop = show();
    expect(element.textContent).toBe(fatalNoticeText(true));
    emitSave('已保存 a.jcx。');
    expect(element.textContent).toBe(`${fatalNoticeText(true)}保存：已保存 a.jcx。`);
    emitDirty(false);
    expect(element.textContent).toBe(`${fatalNoticeText(false)}保存：已保存 a.jcx。`);
    stop();
    expect(off.sort()).toEqual(['dirty', 'save']);
  });
});

describe('fatalError —— 保存结果文案（H-8、总方案 §19.1）', () => {
  const session = createDemoSession();
  const edited = { ...session, sourceVersion: session.sourceVersion + 1 };
  const saved: SaveMessage = { kind: 'saved', displayName: 's.jcx' };
  const save = { message: saved, sourceVersion: session.sourceVersion };

  it('没有结果、或仍是提示出现之前的旧结果 → 不显示（源码变过也不显示）', () => {
    expect(fatalSaveText({ session, save: { message: null } }, null)).toBeNull();
    expect(fatalSaveText({ session, save }, saved)).toBeNull();
    expect(fatalSaveText({ session: edited, save }, saved)).toBeNull();
  });

  it('提示出现之后的结果 → 原文；之后源码又变过 → 加「上次保存时：」', () => {
    expect(fatalSaveText({ session, save }, null)).toBe('已保存 s.jcx。');
    expect(fatalSaveText({ session: edited, save }, null)).toBe('上次保存时：已保存 s.jcx。');
  });
});
