# Muse Next — HANDOFF

> 面向后续实现 Agent 的项目交接文档  
> 项目代号：`muse-next`  
> 当前阶段：**M0–M1.8 已封板；M2 Notation Rendering T0–T9 已全部完成（Chord / Jianpu / TAB / Staff 四种记谱可渲染 + T8 render matrix 契约测试 + T9 文档封板），✅ 2026-09-22 封板（原始 seal CI run 35700198783；T8.1 post-seal 契约收紧 run 35702615344；当前 HEAD run 35702885112 三平台全绿）；UI 设计 Brief 已完成（`docs/UI_DESIGN_BRIEF.md` v1.3.8）；M2.5 Score System Layout 方案冻结为 v1.0，**T0 已完成（2026-10-04，`6e5a532` + 命名修订 `3f5b48c`），T1 声部视觉分组已完成（`2b9882c`），T2 跨声部 measure identity 已完成（`218d143`），T2.1 小节错位锁存已完成（`9037351`），T3 共享小节时间轴已完成（`7ee1e27`），T3.5 TAB / 简谱节奏刻印已完成（`d2486aa`），T4 公共几何编排已完成（2026-10-05，`9661810`），T5 三个 voice layout 的外部几何适配已完成（2026-10-05，`ed4ea88`），均三平台 CI 全绿；T5.S VexFlow shared timing spike 已完成（2026-10-05，结论 `feasible-with-cost` / no adapter merged，M2.5 只承诺 Staff tier 1）；T6 和弦图层水平规划已完成（2026-10-05，`c74094e`）；T8 最终系统纵向编排已完成（2026-10-05，`b513261`）；T9a 页面模型已完成（2026-10-05，`49b0e11`）；T9b renderer system 化已完成（2026-10-05，`9eb5722`）；T9b.S Staff 纵向需求已完成（2026-10-06，`17efec3`，T9b 与 T9c 之间插入的 pre-seal 阶段）；T9c A0 seal coverage 测试加固已完成（2026-10-06，`2c2634c`）；T9c.P 简谱歌词 / 弧线横向锚点补丁已完成（2026-10-06，code `1e7fb1c` + docs `42fb4df`，T9c Stage A 第一次 final smoke 发现行首歌词左侧不可达后插入）；T9c Stage A ✅ COMPLETE（validation base `42fb4df`，docs `9a1fd5d`，CI run 37452773013 attempt 1 completed / success，macOS / Windows / Ubuntu 全部 success；见 §30.1「M2.5 T9c Stage A 实际状态」与 `docs/VALIDATION.md`）——**M2.5 ✅ SEALED**（2026-10-06，Stage B final seal `30395fe` `docs: seal M2.5 Score System Layout`，CI run 37457437828 attempt 1，macOS / Windows / Ubuntu 全部 success）；**M3.P0 Editor Core Planning ✅ SEALED**（2026-10-07，`docs/M3_EDITOR_CORE_PLAN.md` v5，`c046260`，CI run 37513609019 三平台 success，见 §30.1「M3.P0 实际状态」）；**M3 T0 纯核心契约 ✅ SEALED**（2026-10-09，`bee1224`，CI run 37944766436 attempt 1 三平台 success，见 §30.1「M3 T0 实际状态」）；**M3 T1a 文件编解码边界 ✅ SEALED**（2026-10-10，code `cbba29c` / CI run 38035446020；docs seal `2cd118a` / CI run 38037437600，见 §30.1「M3 T1a 实际状态」）；**M3 T1b Open 能力激活与真实窗口 IPC ✅ SEALED**（2026-10-11 docs-only seal `bb9231d`，CI run 38151844787 attempt 1 三平台 success，2026-10-12 补记；T1b-1 `104b8e0` / CI run 38040120314、T1b-2a `b198bb1` / 38044009269、T1b-2a′ `1bb9755` / 38047444068、T1b-2b-1 code `158114d` / 38148415852，合并 main `1eb2289` / main CI run 38149886220，见 §30.1「M3 T1b 整体实际状态」）；**M3 T1c / M3 T1 整体 ✅ SEALED**（2026-10-12 docs-only seal `05359f0`，CI run 38233013156 attempt 1 三平台 success，2026-10-14 补记；按 2026-10-12 用户批准的**修订后阶段 Seal Gate**：macOS 真实 GUI 人工辅助验收 + Windows / Ubuntu 以三平台 CI 为阶段依据，**Windows / Ubuntu 真实 GUI 人工验收未执行**，是对应平台产品发布前的强制硬门，见 §30.1「M3 T1c-3 实际状态」）；Preflight r2 已裁决（三阶段 B′），**T1c-1 窗口安全加固代码验收通过**（2026-10-12，`b79172e`，CI run 38215803880 attempt 1 三平台 success；不封板，见 §30.1「M3 T1c-1 实际状态」）；**T1c-2 会话迁移与新 Open IPC 切换代码验收通过**（2026-10-12，`d8cb04e`，CI run 38220816649 attempt 1 三平台 success；旧 `muse:open-score` 已原子删除；不封板，见 §30.1「M3 T1c-2 实际状态」）；**T1c-3 人工验收按修订标准完成**（2026-10-12；macOS M1–M6 PASS、M7 N/A（系统模态阻止）、M8 PASS、M9 不适用）；**构建 / 打包问题 F1（renderer 输出路径错位）与 F2（`npm run package` 退出码 0 却无应用）待解决**（M3 整体 package smoke / Seal 前必须解决）；**M3 T2 History Core ✅ SEALED**（2026-10-14，code `1b2a1cf` / CI run 38559027099；docs-only seal `5363d38` / CI run 38562968395 三平台 success，见 §30.1「M3 T2 实际状态」）；**M3 T3a 编辑状态、历史接线与解析调度：实现与 CI Gate PASS，已合并 main**（2026-10-21，功能提交 `ffd37c9` / CI run 39581666437，PR #1 rebase 合并为 `087dc36` / main CI run 39585682584，均三平台 success；GPT r3b 独立复核 PASS；T3a 合并时源码面板在所有平台仍为只读，见 §30.1「M3 T3a 实际状态」）；**M3 T3b 菜单命令桥、快捷键与编辑状态栏：实现与三平台 CI 通过，已合并 main**（2026-10-23，功能提交 `6bf8faf` / CI run 39924238908，PR #2（PR CI 39925209353）rebase 合并为 `dfd3fcf` / main CI run 39928586564，三平台 success；GPT 复核 Conditional PASS 后授权合并；T3b 合并时源码面板在所有平台仍为只读，见 §30.1「M3 T3b 实际状态」）；**M3 T3c 源码编辑、输入法与写回：实现完成，已合并 main**（2026-10-26，功能提交 `d18dcb6`，PR #3（PR CI 40307209387）rebase 合并为 `ac21ffd` / main CI run 40308679683，三平台 success；Q8（macOS：Q8-B′、Q8-b(i)）与 Q9（Q9-A、Q9-S1）已裁决；Gate B1 PASS WITH DOCUMENTED EXCEPTIONS（仅限 macOS 15.3.2 实机）、B2 / B3 PASS；**macOS 开放源码编辑，Windows / Linux 源码面板保持只读**，见 §30.1「M3 T3c 实际状态 / T3 macOS Scope Seal Candidate」）；**T3（macOS 源码编辑范围）✅ SEALED**（2026-10-29 Gate C docs-only seal `e414ba3`，main CI run 40838859596 attempt 2 三平台 success；attempt 1 仅 Windows 因 `[matrix] sandbox evidence missing` 判 FAIL、用例 0 失败，重跑通过；2026-11-02 补记，仅 macOS 范围）；**T3 跨平台完整范围 NOT SEALED**（G4-Windows / G4-Linux 未验收）；**M3 T4 Save / Save As + 替换守卫：Seal candidate（2026-12-24 Gate C docs-only seal，该提交合并后的 main CI 三平台 success 后为 ✅ SEALED）**——Gate A / B1 / B2 / B3 均已 PASS（B3 含 B3a-1 / B3a-2 / B3b 逐批 PASS；macOS 本地验收范围；Gate B3 于 2026-10-30 签署，基线 `07f6052`，分支 `feat/m3-t4-save`）；分支已 push，Draft PR #5（2026-11-02 B3 完成后的受控远端交付，不代表 B5 启动）；PR CI 首轮 Ubuntu / Windows 各 1 个 smoke 用例失败，经授权做测试层定点修复 `a8c6059`（产品代码零改动）后 PR CI 三平台全绿（run 41401310945 / 41401315294）；**Gate B4（macOS 真实 GUI / 实机验收）PASS**（2026-12-23 用户裁决；组字中 Cmd+S 列为例外，2026-12-24 追加接受 R12 拖放未完成为例外；head `e6f1af4`，PR CI run 51092988014 三平台 success）；PR #5 已合并 main（2026-12-23，`3ae2f31` / main CI run 51308936140 三平台 success）；**Gate B5（跨平台 W-DISK / 三平台定稿）PASS（2026-12-24 用户裁决；PR #8 合并为 `5b8a18d` / main CI run 51525955775 三平台 success）**；Windows / Linux 只有磁盘写入经 CI 自动化验证，**真实 GUI 未验收**；**T5 NOT AUTHORIZED，T6–T9 NOT STARTED，整个 M3 未封板，产品正式发布未批准**（详见 §30 里程碑表、§30.1「M3.P0 实际状态」「M3 T0 实际状态」「M3 T1a 实际状态」「M3 T1b 整体实际状态」「M3 T1c-1 实际状态」「M3 T1c-2 实际状态」「M3 T1c-3 实际状态」「M3 T2 实际状态」「M3 T3a 实际状态」「M3 T3b 实际状态」「M3 T3c 实际状态 / T3 macOS Scope Seal Candidate」「M3 T4 实际状态 / T4 Seal Candidate」、§69「当前明确的下一任务」）
>
> 核心目标：以现代 TypeScript 技术栈重建已停止维护的 **Muse Pro 2.70** 的核心能力，并优先恢复其 `.jcx` 乐谱格式、谱面渲染、编辑与播放能力。

---

## 文档索引

- [`README.md`](README.md) —— 项目简介、架构管线、公开 API、开发与验证命令、质量护栏摘要
- [`CHANGELOG.md`](CHANGELOG.md) —— 按里程碑归纳的产品/架构/兼容性变化
- [`docs/JCX_SPEC.md`](docs/JCX_SPEC.md) —— `.jcx` 格式规格，逐条结论标注 evidence level
- [`docs/TECHNICAL_PLAN.md`](docs/TECHNICAL_PLAN.md) —— 早期技术方案与架构原则
- [`docs/VALIDATION.md`](docs/VALIDATION.md) —— 兼容性验证记录
- [`NOTICE.md`](NOTICE.md) —— 版权、语料与字体策略
- 本文档内的关键章节：§30 当前 Milestone 总览、§30.1 各里程碑实际状态（文件结构/
  边界/归一化规则/语料结果的完整快照）、§55–§60 各里程碑 Definition of Done、
  §69 当前明确的下一任务

---

## 0. 给接手 Agent 的一句话摘要

这是一个对旧 Windows 乐谱软件 **Muse Pro 2.70** 的现代化重实现项目。

不要尝试“移植旧 MFC 程序”或“照着 1.8 MB 的二进制逐函数翻译”。当前逆向已经确认：

1. 原程序是 **Windows 原生 VC6/MFC 应用**，不是 .NET；
2. 最关键的 `.jcx` 文件并不是复杂二进制格式，而是一个 **以 ABC notation 为基础、叠加 Muse 私有扩展的文本乐谱格式**；
3. 当前项目已经建立了现代 TypeScript/Electron/React 架构；
4. 已经用 11 个真实旧版 `.jcx` 样本完成第一阶段 Corpus Discovery；
5. Scanner v0.2 已能完整识别当前语料的“整行级结构”，最终结果为：
   - 11 个文件
   - 753 行
   - 55,467 bytes
   - GB18030 × 10
   - UTF-8 × 1
   - 10 类 Header
   - 1 类 Inline Field（`V`，共 39 次）
   - 6 个 Text Block 内容行
   - 6 类 Directive
   - 3 类 Voice Style
   - 15 类正文音乐语法特征
   - **Unknown lines = 0**
   - **Unknown patterns = 0**
6. 下一步不要继续扩 Scanner；应该正式编写 `docs/JCX_SPEC.md`，然后进入 Lexer → AST → Parser → Serializer → Round-trip。（此条为 M0/M1.2 阶段写下的历史记录——这条「下一步」在 M1.3–M1.8 均已完成；当前实际的下一步见 §69。）

---

# 1. 项目背景

## 1.1 原软件

目标软件：

```text
Muse Pro 2.70 专业版
```

这是一个已经停止维护的旧 Windows 乐谱编辑软件。

用户手中最初只有旧版安装程序：

```text
Muse Pro 2.70 专业版.exe
```

目标不是继续运行这个旧程序，而是：

- 恢复其中仍有价值的核心能力；
- 恢复 `.jcx` 文件格式；
- 建立现代、可维护、跨平台的新实现；
- 优先支持 macOS / Windows；
- 后续让更多人可以继续打开和编辑旧 Muse 乐谱；
- 避免项目被旧 Windows/MFC 技术栈绑死。

项目名称：

```text
muse-next
```

---

# 2. 项目目标

## 2.1 核心目标

最终希望得到一个现代桌面乐谱应用，至少具备：

- 打开旧 Muse `.jcx`
- 解析曲谱元数据
- 多 Voice / 多 Track
- 五线谱
- 简谱
- 吉他 TAB
- 歌词
- 吉他和弦图
- 谱面编辑
- 源码编辑
- 可视化编辑与源码同步
- MIDI 播放
- MIDI 导入/导出
- 打印/PDF
- 新格式保存
- 旧格式兼容保存

---

## 2.2 第一优先级

当前最优先的不是 UI，而是：

```text
完整理解 JCX
↓
建立稳定的 TypeScript 格式层
↓
实现 lossless parser/serializer
↓
保证旧文件可读、可回写
```

因为只要 `.jcx` 格式层稳定：

```text
JCX
 ↓
AST
 ↓
Domain Model
 ↓
Notation / Playback / Editor
```

后面的所有渲染、编辑、播放都可以独立推进。

---

## 2.3 非目标 / 暂不做

以下内容不属于当前 MVP：

- 复刻原 MFC UI
- 完整复刻原应用视觉风格
- 老式手机铃声生成功能
  - Nokia
  - Siemens
  - Ericsson
  - Motorola
- 原 PostScript/EPS 导出引擎的逐字节兼容
- 依赖旧 Windows DLL
- 在新应用中直接嵌入原 `Muse.exe`
- 将旧版字体直接打包发布（授权未确认）
- 将原始歌曲 `.jcx` 文件提交到公开仓库

---

# 3. Legacy Reverse Engineering 结论

## 3.1 安装程序

旧安装程序经过静态分析后确认：

- PE32
- Intel i386
- Windows GUI
- 外层不是主程序
- 外层属于 **Gentee / CreateInstall 风格安装器**
- 真正安装内容位于安装包内部的 PAK 数据

曾确认安装配置包含：

```text
product: muse2.7
default path: c:\Program Files\muse
program group: muse
```

这部分工作已经完成，不需要接手 Agent 再重新研究安装器，除非后续确实需要验证文件。

---

## 3.2 解包后的主要文件

历史逆向过程中共恢复约 31 个唯一文件，其中关键内容包括：

```text
Muse.exe
AdvanceNote.exe
*.jcx
*.tab
*.mid
help.doc
faq.doc
advancenote.doc
MAESTRO.TTF
default.dec
key.def
```

其中：

```text
Muse.exe
```

才是真正主程序。

历史分析记录的 SHA-256：

```text
99220d7c2fe3be4aae837e2ea4130ab15b319963020d09176f1047a0d68b7357
```

如后续需要安全或样本校验，可再次核对。

---

# 4. 原程序技术栈

## 4.1 Muse.exe

逆向结论：

```text
Native PE32 x86
Microsoft Visual C++ 6.0
MFC
非 .NET
```

不要再按 Delphi、VB6 或 C# 项目分析。

历史 RTTI / class string 中确认过类似：

```text
CWinApp
CDocument
CView
CDialog
CFrameWnd

CMuseDoc
CMuseView
CMainFrame

CPreView
CPageDlg
CStyleDlg
CFontDlg

CNote
CNotePtrList
CGuitaBase

CCrystalEditView
CCrystalTextBuffer
CCrystalTextView
```

这些名称揭示了原软件的大体模块边界，但**不要把旧 class hierarchy 直接照搬进新项目**。

---

## 4.2 AdvanceNote.exe

`AdvanceNote.exe` 是自定义装饰音/图形符号相关工具。

历史分析中确认其动态依赖：

```text
MFC42.DLL
MSVCRT.dll
```

进一步印证 VC6 + MFC 技术栈。

相关 legacy 文件：

```text
AdvanceNote.exe
default.dec
advancenote.doc
```

未来可作为高级功能研究，不是当前格式层阻塞项。

---

# 5. 已确认的原软件能力地图

## 5.1 乐谱文档

支持：

- `.jcx`
- 多 Voice / Track
- 五线谱
- 简谱
- 吉他 TAB
- 歌词
- 小节
- 拍号
- 调号
- 速度
- 音符与休止符
- 和弦
- 吉他和弦图

---

## 5.2 Script / Source Editor

原应用嵌入了 CrystalEdit 相关类：

```text
CCrystalEditView
CCrystalTextBuffer
CCrystalTextView
```

说明它本身就有“文本源代码 + 可视谱面”的双表示。

新实现也应该保留这一核心理念：

```text
JCX Source
    ↕
AST / Domain
    ↕
Visual Score
```

---

## 5.3 Visual Score Editor

历史能力大致包括：

- 鼠标编辑
- 键盘输入
- 数字小键盘输入
- 插入
- 删除
- 选择
- Copy/Paste
- Undo/Redo
- Staff / Jianpu 等不同显示模式

这部分后续在 M3 Editor Core 中实现。

---

## 5.4 Layout / Rendering

确认存在：

- Page Setup
- Font settings
- Note spacing
- Measures per line
- Forced line break
- Track spacing
- Preview
- Print
- Multiple pages
- Zoom
- PostScript / EPS 相关能力

原应用还带：

```text
MAESTRO.TTF
```

但授权情况未确认，因此：

> **不要直接将 `MAESTRO.TTF` 打包进开源/公开发行版本。**

---

## 5.5 MIDI

历史导入字符串/API 表明原程序使用 Windows MIDI API：

```text
midiOutOpen
midiOutClose
midiOutShortMsg
midiOutGetDevCapsA
midiOutGetNumDevs
timeSetEvent
```

并且曾发现：

```text
midi2abc version 2.2
```

相关字符串。

因此原软件应包含：

- MIDI 实时播放
- MIDI 输出设备
- Tempo
- MIDI Import
- MIDI Export
- MIDI → ABC/Muse 转换

---

# 6. 最重要的格式逆向结论：JCX 是文本格式

这是整个项目最关键的发现。

最初可能会假设 `.jcx` 是某种复杂私有二进制格式，但样本确认：

> `.jcx` 主要是一个 ABC notation 派生/扩展的文本格式。

真实文件可出现类似：

```text
%MUSE2

X: 1
T: <song title>
M: 4/4
L: 1/8
Q:1/4=66
K:G
```

因此项目策略从：

```text
reverse 1.8 MB C++ executable
```

转变为：

```text
reverse JCX grammar
→ TypeScript AST
→ Domain Model
→ Renderer / Editor / Playback
```

这也是当前路线必须坚持的核心判断。

---

# 7. 当前 Corpus

## 7.1 本地 Legacy Corpus

当前用户本地有 11 个真实 `.jcx`：

```text
legacy-corpus/jcx/
├── corpus#01.jcx
├── corpus#02.jcx
├── corpus#03.jcx
├── corpus#04.jcx
├── corpus#05.jcx
├── corpus#06.jcx
├── corpus#07.jcx
├── corpus#08.jcx
├── corpus#09.jcx
├── corpus#10.jcx
└── corpus#11.jcx
```

这些文件仅用于：

- 格式逆向
- 本地 regression
- compatibility testing

---

## 7.2 Git 策略

原歌曲文件不应提交。

建议保持：

```text
legacy-corpus/
  README.md
  jcx/
    .gitkeep
    *.jcx    # ignored
```

`.gitignore` 应包含类似：

```gitignore
/legacy-corpus/jcx/*
!/legacy-corpus/jcx/.gitkeep
```

如果本地还生成：

```text
MANIFEST.txt
```

也可以保持 ignored。

---

## 7.3 Generated Report

Scanner 输出：

```text
docs/generated/jcx-corpus-report.json
docs/generated/jcx-corpus-report.md
```

建议：

```gitignore
/docs/generated/
```

原因：

- 报告由本地 legacy corpus 派生；
- Markdown 中可能出现原始歌曲内容；
- 不适合作为公开 repo 的永久资产；
- 可以随 corpus 变化重新生成。

真正应该提交的是人工整理后的：

```text
docs/JCX_SPEC.md
```

---

# 8. Corpus Scanner v0.2

当前 Scanner 已完成并建议冻结。

目录：

```text
scripts/
└── jcx/
    ├── scan-corpus.ts
    └── lib/
        ├── decodeJcx.ts
        ├── classifyLine.ts
        └── types.ts
```

入口：

```bash
npm run jcx:scan
```

---

## 8.1 Scanner 职责

Scanner 是：

> **Corpus Discovery Tool**

它的任务是：

- 发现语法
- 统计语法
- 暴露未知
- 给 `JCX_SPEC` 提供 evidence

它不是：

- 正式 Parser
- AST builder
- Domain model parser
- Serializer

后续不要因为发现更多乐谱细节，就继续向 Scanner 中塞完整 parser 逻辑。

---

## 8.2 Decoder

当前 Decoder 已考虑：

```text
UTF-8
UTF-16LE
UTF-16BE
GB18030
```

实际 corpus 结果：

```text
GB18030 × 10
UTF-8   × 1
```

因此正式 JCX format layer 必须保留：

```ts
interface JcxSource {
  text: string;
  encoding:
    | 'utf-8'
    | 'gb18030'
    | 'utf-16le'
    | 'utf-16be';
}
```

不要只返回裸字符串。

---

# 9. Scanner v0.2 最终结果

当前真实扫描结果：

```text
Files:            11
Lines:            753
Bytes:            55467
Headers:          10 unique
Inline fields:    1 unique
Text block lines: 6
Directives:       6 unique
Voice styles:     3 unique
Body features:    15 discovered
Unknown lines:    0
Unknown patterns: 0
```

这意味着：

> 在当前 11 个真实样本中，所有“整行级结构”都已经被 Scanner 分类解释。

注意：

> `Unknown = 0` **不代表正文 token grammar 已经完整恢复**。

正文中的 note/duration/decorations/chord/tab syntax 仍然需要正式 Lexer 和 Parser。

---

# 10. 当前发现的 JCX Encoding

Corpus：

```text
gb18030 × 10
utf-8   × 1
```

后续序列化策略建议：

```text
default:
UTF-8

compatibility:
preserve source encoding
or
explicit GB18030
```

Node 内建 `TextDecoder` 可以读取 GB18030，但写回 GB18030 时需要注意：

> `TextEncoder` 只提供 UTF-8。

后续 Serializer 如需 GB18030 输出，可以考虑：

```text
iconv-lite
```

或者其他纯 JS/TS 可维护方案。

不要为了编码引入原生模块，除非必要。

---

# 11. Magic Header

Corpus 中：

```text
%MUSE2
```

只出现：

```text
6 / 11 files
```

所以它不是 parser 可以强制要求的 magic。

错误做法：

```ts
if (!source.startsWith('%MUSE2')) {
  throw ...
}
```

建议：

```ts
interface JcxDocument {
  formatMarker?: '%MUSE2';
}
```

这暗示 Muse 可以处理：

```text
Muse-native JCX
+
普通/接近普通 ABC
```

两类输入。

---

# 12. 当前发现的 Header

Corpus 共发现 10 种：

```text
w
C
V
T
L
K
M
I
Q
X
```

频率：

```text
w  × 94
C  × 27
V  × 27
T  × 19
L  × 16
K  × 11
M  × 11
I  × 6
Q  × 1
X  × 1
```

当前推荐语义：

| Field | 当前理解 |
|---|---|
| `X:` | ABC reference number |
| `T:` | Title，可重复 |
| `C:` | Composer / credit 类字段 |
| `M:` | Meter |
| `L:` | Default note length |
| `Q:` | Tempo |
| `K:` | Key |
| `V:` | Voice definition |
| `w:` | Lyric line |
| `I:` | Instruction / application information |

`I:` 的具体 Muse 使用方式需要继续在 `JCX_SPEC` 中分析，不要过早固定成单一含义。

---

# 13. Inline Field

Scanner 已确认：

```text
[V:1]
[V: 1]
```

两种形式都存在。

总数：

```text
V × 39
```

因此 grammar 至少应接受：

```ebnf
inline-field =
  "[" ws? field-name ws? ":" ws? field-value "]"
```

当前 corpus 唯一确认的 inline field：

```text
V
```

语义：

```text
切换当前 Voice
```

注意 Muse 对空格比较宽松：

```text
[V:1]
[V: 1]
```

都应接受。

---

# 14. Directives

当前 corpus 发现 6 类：

```text
%%gchord
%%showfinger
%%begintext
%%endtext
%%skip
%%indent
```

频率：

```text
gchord     × 6
showfinger × 3
begintext  × 2
endtext    × 2
skip       × 2
indent     × 1
```

推荐初步分类：

```text
Directives
│
├── Guitar / Muse extensions
│   ├── %%gchord
│   └── %%showfinger
│
├── Text
│   ├── %%begintext
│   └── %%endtext
│
└── Layout
    ├── %%skip
    └── %%indent
```

---

# 15. Text Block

已确认：

```text
%%begintext
...
%%endtext
```

中间内容必须：

- verbatim 保存
- 不 trim
- 不解析成乐谱
- 不进入 body lexer
- 不因为包含 A-G 字母而判断为 note

当前 corpus：

```text
Text block lines = 6
```

来自两个 text block，每个 3 行。

正式 Parser 应建模成类似：

```ts
interface JcxTextBlock {
  type: 'text-block';
  lines: string[];
}
```

最好同时保留：

```ts
raw: string
```

或 source span，以支持 lossless round-trip。

---

# 16. Voice

这是 JCX 最关键的 Muse 扩展之一。

当前 corpus 共发现：

```text
V header × 27
```

并发现 3 类显式 style：

```text
jianpu × 9
tab    × 8
staff  × 1
```

---

## 16.1 Voice 示例

历史样本中存在类似：

```text
V:1 name="吉他伴奏" style=tab clef=standardtab ins=24 vol=40 bracket=2
V:2 name="主旋律" style=jianpu ins=1 vol=100
```

也存在：

```text
V:1 style=tab name=伴奏吉他 play=1 instrument=25 volumn=20 bracket=3
```

---

## 16.2 两套属性命名

这是已经确认的重要兼容点。

旧式：

```text
ins=24
vol=40
```

另一套：

```text
instrument=24
volumn=46
play=1
```

因此 Parser 不能让磁盘字段直接污染 Domain Model。

建议归一化：

```text
ins
instrument
    ↓
instrument

vol
volumn
    ↓
volume
```

其中：

```text
volumn
```

虽然拼写看起来像 typo，但它是真实 legacy syntax，不能“修正后不再兼容”。

---

## 16.3 推荐 Domain Model

```ts
interface MuseVoice {
  id: string;

  name?: string;

  style?: 'staff' | 'jianpu' | 'tab';

  instrument?: number;
  volume?: number;
  play?: boolean;

  clef?: string;
  bracket?: number;
}
```

后续若遇到未知 style，不应直接 throw。

更稳健方案：

```ts
type MuseVoiceStyle =
  | 'staff'
  | 'jianpu'
  | 'tab'
  | string;
```

或者 Domain Model 分离 known/unknown。

---

## 16.4 Style 不是必需字段

`corpus#08` 有：

```text
9 voices
```

但这 9 个 Voice 都没有 `style=`。

其 Voice 大致为：

```text
V:1
V:2 ins=69
V:3 ins=33
...
```

所以：

```ts
style?: ...
```

必须 optional。

不要写：

```ts
style: 'staff' | 'jianpu' | 'tab';
```

并强制要求存在。

---

# 17. corpus#08 是特殊样本

这个文件建议后续单独作为 compatibility case。

它同时具备：

```text
唯一 UTF-8
唯一 X:
唯一 Q:
9 个 Voice
Voice 基本无 Muse style
大量 accidental
大量 note-chord
大量 ties
大量 tuplets
```

它很可能：

- 来源不同；
- 更接近普通 ABC；
- 或由 MIDI/ABC 转换链生成；
- 或属于 Muse 可以兼容读取的外部 ABC 风格。

不要把它当作异常删掉。

相反：

> 它是验证“JCX parser 是否真正兼容 ABC-like input”的关键样本。

---

# 18. Guitar Chord 扩展

`.jcx` 中已经确认真实存在：

```text
%%gchord
```

历史样本：

```text
%%gchord D=1;X,X,0,2,3,2
%%gchord G7=1;3,2,0,0,0,1
%%gchord C=1;X,3,2,0,1,0
%%gchord A=1;X,0,2,2,2,0
%%gchord Em=1;0,2,2,0,0,0
%%gchord G=1;3(3),2(2),0,0,0,3(4)
```

初步解释：

```text
X       muted string
0       open string
3       fret
3(4)    fret 3, finger 4
```

等号后：

```text
G=1;...
```

中的 `1` 很可能和 base fret / first fret 有关。

这一点仍需标为：

```text
INFERRED / UNVERIFIED
```

直到进一步从帮助文档或行为验证。

---

# 19. Chord Domain Model 建议

不要把 legacy `points / lines / crosses` 作为 core data model。

建议：

```ts
interface GuitarChord {
  id: string;

  name: string;

  root?: PitchClass;
  quality?: ChordQuality;
  bass?: PitchClass;

  baseFret: number;

  strings: [
    GuitarString,
    GuitarString,
    GuitarString,
    GuitarString,
    GuitarString,
    GuitarString,
  ];

  barres: Barre[];

  display: {
    showDiagram: boolean;
    showFingers: boolean;
    showOpenMuted: boolean;
    showName: boolean;
  };
}

interface GuitarString {
  fret: number | null;

  state:
    | 'fretted'
    | 'open'
    | 'muted';

  finger?: 1 | 2 | 3 | 4;
}

interface Barre {
  fret: number;
  fromString: number;
  toString: number;
  finger?: number;
}
```

JCX：

```text
%%gchord
```

应该只是 format adapter。

---

# 20. guitar-tabs-editor 参考项目

用户还有一个仓库：

```text
https://github.com/jiangding01/guitar-tabs-editor
```

它是：

```text
haixiangyan/guitar-tabs-editor
```

的 fork。

License：

```text
MIT
```

它对 Muse Next 有参考价值，但不能直接成为 Muse Core。

---

## 20.1 有价值的代码

重点可参考：

```text
src/components/Chord/Chord.jsx
src/components/Chord/parseSource.js
src/components/Chord/utils.js
src/components/TabP/TabP.jsx
src/components/Previewer/Body/Parser.js
src/components/Previewer/Body/Lyrics/Lyrics.jsx
src/assets/dataSource/chords.js
```

---

## 20.2 Chord renderer

已有 SVG 和弦图能力：

- 6 strings
- 5 frets
- dot
- barre
- muted X
- finger number
- chord name
- high-position chord
- small / large mode

这些几何计算可以：

```text
提取
→ 重写为现代 TypeScript
→ 变成 notation/chord adapter
```

但不要让其旧数据结构定义 Muse Core。

---

## 20.3 TAB renderer 的局限

原项目的 ASCII TAB 解析比较简单。

历史分析中注意到类似：

```js
/([\d])/g
```

这种实现。

意味着：

```text
10
12
15
```

等多位品位可能处理错误。

因此：

> 可以借鉴 UI/Geometry，不要直接复用 parser 作为 Muse TAB parser。

---

# 21. 当前正文 Syntax Discovery

Scanner 当前识别出 15 类正文特征：

```text
barline
note
fractional-duration
explicit-duration
quoted-annotation
note-chord
rest
accidental
slur-like-group
tie-or-hyphen
bang-decoration
broken-rhythm
grace-group
tuplet
repeat
```

频率最高的一些：

```text
barline              423
note                 415
fractional-duration  355
explicit-duration    213
quoted-annotation    189
note-chord            132
rest                  110
accidental             81
```

注意：

> Scanner 的 feature detector 只是发现语法“存在”，不是正式 grammar。

例如：

```text
tie-or-hyphen
slur-like-group
quoted-annotation
```

仍需正式 Lexer/Parser 精确定义。

---

# 22. 当前推荐整体架构

核心原则：

```text
JCX
 ↓
Lossless JCX AST
 ↓
Normalized Muse Domain Model
 ↓
Layout Model
 ↓
Renderer / MIDI / Editor
```

不要：

```text
JCX
 ↓
VexFlow objects
```

VexFlow 应只是 Renderer Adapter，不是 Domain Model。

---

# 23. Desktop 技术路线

项目当前建立的技术路线是：

```text
Electron
Electron Forge
React
Vite
TypeScript
Zustand
Vitest
```

历史 scaffold 选择版本：

```text
Electron 44
Electron Forge 7
React 19.3
Vite 8
TypeScript 5.9
Vitest 5
```

具体版本请：

> **以当前本地 `package.json` 为最终事实。**

不要为了“和 HANDOFF 一样”强行降级/升级依赖。

---

# 24. Electron 边界

推荐保持：

```text
Electron Main
├─ File IO
├─ Native dialogs
├─ Print
├─ PDF
├─ MIDI device / native integration
└─ app lifecycle

Preload
└─ Typed IPC bridge

Renderer
├─ React UI
├─ Editor
├─ Notation
└─ State
```

安全设置应保持：

```ts
contextIsolation: true
nodeIntegration: false
sandbox: true
```

Renderer 不要直接：

```ts
import fs from 'node:fs';
```

格式层则应该尽量完全独立于 Electron：

```text
src/formats/jcx
```

必须可以在：

```text
Vitest
Node scripts
Electron
future web app
```

中复用。

---

# 25. 推荐源码分层

目标结构可逐渐收敛为：

```text
src/
├── main/
│   └── ...
├── preload/
│   └── ...
├── shared/
│   └── ipc.ts
├── formats/
│   └── jcx/
│       ├── decode/
│       ├── lexer/
│       ├── parser/
│       ├── serializer/
│       ├── ast/
│       └── normalize/
├── domain/
│   ├── score/
│   ├── voice/
│   ├── note/
│   ├── chord/
│   └── tab/
├── notation/
│   ├── staff/
│   ├── jianpu/
│   ├── tab/
│   └── chord/
├── editor/
│   ├── commands/
│   ├── selection/
│   ├── history/
│   └── chord/
├── playback/
│   ├── transport/
│   ├── midi/
│   └── audio/
└── renderer/
    ├── app/
    ├── components/
    └── styles/
```

不要求一次性全部创建空目录。

只在进入对应 milestone 时建立。

---

# 26. 当前项目中已讨论/建立的 JCX 文件

**M1.4 / M1.5 更新（本节此前的清单已过时，按下方为准）：**

Scanner（M1.1，不变）：

```text
scripts/jcx/scan-corpus.ts
scripts/jcx/lib/decodeJcx.ts
scripts/jcx/lib/classifyLine.ts
scripts/jcx/lib/types.ts
```

语料回归 + 共享校验逻辑（M1.4 / M1.5 T6 新增）：

```text
scripts/jcx/corpus-lex-test.ts     # npm run jcx:corpus-test；Lexer + AST 两级断言
scripts/jcx/lib/astInvariants.ts    # AST 不变量校验，测试与脚本共用，避免两份实现漂移
```

正式的 JCX 格式层实现（M1.4 Lexer + M1.5 AST + M1.6 Parser，详见 §30.1 的
文件结构清单）：

```text
src/formats/jcx/index.ts      # 对外唯一入口：loadJcx + 类型再导出
src/formats/jcx/loadJcx.ts     # lexJcx → buildAst → parseJcxDocument 一站式
src/formats/jcx/encoding/       # 编码检测 + 解码
src/formats/jcx/lexer/           # M1.4：source → token 流
src/formats/jcx/ast/              # M1.5：token 流 → Lossless AST
src/formats/jcx/parse/             # M1.6：AST → Domain（归一化 + diagnostics）
src/domain/                         # M1.6：纯音乐模型，零 formats 依赖
```

**M1.6 T10b 已删除的早期 scaffold**（M0 时期产物，不要再去找它们，也不要按
旧签名写代码）：`src/formats/jcx/parseJcx.ts`、`src/formats/jcx/parseGChord.ts`、
`src/domain/music.ts`（旧 `MuseScoreDocument` / `MuseTrack` / `GuitarChord.baseFret`），
以及对应的 `tests/unit/parseJcx.test.ts`、`tests/unit/parseGChord.test.ts`、
`tests/fixtures/minimal.jcx`。应用层现状：

```text
src/renderer/app/store.ts             # 走 loadJcx，状态为 { score, diagnostics }
src/renderer/components/*.tsx          # 读 score.titles/credits/voices/chordShapes + 诊断列表
src/notation/chord/ChordDiagram.tsx     # 读 domain 的 GuitarChord（capoFret + strings[6]）
```

接手 Agent 开始工作前应先检查真实项目树：

```bash
find src scripts docs tests -maxdepth 4 -type f | sort
```

不要仅根据本 HANDOFF 假设所有早期 scaffold 文件仍保持原样。

---

# 27. TypeScript 工程约束

当前根级：

```text
tsconfig.json
```

应启用较严格配置。

关键选项：

```json
{
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "exactOptionalPropertyTypes": true,
  "noImplicitOverride": true,
  "noFallthroughCasesInSwitch": true,
  "noImplicitReturns": true,
  "noEmit": true
}
```

这些严格模式是有意的。

不要为了快速消灭错误而关闭：

```text
strict
noUncheckedIndexedAccess
exactOptionalPropertyTypes
```

尤其 Parser 很依赖这些检查来避免：

- token 越界
- optional field 错误
- 不完整 switch
- 非法状态

---

# 28. 当前开发命令

已使用：

```bash
npm run typecheck
npm run jcx:scan
```

典型：

```json
{
  "scripts": {
    "typecheck": "tsc --noEmit",
    "jcx:scan": "tsx scripts/jcx/scan-corpus.ts"
  }
}
```

接手后首先执行：

```bash
npm install
npm run typecheck
npm run jcx:scan
```

如果项目已有 test：

```bash
npm test
```

如果 Electron dev script 已配置：

```bash
npm run dev
```

具体以 `package.json` 为准。

---

# 29. Scanner 历史坑：不要回退

Scanner 初版曾有一个错误策略：

> 一旦进入 Voice，所有无法识别的行都自动当作 body。

伪代码：

```ts
if (
  classified.kind === 'unknown' &&
  hasActiveVoice
) {
  classified.kind = 'body';
}
```

这会造成：

```text
Unknown = 0
```

但这个 0 是假的。

后来已经移除这个策略。

第二轮扫描暴露：

```text
Unknown lines    45
Unknown patterns 5
```

随后分析确认：

```text
39 条 = inline [V:...]
6 条  = text block content
```

Scanner v0.2 正式加入：

```text
inline-field
text block state
```

最终才得到真正的：

```text
Unknown = 0
```

接手 Agent 不要再恢复“自动吞 Unknown”的策略。

---

# 30. 当前 Milestone

当前状态：

```text
✅ M0
Project initialization / scaffold

✅ M1.1
Corpus Scanner v0.2

✅ M1.2
Corpus Discovery / first analysis

✅ M1.3
JCX_SPEC.md v0.1

✅ M1.4
Lexer / Tokenizer

✅ M1.5
Lossless JCX AST

✅ M1.6
Parser / Domain Model

✅ M1.7
Serializer

✅ M1.8
Round-trip compatibility（fixture 矩阵 + closure + CI 看板，见 §30.1「M1.8
实际状态」；2026-09-16 GitHub Actions run 35054230663 于 macOS/Windows/Ubuntu
三平台 typecheck / test / fixture report 全绿后封板）

✅ M2
Notation Rendering（T0–T9 已完成，已推送：Chord / Jianpu / TAB / Staff 四种记谱可渲染，
T8 render matrix 契约测试（C1/C2/C3）与 T9 文档封板均已完成；
T7 ✅ 2026-09-22 封板（CI run 35696163723）；M2 ✅ 2026-09-22 封板：24d233c 推送后
GitHub Actions run 35700198783 macOS/Ubuntu/Windows 三平台 typecheck / test / fixture-report 全绿；
现状与债务总表见 §30.1「M2 进行中状态」）

→ M2.5
Score System Layout（乐谱系统版式：跨声部按小节对齐的统一 spacing、`bracket=N` 视觉分组成系统、
和弦图作为 system overlay（开启 D11 和弦名→`%%gchord`，同名 >1 不猜只画名 + 诊断）、TAB beam grouping、
两端对齐、歌词随简谱行、按系统分页；目标版式与架构边界见 `docs/UI_DESIGN_BRIEF.md` §2.7 / §10.16–10.18；
2026-09-22 用户裁决插在 M3 之前；方案已冻结为 `docs/M2.5_SYSTEM_LAYOUT_PLAN.md` v1.0；
T0 ✅ 2026-10-04（`6e5a532`，CI run 37137587990 三平台全绿；命名修订 `3f5b48c`）；
T1 ✅ 2026-10-04（`2b9882c`，CI run 37140019863 三平台全绿）；
T2 ✅ 2026-10-04（`218d143`，CI run 37177350122 三平台全绿）；
T2.1 ✅ 2026-10-04（`9037351`，CI run 37181088740 三平台全绿，小节错位锁存）；
T3 ✅ 2026-10-04（`7ee1e27`，CI run 37189546271 三平台全绿，共享小节时间轴）；
T3.5 ✅ 2026-10-04（`d2486aa`，CI run 37212689335 三平台全绿，TAB / 简谱节奏刻印）；
T4 ✅ 2026-10-05（`9661810`，CI run 37271250936 三平台全绿，公共几何编排）；
T5 ✅ 2026-10-05（`ed4ea88`，CI run 37284116914 三平台全绿，外部几何适配）；
T5.S ✅ 2026-10-05（VexFlow shared timing spike，`feasible-with-cost` / no adapter merged，Staff 保持 tier 1）；
T6 ✅ 2026-10-05（`c74094e`，CI run 37296973259 三平台全绿，和弦图层水平规划）；
T8 ✅ 2026-10-05（`b513261`，CI run 37305952319 三平台全绿，最终系统纵向编排）；
T9a ✅ 2026-10-05（`49b0e11`，CI run 37312875513 三平台全绿，页面模型）；
T9b ✅ 2026-10-05（`9eb5722`，CI run 37325626662 三平台全绿，renderer system 化）；
T9b.S ✅ 2026-10-06（`17efec3`，CI run 37339645866 三平台全绿，Staff 纵向需求，T9c 前插入的 pre-seal 阶段）；
T9c A0 ✅ 2026-10-06（`2c2634c`，CI run 37346900838 三平台全绿，seal coverage 测试加固）；
T9c.P ✅ 2026-10-06（code `1e7fb1c` CI run 37359560191 + docs `42fb4df` CI run 37360974994 attempt 2，均三平台全绿，简谱歌词 / 弧线横向锚点，T9c Stage A 中断后插入）；
T9c Stage A ✅ 2026-10-06（validation base `42fb4df` 本地 final validation + 六文档同步 + 独立 docs review；docs `9a1fd5d`，CI run 37452773013 attempt 1 三平台全绿；见 §30.1「M2.5 T9c Stage A 实际状态」）；
Stage B ✅ 2026-10-06（final seal `30395fe`，CI run 37457437828 attempt 1 三平台全绿）——M2.5 ✅ SEALED）

→ M3
Editor Core
（M3.P0 架构规划 ✅ 2026-10-07 SEALED：`docs/M3_EDITOR_CORE_PLAN.md` v5，`c046260`，CI run 37513609019 三平台 success；
T0 纯核心契约 ✅ 2026-10-09 SEALED：`bee1224`，CI run 37944766436 attempt 1 三平台 success；
T1 拆为 T1a / T1b / T1c：T1a 文件编解码边界 ✅ 2026-10-10 SEALED（`cbba29c`，CI run 38035446020 attempt 1；docs seal `2cd118a`，CI run 38037437600）；
T1b Open 能力激活与真实窗口 IPC ✅ 2026-10-11 SEALED（T1b-1 `104b8e0` / 38040120314、T1b-2a `b198bb1` / 38044009269、
T1b-2a′ `1bb9755` / 38047444068、T1b-2b-1 `158114d` / 38148415852，main `1eb2289` / 38149886220；docs-only seal `bb9231d` / CI run 38151844787 三平台 success）；
T1c ✅ 2026-10-12 SEALED：Preflight r2 已裁决（三阶段 B′）；T1c-1 窗口安全加固代码验收通过（2026-10-12，`b79172e`，CI run 38215803880 三平台 success，不封板）；
T1c-2 会话迁移与新 Open IPC 切换代码验收通过（2026-10-12，`d8cb04e`，CI run 38220816649 三平台 success，不封板）；
T1c-3 按 2026-10-12 修订后的阶段 Seal Gate 完成（macOS 真实 GUI 人工辅助验收；Windows / Ubuntu 以三平台 CI 为阶段依据，真实 GUI 人工验收未执行、为发布前硬门）；
T1c / M3 T1 整体 ✅ 2026-10-12 SEALED（docs-only seal `05359f0`，CI run 38233013156 三平台 success）；F1 / F2 构建打包问题待解决；
T2 History Core ✅ 2026-10-14 SEALED（code `1b2a1cf` / CI run 38559027099；docs-only seal `5363d38` / CI run 38562968395 三平台 success）；
T3 源码输入 + 解析调度：Preflight r3 与实施 Gate 附录 v2 已裁决，拆为 T3a / T3b / T3c；T3a ✅ 2026-10-21 实现与 CI Gate PASS（`ffd37c9` / CI run 39581666437，
PR #1 合并为 `087dc36` / main CI run 39585682584，三平台 success；当时源码面板仍只读）；T3b ✅ 2026-10-23 实现与三平台 CI 通过（`6bf8faf` / CI run 39924238908，
PR #2 合并为 `dfd3fcf` / main CI run 39928586564，三平台 success；当时源码面板仍只读）；T3c 2026-10-26 实现完成并已合并 main（仅 macOS 开放源码编辑；`d18dcb6`，
PR #3 合并为 `ac21ffd` / main CI run 40308679683，三平台 success；Gate B1 PASS WITH DOCUMENTED EXCEPTIONS、B2 / B3 PASS；macOS 开放源码编辑，Windows / Linux 只读）；
T3（macOS 源码编辑范围）✅ 2026-10-29 SEALED（docs-only seal `e414ba3` / main CI run 40838859596 attempt 2 三平台 success，仅 macOS 范围）；T3 跨平台完整范围未封板（G4-Windows / G4-Linux 待验收）；
T4 Seal candidate（2026-12-24 Gate C docs-only seal，该提交合并后的 main CI 三平台 success 后为 ✅ SEALED）：Gate A / B1 / B2 / B3 PASS（macOS 本地验收范围，基线 `07f6052`）；PR CI 修复 `a8c6059` 后三平台全绿；
Gate B4 PASS（2026-12-23 用户裁决；组字中 Cmd+S 列为例外，2026-12-24 追加接受 R12 拖放未完成为例外；head `e6f1af4`，PR CI run 51092988014 三平台 success）；
PR #5 已合并 main（2026-12-23，`3ae2f31` / main CI run 51308936140 三平台 success）；Gate B5（跨平台 W-DISK / 三平台定稿）PASS（2026-12-24 用户裁决；PR #8 合并为 `5b8a18d` / main CI run 51525955775 三平台 success）；
Windows / Linux 真实 GUI 未验收；T5 NOT AUTHORIZED，T6–T9 NOT STARTED，整个 M3 未封板）

→ M4
Playback / MIDI

→ M5
Import / Export / Print

→ M6
Compatibility hardening / Packaging
```

## 30.1 M1.4 / M1.5 实际状态

M1.4（Lexer）与 M1.5（Lossless AST）已完成并通过 §56 / §57 的 DoD（逐条证据见
本节末尾）。给下一位接手 Agent 的现状快照：

**文件结构**（`src/formats/jcx/{encoding,lexer,ast}/`）：

```text
src/formats/jcx/
  encoding/
    decodeJcx.ts        编码检测 + 解码（BOM → ASCII → UTF-8 → GB18030 兜底）
    types.ts
  lexer/
    index.ts             对外入口 lexJcx()
    lexDocument.ts        逐行分类主循环（含 text block 状态机）
    lexLineKinds.ts        行级 token 化：field / directive / inline field / magic header 等
    lexModes.ts             §13.2 pitch/tab 模式状态机
    lexBody.ts / lexBodyCommon.ts / lexBodyPitch.ts / lexBodyTab.ts
                             正文 token 化（含 M1.5 T4 前置的 N/ 修复，见下）
    lineSplit.ts             CRLF/LF 行切分，行尾 eol token
    lineVocabulary.ts        行级正则 / 关键字表
    sourceSpan.ts            SourceSpan 工具
    token.ts                 token 类型总表 + flattenTokens/rawOf
    tokenBuilder.ts           行内 token 累积器
    diagnostics.ts            JcxDiagnostic 类型 + 构造
  ast/
    index.ts               对外入口 buildAst() + 类型重导出
    nodes.ts                 AST 节点总表（T1）
    astPath.ts                AstPath 构造/解析（行级 Lx.y、文档级 D.bom）
    buildLines.ts              行级 builder：9 种行 kind → JcxLineNode
    buildBodyLine.ts            inlineFieldLine / bodyLine 外壳装箱
    buildBodyItems.ts            正文 token 流 → note/rest/chord/grace/tabNote/tabGroup 分组主循环
    groupPitch.ts / groupTab.ts / groupBrackets.ts
                                 note/tabNote 组合规则、chord/grace/tabGroup 括号组合（参数化，防导入环）
    tokenCursor.ts                token 流游标（分组阶段用）
    leaf.ts                        token → 叶子节点构造
    printAst.ts                    AST → 原文还原（printNode/printLine/printAst）
```

**核心不变量**：

- Lexer 层：`flattenTokens(lines)` 的 `raw` 拼接 `=== decodeJcx(bytes).text`；
  逐行同理（§29.5）。
- AST 层：`printAst(buildAst(lexJcx(bytes))) === decodeJcx(bytes).text`。
- 两层都**零归一化、零自产 diagnostic**——AST 的 `diagnostics` 字段与
  `lexJcx` 的 `diagnostics` 是同一个数组引用（不复制、不新增）。

**AST 边界**（M1.5 已拍板，不在 M1.6 之前重新讨论）：

- A–F 六条组合规则：note = `accidental* pitchLetter octaveMark* duration?`；
  rest = `(rest|hiddenRest) (duration? | tabDurSep duration?)`；chord/grace/
  tabGroup 是括号组合，未闭合时省略 `close` 而不是拒绝构造；tabNote =
  `strokePrefix? stringLetter fret? tabDurSep? duration?`；brokenRhythm /
  tie / slur / tupletStart / tabRelation 永远是 note 的兄弟节点，不并入 note；
  `V:` 等字段行不切属性，只保留整段 `fieldValue`。
- 分组是 **mode-free** 的：分组器不读 `line.mode`，只读 token kind（lexer 已经
  在词法层用不同 token kind 区分了 pitch 与 tab，如 `pitchLetter` vs
  `stringLetter`、`chordOpen` vs `tabGroupOpen`）。
- 通用叶子（`kind: 'token'`）是**永久合法**的 fallback，不是待补全的占位——
  无法安全组合的 token（孤立 duration、多余的 `]`、悬空 strokePrefix……）原样
  落地为通用叶子，语料回归里的「残留通用叶子」清单是现状快照，不是缺陷清单
  （见下方语料回归结果）。
- `AstPath` 只承诺「同一次快照内唯一且确定」，不承诺跨编辑稳定；行级用
  `Lx[.y...]`，文档级（目前只有 BOM）用 `D.bom`；textBlock 内部子节点复用
  begin 行的 `Lx` 作为 path 基座（`Lx.0` 是 begin，`Lx.1..n` 是内容行，
  `Lx.(n+1)` 是 end），避免与 begin 行自身的物理行号 path 碰撞。

**测试与语料回归命令**：

```bash
npm run typecheck
npm test                  # 即 vitest run；不要用 npx
npm run jcx:corpus-test   # 仅本地 validation evidence；当前 GitHub Actions workflow 不执行该命令（语料不进 git；本地缺失时脚本打印 skip 并 exit 0）
npm run jcx:scan
```

**语料回归结果**（11 个本地文件，`npm run jcx:corpus-test` 实际输出，两级）：

- Lexer 级：11/11 OK（0 个 error 级 diagnostic；1 个 warning；29 个 info；
  1 个 raw token，即 §26.4 U34a 那个孤立 `.`）。
- AST 级（M1.5 T6 新增）：`printAst` 全文不变量 + 逐行不变量 + path 唯一性
  递归检查（含 BOM、textBlock 的 begin/lines/end、body 组合节点及全部叶子）
  ——11/11 OK。
- **残留通用叶子**（**item 位置**口径，只统计 `bodyLine.items` /
  `inlineFieldLine.trailing` / chord-grace-tabGroup 的 `items`（含嵌套）里的
  `kind === 'token'` 节点，不算 note/rest/tabNote 内部 children、括号组
  open/close、字段行外壳 children——那些要么已被组合节点消费，要么是专用叶子，
  不是「没被组合」；`scripts/jcx/lib/astInvariants.ts` 的
  `collectResidualItemLeaves` 与 `tests/unit/jcx/ast/preservation.test.ts`
  里的两个固定用例——`"C2 |"` 残留 0、`"|2 |"` 残留 1——钉住这个口径；只是观测
  指标，不是失败条件）：全语料共 **1 个**，即 `corpus#10` 第 101 行
  `|||2` 之后那个裸露的 `duration` 叶子（`2`）——它前面没有 pitchLetter 可
  依附，不能组成 note，落在 bodyLine.items 里原样保留。这正是**真实语料中
  未解释的 syntax residual**：JCX_SPEC §19.2 / Appendix A U26 已经调查过它，
  结论是更像笔误而非跳房子记号，证据不足以实现任何语义，Lossless AST 按设计
  原样保留，不猜测语义，留给 M1.6 或后续更多证据出现时再处理。
- Lexer `N/` 修复（`9c812f1`）：ABC 2.1 §4.3 的 `N/` 简写（等价 `N/2`）此前被
  切成两个 duration token，`D3/` 这种写法因此不能被 note 完整吸收；修复后
  `DURATION_RE` 按 `N/N` → `N/` → `N` 的顺序尝试最长匹配，语料里唯一一处
  `D3/`（`corpus#08`）不再产生孤立 duration 叶子。

**DoD 证据**（对应 §56 / §57，逐条见文件/测试/命令而非重新誊写清单本身）：

- §56（M1.4 DoD）：不依赖 Electron / pure TypeScript —— `src/formats/jcx/{encoding,lexer}/`
  下 `grep -rn "electron"` 无命中；source spans —— `lexer/sourceSpan.ts` +
  每个 token 的 `span`；raw lexeme —— `token.raw`；no uncaught error on 11-file
  corpus / self-authored fixtures / strict TypeScript passes —— 均见上方语料
  回归结果与 `npm run typecheck`。
- §57（M1.5 DoD）：lossless / comments preserved / text blocks preserved /
  directive raw value preserved / duplicate fields preserved / order
  preserved / inline fields preserved —— `tests/unit/jcx/ast/lossless.test.ts`
  对全部 fixture 的断言①（`printAst === decodedText`）与本轮新增的
  `tests/unit/jcx/ast/preservation.test.ts`（`duplicate-fields.jcx` 等）；
  unknown/future syntax representation —— 通用叶子机制（`nodes.ts`）；source
  span —— 每个节点的 `span`；no renderer dependency —— `src/formats/jcx/ast/`
  下无任何渲染层 import。

**已知工程限制**（实现内部一致性问题，不是 JCX 格式语义未验证，因此不进
`JCX_SPEC.md` Appendix A）：

- **orderly 模式下「当前声部」判定在两个模块里不一致**（M1.6 T8 排查歌词对齐
  时发现）：`src/formats/jcx/parse/body/segments.ts` 的 `advanceOrderly`
  （T5 P1 修复）按 body 区 `V:` 行**自身写的 id** 切换「当前声部」，决定段落
  归属（`VoiceSegment.voiceId`）；但决定**词法扫描模式**（pitch 还是 tab，
  直接影响正文 token 被切成 `note`/`chord` 还是 `tabNote`/`tabGroup`）的
  `src/formats/jcx/lexer/lexModes.ts` 的 `resolveMode`（`'field'` 分支，约
  L335–349）仍按**声明顺序位置** `prescan.order[state.segmentIndex]` clamp，
  不看该行自身写的 id。两者在现有 11 个语料文件上从未分叉（`segments.ts`
  文件头注释已如此声称），但用最小构造样本可复现分叉：2 个声部、`V:2` 声明
  `style=tab`，body 区用 `V:2` 切换到该声部——`segments.ts` 正确把后续正文
  行归到 v2，但 `lexModes.ts` 仍按 position 把它解析成 pitch 模式，导致
  T6 扫出的事件 kind 与「预期该声部的 style」不一致。复现文件已用于 M1.6 T8
  的排查（未入库，属临时调试产物）。
  - 影响面：仅当 orderly 模式（无 `[V:...]`）下同时出现「≥2 个声部且 style
    不同」时才可能触发；11 个语料文件全部使用 `[V:...]`（inline 模式）或单
    一 style，不受影响。
  - 修复方向：统一两个模块的「当前声部」判定逻辑（例如让 `lexModes.ts` 也
    按行自身 id 查表，而不是 position clamp），属于 T4–T7 既有代码的改动，
    不在 M1.6 T8（歌词对齐）范围内，留给后续处理 orderly 多声部场景时一并
    解决。

### M1.6 实际状态（Parser / Domain，T10b 收口）

M1.6 已完成并通过 §58 DoD（逐条证据见本小节末尾）。管线定型为
**Lossless AST → `src/formats/jcx/parse/`（归一化）→ `src/domain/`（纯音乐模型）**，
应用层唯一入口是 `loadJcx`。

**文件结构**：

```text
src/formats/jcx/
  index.ts              对外唯一入口（loadJcx + Score/Voice/Diagnostic 等类型再导出）
  loadJcx.ts             lexJcx → buildAst → parseJcxDocument 一站式；LoadResult = ParseResult & { lex, ast }
  parse/
    index.ts              parseJcxDocument()；ParseResult { score, diagnostics, index } 的唯一定义处
    origin.ts              AST 节点 → SourceRef（AstPath 字符串）
    diagnostics.ts          parse 层 DiagnosticBag（`jcx.parse.<area>.<problem>`）
    header.ts               header 字段归一化（T/C/I/N/X/M/L/Q/K + unknown/ignored 分流）
    keyMeter.ts              M: / K: / Q: 解析（C、C| 等只留 raw）
    duration.ts               durationRaw × unitLength → Rational（L: 缺省推导）
    voice.ts                   V: 属性别名归一化 + unknownAttributes
    gchord.ts / directives.ts   %%gchord → GuitarChord；全部 %% 指令 + text block
    buildIndex.ts               DomainIndex（byPath / eventById / relationById / relationsByNote / voiceById）
    body/
      segments.ts                段落 → 声部归属（inline [V:n] 与 orderly 两种模式）
      scan.ts / scanLeaf.ts / scanPitch.ts / scanTab.ts
                                  AST item → MusicEvent + ScanMarker（marker 不进 events）
      pairing.ts + pairTies / pairSlurs / pairTuplets / pairTabRelations /
      pairBrokenRhythm / pairShared
                                  marker 配对为 Relation；broken rhythm 直接改写相邻时值
      lyrics.ts                    w: 音节对齐到可唱事件
src/domain/
  index.ts       公共入口 + DomainIndex 定义
  rational.ts     Rational（den>0、gcd=1；cmp 用 BigInt 交叉乘，无浮点近似）
  ids.ts           VoiceId / EventId / RelationId / NoteRef / noteRefKey
  sourceRef.ts      SourceRef（domain 自有的字符串类型，不 import AstPath）
  event.ts           MusicEvent 十个分支 + Note/Rest/TabNote/Decoration/ChordSymbol 值对象
  relation.ts         Tie / Slur / Tuplet / TabRelation（status 为 parse-recovery fact）
  voice.ts             Voice + LyricLine + isKnownVoiceStyle
  score.ts              Score 聚合根 + Meter/Tempo/KeySignature/GuitarChord/RawDirective/TextBlock
```

**Domain 边界**（已拍板，不在 M1.7 之前重新讨论）：

- **Event / Relation 是唯一真相源**：syntax marker（tuplet 起始、slur 括号、
  tie 连接符、broken rhythm、TAB 关系连接符）**永远不出现在 `Voice.events`**，
  它们在 parse 层被消费成 `Voice.ties/slurs/tuplets/tabRelations`；
  `pairing.ts` 有 consumed/unhandled 审计，语料上 unhandled 恒为 0。
- **NoteRef 而非独立 NoteId**：chord member 没有独立生命周期，
  `NoteRef { eventId, memberIndex? }`，省略 `memberIndex` 即指整个事件，
  反查 key 为 `noteRefKey()` = `` `${eventId}#${memberIndex ?? ''}` ``。
- **SourceRef 是 domain 自有的 `string`**：parse 层把 `AstPath` 的字符串形式写入，
  domain 因此不需要 import ast 层。
- **Rational 不用浮点**：`fromParts` 约分前后各查一次 safe integer 越界；
  `cmp` 用 BigInt 交叉乘。
- **零 formats 依赖守卫**：`tests/unit/domain/architecture.test.ts` 递归扫描
  `src/domain/**/*.ts`，禁止 import `formats/` `renderer/` `main/` `preload/`
  `notation/` `node:` `electron`（含 type-only 与动态 import）。T10b 删除
  `music.ts` 后该测试**不再有任何豁免文件**。
- **id 只在快照内稳定**：`voiceId` 按声明序号、`eventId` 按事件流下标、
  `relationId` 按 kind + 序号，**不跨编辑稳定**，reconciliation 留给 M3。

**归一化规则要点**（完整表见方案 v1.1 §2）：

- V: 属性别名 `nm/ins/vol/volumn/brk/brc/stv/spc/gch` → 正名字段；
  未识别 `k=v`（含 `play=`）进 `unknownAttributes`，不猜别名、不提升为布尔。
- `T:/C:/I:/N:` 多条保持有序数组，禁止拼接；同 id `V:` 重复为属性级后者赢、
  origins 累加。
- `L:` 缺省且有 `M:`：`<0.75 → 1/16`，`≥0.75 → 1/8`（CONFIRMED BY DOCUMENTATION）；
  缺省且无 `M:`：`unitLength` 留空、只存 `durationRaw`、不算 `duration`（方案 §7 E1）+ warning。
- `M:C` / `C|` 不换算，只留 raw（`Meter` 的 `raw` 分支）。
- body 内 `T:/C:/M:/K:/Q:/X:` 等非法 header 字段进 `score.ignoredFields`，
  不污染正式字段（`L:`/`w:` 除外）。
- `%%gchord` 项数 ≠ 6 或形态非法时**不构造** `GuitarChord`，
  但 `Score.directives` 永久保留每一条指令原文——「解析失败」永远不等于「原文丢失」。

**Evidence 策略（§0 固定审查项第 1 条）**：任何 spec 标 UNVERIFIED 的语义
**不得**因为「看起来合理」或「语料恒为某值」提升为 Domain 行为或字段，
只保留 raw + diagnostic。当前按此处理的已知未验证项：

| 项 | Domain 表示 | 未做什么 |
| --- | --- | --- |
| `play=` (§12.2) | `Voice.unknownAttributes` | 不提升为布尔、不猜别名 |
| `Z` 多小节休止 (§15.2) | `Rest { variant: 'Z', duration? }` | 不赋多小节语义 |
| `@` 隐藏休止 (§15.3) | `Rest { variant: '@' }` | 不赋隐藏行为，正常占时 |
| tuplet `q === 0` (U25) | `Tuplet { q: undefined }` + info | 不派生任何时值缩放 |
| `corpus#10` 的 `\|\|\|2` 残留裸 `2` (U26) | `UnknownEvent { raw: '2', tokenKind: 'duration' }` | 不实现通用 `\|N` 记号 |
| 临时记号跨音符延续 (§14.3) | 只存 `Note.accidental` 原值 | 不做小节内延续推断 |
| 横按记法 (§10.1) | `GuitarChord.barres` 恒为 `[]` | 不从指法反推横按 |
| repeat 形态的 barline (§18) | `BarlineEvent.raw` | 不解析反复语义，留 M2/M4 |
| 装饰属于哪个音 (方案 E2) | `DecorationEvent` 独立事件 | 归属由 M2 渲染层推断，Domain 不固化 |
| 歌词 `-` / `_` / `\|` (§24.3) | 普通字符 | 不做连字符/延长线语义 |

**对外入口**：

```ts
import { loadJcx } from 'src/formats/jcx';
const { score, diagnostics, index, lex, ast } = loadJcx(sourceOrBytes);
```

`loadJcx` 本身永不抛异常；唯一可能逸出的是字节输入时 `decodeJcx` 的
`JcxEncodingError`（UTF-16 BOM / 不支持的编码）。**结构问题一律以 diagnostic
呈现**，因此 renderer 的 store 里没有 `error` 状态，永远有一个可渲染的 `Score`。

**验证命令**：

```bash
npm run typecheck
npx vitest run             # 34 个测试文件 / 1706 个用例
npm run jcx:corpus-test    # 三级：Lexer / AST / parse，本地语料不进 git，缺目录时 skip 并 exit 0
npm run jcx:scan
```

**语料 parse 级结果**（11 个本地文件，`npm run jcx:corpus-test` 实际输出）：

- parse 级 11/11 OK，**0 条 error 级 diagnostic**。
- 27 个 voice、9288 个 event。
- tie：1161 resolved / 12 unresolved；slur：333 closed / 0 unclosed；
  tuplet：16 complete / 0 incomplete；TAB relation 24；lyric 音节对齐 94。
- gchord 6 个（`corpus#07`），`%%` 指令 13 条。
- parse 级 diagnostic 直方图（观测指标，非失败条件）：14 个 distinct code，
  最高的是 `jcx.rest.uppercase-z` 20、`jcx.parse.lyrics.overflow` 16、
  `jcx.parse.tie.unresolved` 12、`jcx.voice.segment-by-order` 9。
- `UnknownEvent` 清单：2 个，`tokenKind` 分别是 `duration`（U26 那个 `|||2`）
  与 `raw`（U34a 那个孤立 `.`）——与 AST 级「残留通用叶子」是同源的两处，
  是真实语料中未解释的 syntax residual，不是缺陷清单。

**§58 DoD 逐条证据**：

1. *11 local corpus files parse* —— `npm run jcx:corpus-test` parse 级 11/11 OK。
2. *no crash* —— `loadJcx` 异常契约（见 `loadJcx.ts` 顶部 JSDoc）+ 语料 0 error。
3. *meaningful diagnostics* —— `parse/diagnostics.ts` + 上方 14 code 直方图；
   每条 diagnostic 带 severity、span 与 `path`（AstPath 字符串）。
4. *V aliases normalize* —— `parse/voice.ts` + `tests/unit/jcx/parse/voice.test.ts`。
5. *styles optional* —— `Voice.style?: string`（原值保留）+ `isKnownVoiceStyle`
   守卫；`tests/unit/domain/architecture.test.ts` 有该守卫的用例。
6. *UTF-8 / GB18030 supported* —— `encoding/decodeJcx.ts`；语料 10 个 gb18030 +
   1 个 utf-8 全部 OK。
7. *Muse marker optional* —— 11 个语料里 **5 个没有 `%MUSE2`**
   （`corpus#02` / `corpus#03` / `corpus#08` / `corpus#10` / `corpus#11`）
   照样 parse 通过；T10b 同时移除了 renderer store 里 scaffold 自造的
   「无 `%MUSE2` 抛错」。
8. *text block safe* —— `parse/directives.ts` 的 `toTextBlock`，未闭合时
   `closed: false` 而不是拒绝构造或丢内容。
9. *guitar directives represented* —— `Score.chordShapes`（派生，只含合法 gchord）
   + `Score.directives`（事实，全部 `%%` 原文）；
   `tests/unit/jcx/parse/gchord.test.ts` / `directives.test.ts`。
10. *music body represented structurally* —— `MusicEvent` 十分支 + 四类 Relation +
    `LyricLine`；语料 9288 个 event；`tests/unit/jcx/parse/{scan,pairing,lyrics,invariants}.test.ts`。

**已知工程限制**：沿用上方 T8 写的「orderly 模式下当前声部判定在两个模块里
不一致」小节——M1.6 收口时仍未修复，影响面与修复方向不变（语料 11 个文件
全部不受影响）。

---

### M1.7 实际状态（Serializer，T7 收口）

M1.7 已完成并通过 §59 DoD（逐条证据见本小节末尾）。管线在 M1.6 的基础上补上
出口：**preserve 模式基于 AST + `printAst`**（逐字节还原原文），**canonical
模式基于 `src/domain/` 的 `Score`**（按规范形态重排版，允许丢弃纯排版细节，
但不得输出任何 UNVERIFIED 语义）。

**文件结构**：

```text
src/formats/jcx/serialize/
  index.ts              对外唯一入口 serializeJcx（preserve/canonical 两个重载）+
                         L2 投影再导出（projectScore / projectionEquals /
                         firstProjectionDifference）
  types.ts               PreserveOptions / CanonicalOptions / SerializeResult /
                         JcxUnencodableStrategy
  encodeJcx.ts            文本 → 字节（UTF-8 / GB18030，iconv-lite），架构守卫
                         只许 import iconv-lite + encoding/* + 同目录 types
  preserve.ts             `printAst(ast)` 的薄封装：AST → 原文文本 → 目标编码字节
  canonical/
    index.ts                组装：header → %% 指令/text block → 每声部 V: 声明
                             → body；固定输出 UTF-8 / 无 BOM / LF / 末尾换行
    header.ts                header 区（%MUSE2? / X / T* / C* / I* / M / L / Q /
                             unknownFields* / K，固定 role order）
    voice.ts                 V: 声明行（声部 id 按声明序号回写、属性拼写与固定顺序、
                             引号规则）
    body.ts                  声部 body 的断行规则（unitLengthChanges 强制断行 >
                             LyricLine.bodyRange 独占一行 > 小节线后断行）+ L: 重放
    bodyEvents.ts             单个 MusicEvent → 文本
    bodyRelations.ts          Tie/Slur/Tuplet/TabRelation/BrokenRhythm → marker，
                             落位与叠加顺序规则
    bodyFields.ts             body 区 ignoredFields 重放（body 字段行 or inline 字段）
    lyrics.ts                 w: 音节回写（分隔符由 offsetInLine 精确复原）+ 按
                             bodyRange 分组插入
    directives.ts             %% 指令 + text block 重放
    diagnostic.ts             canonicalWarning 工厂
  projection/
    index.ts                 projectScore 主函数 + 类型/比较函数再导出
    types.ts                  ProjectedScore 等纯数据形状
    refs.ts                   EventId/NoteRef → (voiceIndex, eventIndex[, memberIndex])
                             归一化 + Rational 归一化
    voice.ts / events.ts      逐 voice / 逐 event 投影
    compare.ts                firstProjectionDifference / projectionEquals（只报
                             字段路径，不报值——版权边界）
```

**公开 API**：

```ts
import { serializeJcx } from 'src/formats/jcx/serialize';

serializeJcx(astOrLoadResult, { mode: 'preserve', encoding?, onUnencodable? });
serializeJcx(score, { mode: 'canonical', magicHeader? });
// => { text, bytes, encoding, diagnostics }

import { projectScore, projectionEquals, firstProjectionDifference } from 'src/formats/jcx/serialize';
```

**canonical 规则摘要**：

- **行序**（拍板 B，固定 role order，覆盖 spec §27.3「保持原顺序」）：
  `%MUSE2? → X: → T:* → C:* → I:* → M: → L: → Q: → unknownFields* → K:`；
  Domain 不保存 header 字段的源行序，「原顺序」在 Domain → 文本方向不是可得事实。
- **V: 属性拼写与顺序**（拍板 C）：固定顺序
  `name sname style clef ins vol bracket brace staves space`，`ins=`/`vol=`
  用 CONFIRMED 短别名，`name=`/`sname=`/`style=`/`clef=`/`bracket=`/`brace=`/
  `staves=`/`space=` 用语料 CONFIRMED 的全称；`unknownAttributes`（含 `play=`
  等 UNVERIFIED 属性）按原序、原拼写追加在后；不含空白的值不加引号（即使含
  `"`），含空白的值加 `key="值"`，含空白且含 `"` 的值原样输出 + warning。
- **时值只用 raw**（拍板 F）：`M:`/`Q:`/`K:` 一律写值对象的 `raw`，不从
  `num`/`den` 或 Rational 重新拼；`L:` 是唯一由数值（`unitLength` 本身，不是
  从某个事件 Rational 反算）重建的字段。
- **relation 反写顺序**：`[tuplet.raw][slur '('...] 事件本体 [tie '-'][slur
  ')'...][分隔符]`（分隔符 = brokenRhythm.raw | TAB `-S-`/`-H-`/`-P-` | 空格）；
  组员级 tie 满足「覆盖全部成员各一次且状态一致」才折叠回事件级，否则逐成员写；
  TAB 标记按端点是否同组、是否为组内末成员分三种落位规则。
- **bodyRange/unitLengthChanges 断行**：`unitLengthChanges[].beforeEventId`
  是强制断行点（优先级最高，`L:` 必须紧贴生效事件前另起一行，否则会连带改写
  同一行前面事件的语义）；`LyricLine.bodyRange` 覆盖的事件区间独占一行（多
  verse 共用同一 range，按 `first#last` 去重后只产生一条事件行）；其余区间在
  小节线之后断行。两条规则冲突（`L:` 变化点落在一条正文中间）时只能牺牲歌词
  行整体性，发 `jcx.serialize.lyric-line-split`——按 T0 不变量⑥，真实语料从
  未触发这条冲突。
- **ignoredFields 重放规则**：body 区非法 header 字段（key ∈ T/C/I/M/K/Q/X）
  没有事件位置，统一写在 body 区开头（第一个 `[V:n]` 之前）；`name ∈
  T/C/I/M/K/Q/X` 写成 body 区字段行 `N: value`，其余（尤其 `L`/`w`）写成
  inline 字段 `[name:value]`（写成字段行会被提升为正式语义）；值含 `]`
  时原样输出 + warning（inline 语法无 escape）；值含换行时整条字段丢弃 +
  warning（两种写法都是单行语法）。
- **歌词分隔规则**：`LyricSyllable.text` 已含 `~`/`*`；两个音节之间是否有
  分隔符由 `offsetInLine` 精确复原（`syllables[i+1].offsetInLine ===
  syllables[i].offsetInLine + syllables[i].text.length` 即原文紧邻、不写
  分隔符，否则写回单个空格——拍板 D 规范化空白，不追究原文是几个空白）。

**canonical 有损项**（方案 §4，DoD 已注明的确定性代价，不是缺陷）：注释行不
输出（拍板 H，Domain 不建模注释）；空行、行尾空白、缩进不输出；冒号后空白
规整为一个；`V:` 属性原拼写与原顺序丢失（改用上面的固定规则）；orderly/inline
两种正文声部标注方式统一输出成 inline `[V:n]`；未闭合 text block 保持未闭合
（决策 9，不自动补 `%%endtext`）。

**diagnostics code 清单**（`jcx.serialize.*`，`grep -rn "jcx\.serialize\." src`
实测全集，11 个）：

```text
jcx.serialize.ignored-field-dropped        jcx.serialize.ignored-field-unencodable
jcx.serialize.lyric-line-split             jcx.serialize.lyric-line-unplaceable
jcx.serialize.lyric-range-shadowed         jcx.serialize.lyric-range-unresolved
jcx.serialize.tab-relation-member-position jcx.serialize.unencodable-replaced
jcx.serialize.unit-length-unrecoverable    jcx.serialize.unit-length-unresolved
jcx.serialize.voice-value-unencodable
```

**三条已知限制**（`canonical/body.ts` 文件头，M1.7 T4 实测）：

1. 深度畸形输入不保留词法扫描上下文：未闭合 `[` 里的 `|` 原文是
   `UnknownEvent`，canonical 原样写回后脱离非法上下文，重解析成正常
   `barline`（文本一致，只是分类变）。fixture 级矩阵用 `unclosed-chord.jcx`
   点名豁免 L2 断言，钉死差异恰好只有一处（`$.voices[0].events[3].tokenKind`）。
2. ~~`TabGroupEvent.stroke` parse 层从不填充~~ **已回填（2026-09-22，M2.5
   formats preflight）**：见 §30.1 M2.5 段落，`scan.ts` 顶层循环把紧邻
   `tabGroup` 的 `strokePrefix` 绑进 `TabGroupEvent.stroke`；`canonical/
   body.ts` 的文件头注释仍写着旧状态（本任务硬规则不改 serialize 代码/
   注释，留给下一次 touch 该文件时同步）。
3. 组级时值后缀 `[CEG]2` 的 `2` 被 parse 落成独立 `UnknownEvent`，canonical
   因此输出 `[CEG] 2`（往返一致，但形态与源文本不同）。

**`unclosed-chord.jcx` 的 L2 豁免**：见上方限制①；这是 fixture 级
`roundtrip.test.ts` 矩阵里**唯一**的 L2 豁免项，用「点名 + 钉死差异位置」表达
（差异恰好只有那一处），不放宽投影本身。该 fixture 的幂等是「从第二趟起稳定」
而非「第一趟就稳定」，矩阵单独断言这一点。

**语料四级回归结果**（`npm run jcx:corpus-test` 实际输出，11 个本地文件，
不写文件名）：

- Lexer 级 / AST 级 / parse 级：沿用 §30.1 M1.6 段落的数字，均 11/11 OK。
- **round-trip 级（第四级，本次新增）**：byte-identical 11/11、
  line-identical 11/11、semantic（L2 投影相等）11/11、canonical 幂等
  11/11——真实语料**没有**命中已知限制①那类差异，四项全部 100%。

**测试数**：`npx vitest run` 43 个测试文件 / 2608 个用例全部通过；
`npm run typecheck` 无错误。

**工程限制**：preserve 编辑约定——若替换 AST 中的节点，该节点及祖先的
`span` 会失效（`printAst` 不读 `span`，打印结果仍正确，但 `span` 失效后不能
再用它定位或查 `DomainIndex.byPath`），重建内部一致的快照唯一方式是
`loadJcx(serializeJcx(...).text)`，不能就地修补旧快照的派生字段（见
`preserve.ts` 文件头）。GB18030 默认 `onUnencodable: 'error'`（`encodeJcx.ts`），
显式传 `'replace'` 才会静默替换不可编码字符并发 `jcx.serialize.
unencodable-replaced` warning；canonical 恒 UTF-8，不受此限制。

**§59 DoD 逐条证据**：

- [x] *AST → JCX* —— `preserve.ts`（`printAst` 封装）+ `canonical/index.ts`
  （`Score` → 文本）。
- [x] *UTF-8* —— `encodeJcx.ts` 的 `'utf-8'` 分支；canonical 恒 UTF-8。
- [x] *GB18030 compatibility* —— `encodeJcx.ts` 的 `iconv-lite` 分支；语料
  10 个 gb18030 文件 preserve byte-identical 全部通过。
- [x] *preserve mode* —— `preserve.ts` + fixture 级 `roundtrip.test.ts` L3
  + 语料级 byte-identical 11/11。
- [x] *canonical mode* —— `canonical/index.ts` 组装 + fixture 级 L2 矩阵
  + 语料级 semantic 11/11。
- [x] *field order* —— `header.ts`（固定 role order）+ `voice.ts`（固定属性
  顺序）。
- [x] *duplicate fields* —— preserve 直接照抄原文（AST 无归一化）；canonical
  方向 `T:`/`C:`/`I:` 保序数组按拍板规则各占一行。
- [x] *text blocks* —— `directives.ts` 的 `renderTrailingTextBlocks`（未闭合
  保持未闭合，决策 9）。
- [x] *inline fields* —— `bodyFields.ts` 的 inline `[name:value]` 分支。
- [x] *Muse directives* —— `directives.ts` 的 `renderDirectives`（`%%` 指令
  原样重放，注释除外——决策/拍板 H）。
- [x] *Voice aliases* —— `voice.ts` 的固定拼写表（拍板 C）。

11 条全部可打勾，均有对应实现文件与语料/fixture 证据；无 UNVERIFIED 项被
虚勾——「Voice aliases」只回写 CONFIRMED 的短别名/全称，不包含 spec 标
UNVERIFIED 的 `volume=`。

### M1.8 实际状态（Round-trip guardrails，T0–T4，已封板）

M1.8 T0–T4 全部完成（逐条证据见本小节末尾）并于 2026-09-16 封板：push 后
GitHub Actions run 35054230663 在 macOS/Windows/Ubuntu 三平台上 typecheck、
`npm test`、`jcx:fixture-report` 三步全绿（首次 run 35054050143 的 Windows
失败是 fixture 名路径分隔符问题，已在 `fixtureNames` 生产端归一化为 `/`，
见 3042659）。**护栏定位**：本里程碑的产出是
断言、fixture、CI 产物，`src/` 是**零行为变更**——唯一 approved 例外是 T1
在 `canonical/body.ts` 加的一条谓词：`breaksLineAfter` 把
`UnknownEvent(tokenKind: 'barline')` 也算作断行点。作用域仅限断行规划，不
改变任何事件的语义分类；对 11 个真实语料文件，canonical 输出相对
`2975c1e`（M1.8 T0，本里程碑改动前的最后一个提交）逐字节不变——真实语料
从未触发这条断行规则的差异面（该规则只影响限制①命中的畸形输入）。

**fixture 矩阵**（`tests/fixtures/jcx/**/*.jcx`，运行时 glob，实测
102 个 fixture，全部原始输入无 error 级 diagnostic）：

- L1 parse：原始字节 `loadJcx` 无 error 级 diagnostic。
- L2 语义：`project(parse(x))` 与 `project(parse(canonical(x)))` 投影相等；
  唯一豁免 `L2_KNOWN_LIMITATION = { 'unclosed-chord.jcx':
  '$.voices[0].events[3].tokenKind' }`（单一定义来源见下）。
- L3 preserve：`preserve` 输出与原字节逐字节相等。
- 幂等（观测项）：`canonical(parse(canonical(x))) === canonical(x)`。
- **canonical document closure**（M1.8 T1 新增，零豁免）：把
  `canon1 = canonical(parse(x))` 当成二级 fixture 再走一遍矩阵——不动点
  `canonical(parse(canon1)) === canon1`、L2 相等
  `project(parse(canon1)) === project(parse(canon2))`、L3 闭包
  `preserve(loadJcx(canon1.bytes)).bytes === canon1.bytes`、reparse clean
  `loadJcx(canon1.text).diagnostics` 无 error 级——四项对**全部** fixture
  生效，`unclosed-chord.jcx` 也不例外（它的豁免只作用于「原始 → canon1」
  这一层，canon1 起就是不动点）。
- reparse health（M1.8 T0 新增）：原始输入无 error 级的 fixture（clean 组，
  实测 102/102，`malformedFixtureNames` 为空集）对 canonical 输出重解析
  设硬门槛（error=0）；若未来出现 malformed fixture，只观测错误数量，不设
  硬门槛。

**判定逻辑单一来源**（M1.8 T4，方案 §6 固定审查项 10）：
`tests/unit/jcx/serialize/fixtureMatrix.ts` 是唯一的判断逻辑实现——
`checkL1`/`checkL2`/`checkL3`/`checkIdempotent`/`checkReparseClean`/
`checkClosure` 六个函数，加上 `L2_KNOWN_LIMITATION` 常量。
`roundtrip.test.ts`、`roundtrip.closure.test.ts`（vitest 矩阵）与
`scripts/jcx/fixture-report.ts`（CI 看板脚本）三处都只 import 并调用这一份
逻辑，不得各自重新实现；`git grep -n "L2_KNOWN_LIMITATION ="` 只应命中
`fixtureMatrix.ts` 一处定义。

**语料级指标口径**（`npm run jcx:corpus-test`，11 个本地文件，不写文件名，
不进 git/CI）：

- T0 起的 round-trip 级五项指标：byte-identical、line-identical、
  semantic、reparseClean、idempotent；**失败条件是其中三项**
  byte-identical / semantic / reparseClean（line-identical 与 idempotent
  只观测，不影响退出码）。
- T1 新增 closure 一项，同样是失败条件。
- 上述四项失败条件（byte-identical / semantic / reparseClean / closure）
  实测 **11/11**。
- T3 新增 encoding composition（GB18030 → UTF-8 → GB18030 三段往返），
  **分母是 GB18030 文件数**（11 个语料里 10 个是 GB18030），与上面 11/11
  分开汇报，不混分母：实测 **10/10**。
- 11 个 `jcx.serialize.*` diagnostic code（`grep -rhoE
  "jcx\.serialize\.[a-z-]+" src` 实测全集）全部至少有一条直接正向测试：
  8 个由 fixture 矩阵/既有单测覆盖，`lyric-range-unresolved` /
  `unit-length-unrecoverable` / `unit-length-unresolved` 这三个
  serializer-only defensive branch（parser 不可达）由
  `canonical.boundary.domain.test.ts` 的手造 `Score` 单测覆盖（M1.8 T2）。

**四条已知限制**（`canonical/body.ts` 文件头①②③ + 本节新增④）：

1. **词法上下文丢失类**：未闭合括号上下文（chord `[` / grace `{` / TAB
   `[`）之后紧跟一条小节线时，小节线在原文里落在非法词法扫描上下文，
   parse 层产出 `UnknownEvent(tokenKind: 'barline')`；canonical 原样写回
   `|` 之后脱离了那个非法上下文，重解析成正常 `barline`——文本一致，只是
   事件分类漂移。矩阵内唯一实例是 `unclosed-chord.jcx`（`L2_KNOWN_
   LIMITATION` 钉死差异路径 `$.voices[0].events[3].tokenKind`）。M1.8 T2
   另外验证了同一类的两种形态——未闭合 `{` 后跟小节线、未闭合 TAB `[`
   后跟小节线——差异路径同构，按硬规则（L2 豁免名单不得扩大）**未入库**
   为 fixture，只在 `canonical.boundary.test.ts` 文件头描述形态，不写
   具体语料内容。
2. ~~`TabGroupEvent.stroke` parse 层从不填充~~ **已回填（2026-09-22，M2.5
   formats preflight）**：紧邻 `tabGroup` 的 `strokePrefix`（`V[ax/bx/]`
   的 `V`）现由 `scan.ts` 顶层循环绑进 `TabGroupEvent.stroke`，canonical
   的 `${event.stroke ?? ''}[...]` 规则随之生效并写回；真悬空的
   strokePrefix（不紧邻 `[` 或弦号）仍是 UNVERIFIED，不建模、不写回。
3. 组级时值后缀 `[CEG]2` 的 `2` 被 parse 落成独立 `UnknownEvent`，
   canonical 因此输出 `[CEG] 2`（往返一致，但形态与源文本不同）。
4. **（M1.8 T2 新发现，Domain 级语义丢失，非排版有损）**：`w:` 歌词行绑定
   到一个零事件声部时，canonical 找不到可挂载的事件区间，发
   `jcx.serialize.lyric-line-unplaceable` 并把**整条 `LyricLine` 从投影里
   丢弃**（不是排版细节丢失，是 Domain 语义本身在这条路径上不可逆）。
   差异表现为 `$.voices[0].lyricLines.length` 不相等，因此**不能**作为
   矩阵 fixture（会破坏 L2 相等）；`canonical.lyrics.test.ts` 已有直接
   单测钉住这个 warning + 丢弃行为。**未新增任何 L2 豁免**——这条限制
   不进 `L2_KNOWN_LIMITATION`，只作为已知限制记录在案，M1.8 T2 的探针
   验证过一种触发形态并确认现状，未入库为 fixture。

**canonical 有损项**（在 §30.1「M1.7 实际状态」清单基础上新增一条）：
`w:` 绑定零事件声部时该歌词行被丢弃并发 `jcx.serialize.
lyric-line-unplaceable`（即上面的已知限制④；两处记录同一件事，互为
交叉引用）。

**fixture report 与 CI 看板**（M1.8 T4）：新增 `scripts/jcx/fixture-report.ts`
（`npm run jcx:fixture-report`），复用上面「判定逻辑单一来源」跑 fixture 矩阵
（不含真实语料，语料指标仍只能本地 `npm run jcx:corpus-test`），stdout 打印
显式分母的六项指标；若 `GITHUB_STEP_SUMMARY` 环境变量存在（GitHub Actions
runner 上总是存在）额外追加 Markdown 表格。`.github/workflows/ci.yml` 在
`npm test` 之后新增一步 `npm run jcx:fixture-report`，三平台
（macOS/Windows/Ubuntu，见现有 job `strategy.matrix.os`）矩阵各跑一次。

**本地实测数字**（`npm run jcx:fixture-report`，2026-09-16）：

```text
fixtures: 102
L1 parse (no error):        102/102
L2 semantic exact:          101/102   pinned known limitation: 1/102   unexpected: 0
L3 preserve byte-identical: 102/102
idempotent (observational): 102/102
closure (fixed point/L2/L3/reparse): 102/102
reparse-clean (clean fixtures): 102/102   malformed observed error count: 0 across 0 fixture(s)
```

**测试数**：`npx vitest run` 实测 47 个测试文件 / 3352 个用例全部通过；
`npm run typecheck` 无错误。测试时长增量（T1 文件头实测，`npx vitest run
tests/unit/jcx/serialize` 各跑 3 次取中位数，均为 warm run）：本文件加入前
536ms（771 用例），加入后 572ms（1140 用例），增量约 +36ms，与同机三次采样
±50ms 的极差同量级——结论是这一矩阵对整体时长没有可测量的影响，而非一个
精确数字。

**验收边界（重要）**：以上全部数字来自本地 `npm run typecheck && npx
vitest run && npm run jcx:corpus-test && npm run jcx:fixture-report` 跑绿，
**只证明 workflow 配置与脚本本身正确**；封板证据是 push 后的实际运行：
GitHub Actions run 35054230663（commit 3042659）在 macOS/Windows/Ubuntu
三平台上 `npm run typecheck`、`npm test`、`jcx:fixture-report` 全部 success，
见 §60 后勾选表最后一条。

**M1.8 §60 DoD 逐条证据**：见 §60 后的勾选表。

### M2 进行中状态（Notation Rendering，T0–T9 已完成，✅ 2026-09-22 封板，CI run 35700198783）

**恢复位置（2026-09-16，最后一次实跑：typecheck 绿、vitest 58 文件 3907 用例绿、`jcx:corpus-test` 与 `jcx:fixture-report` 未受 M2 影响）**：M2 方案 v1.1.1 已冻结（任务序 T0 模型+守卫 → T1
`buildRenderScore` → T2 SVG 基础设施+度量 → T3 Chord → T4 排布/换行+Jianpu
布局 → T5 Jianpu SVG+头部+React → T6 TAB+缩放 → T7 Staff+VexFlow adapter →
T8 最终 render matrix（契约 C1/C2/C3）→ T9 文档封板）。T0–T5 已推送，
GitHub Actions run 35087178952 三平台全绿；随后按真实语料（corpus#10，一份
两声部 TAB+简谱成品）人工 smoke 的发现做了 **T5.2 real-world hardening**
（四个 fix 提交 + 一个 breve 时值能力提交，见下）；随后 **T6 TAB 六线谱 T6.1–T6.5 全部完成**（见下），
历史规划中的下一步曾是 T7 Staff + VexFlow adapter；该阶段已于 2026-09-22 完成并封板（见下方 T7 状态段）。`src/renderer` 里只剩五线谱声部显示「五线谱渲染待 T7」占位。随后 **T8 render matrix**（C1/C2/C3 三条契约对四种记谱的用例矩阵）与 **T9 文档封板**（本节与 CHANGELOG / VALIDATION / README 的同步）均已完成（见下方 T8/T9 状态段），M2 T0–T9 全部完成并于 2026-09-22 封板（原始 seal 依据 CI run 35700198783；seal 后的 T8.1 契约收紧由 run 35702615344 三平台全绿背书；T8.1 文档收尾 HEAD 3055fae 对应 run 35702885112 亦全绿）。

**管线与边界**（已由测试守住）：`loadJcx → {Score, DomainIndex} → RenderInput
→ src/notation/model（纯函数、flat 投影，不加 Measure）→ src/notation/{chord,
jianpu}/layout → SvgNode → serializeSvg / React SvgTree`。`src/notation/**`
零 react/DOM/renderer/formats/vexflow/`node:`/AST import、零 `.tsx`
（`tests/unit/notation/architecture.test.ts`）；反方向 renderer 不得 import
AST/parse 内部、不得声明 Domain→presentation helper；尺寸常量唯一来源
`src/notation/layout/metrics/`（目录：`shared.ts` / `chord.ts` / `jianpu.ts` / `tab.ts` +
`index.ts` 汇总，外部仍 `import ... from '../layout/metrics'`；守卫扫 `src/notation/**` 的裸数值字面量，
`// numeric-guard: allow` 白名单）；诊断码唯一来源
`src/notation/model/diagnostics.ts`（`muse.render.*`，只有 info/warning，
不回写 Domain）；`Anchor` 判别联合 document/voice/event/relation +
`anchorKey()`，SVG 节点带 `data-anchor-key` 供 UI 高亮。时值
`decomposeDuration(Rational) → {base=2^-k, dots≤2, beams, dashes} |
unrepresentable`，k ∈ [0,10]，判据是精确 `d = base × {1, 3/2, 7/4}`；唯一例外是
`2/1`（breve，仅 dots=0，`BREVE_EXPONENT`，corpus#10 有证据）→ 7 条延音线，
`3/1`/`7/2`/`4/1` 仍 unrepresentable（T5.2-E）。

**Jianpu 渲染裁决**（产品决定，不是格式事实；spec 未规定谱面外观）：C 固定映射
1（CONFIRMED BY DOCUMENTATION），显示 `K: <值>` 不生成 `1=X`；小节线只认
CONFIRMED 四种 `|` `|]` `|:` `:|`，`||`/`::` 等 DOC-ONLY 形态画普通单线 +
`muse.render.barline.unrecognized`；Z/@ 休止与未知事件保守占位 + 诊断（C1：
UnknownEvent 恰一个可见节点；C2：fallback 节点至少一条诊断）；tuplet 只画
括号不缩放；按容器宽度换行（ResizeObserver），SVG 1:1 绘制，
`cssPixelsPerUnitAtZoom1` 是 renderer 产品常量，**不写 1u≈1px 契约**；
歌词按列左对齐（居中留作视觉 polish）。

**T5.2 real-world hardening（人工 smoke corpus#10 后的四个 fix + E）**：

- A `5ae5a7b` 歌词：两趟布局（横向 system 打包 → 歌词三级归属
  target / 行内最后对齐 / `bodyRange` / 兜底 → 每 system rows →
  `restackSystems`），`*` skip 不可见不推进 tailX，y 由所属 system 推导；
  该谱歌词节点 567 → 192，可见 skip 0。
- B `3539e5f` 弧线：`jianpu/jianpuArcs.ts`，弧高
  `clamp(arcHeight + |span| × arcHeightFactor, arcHeightMin, arcHeightMax)`，
  跨 system 的 tie/slur 切成 start/middle/end 段，每段 y 取所属 system 几何、
  弧高取本段跨度，各段共用同一 `anchor`、诊断只发一次；缺 system 几何直接抛错
  不兜底。该谱 104 relation → 107 段，3 条跨行。
- C `add5af9` 歌词间距：`lyricFirstOffset` 18 → 30（推导：两个低八度点
  14.5u + 字号 12u + 余量）；`jianpu.clearance.test.ts` 守「歌词字顶严格低于
  同行所有减时线/附点/八度点」。
- D `b85f8a6` 弧线端点：节点新增 `glyphWidth`（主字形 visual bbox span，非槽位宽），
  tie/slur 端点改用字形中心，连到全音符/breve 的弧不再落在延音线中间；
  tuplet 括号与跨行续行端仍用槽位边界。
- E `f77d3d2` breve：`duration.ts` 单点放行 `2/1`（dots=0）→ 7 条延音线；
  新 `jianpu/jianpuSlotWidths.ts` 让简谱槽宽 ≥ `requiredDashExtent + dashGap`
  （7 条 = 120u + 6u），在 `layoutSystems` 前重累计 slot.x/width/measure.width；
  共享 `spacing.ts` 与 `maxSlotWidth = 96` 未动，`3/2`/`7/4` 槽宽不变。corpus#10：
  `unrepresentable` 3 → 0，仅 3 个 breve 槽变宽，之前节点无漂移。

**T6 TAB 六线谱（T6.1–T6.5 全部完成，✅ 2026-09-17 封板：3d7c018 推送后 GitHub Actions run 35192708064 macOS/Ubuntu/Windows 三平台 typecheck / test / fixture-report 全绿）**：

- T6.1 `f9dc692` 地基：`src/notation/tab/{tabGlyphs,tabEventNodes,tabSlotWidths,layoutTab}.ts`
  + `TAB_METRICS`（`stringCount: 6` 是唯一格式事实，其余产品决定）。`RenderVoice →
  layoutTab → TabLayout`，与 jianpu **平行独立**（不共享节点类型、互不 import）。
  第 1 弦最上；多位品位一个 text；品位白底遮弦线；小节线只认 CONFIRMED 四形态；
  pitch 事件 / grace 的 pitch 成员落入 TAB → outOfScope 可见占位 + warning（不猜弦品）；
  UnknownEvent 恰一可见节点；同弦重复成员全部照画 + fallback + warning
  （`tab.group-duplicate-string`）。实测：TAB 模式下大写字母是 UnknownEvent、
  混排 grace 不可达、`V[...]` 组级前缀不回填。
- metrics 拆分 `beafacd`：`layout/metrics.ts` → `layout/metrics/` 目录，九个导出逐字
  相等，numeric-guard 排除改目录前缀，architecture 守卫按文件枚举多出 24 条通过用例。
- T6.2 `bb0ee51` 时值装饰：`tabDurationGlyphs.ts`，由 `decomposeDuration` 推导，画在
  第 6 弦下方（base ≤ 1/4 符干 + 减时线；1/2 短符干；≥ 1 延音短横线；附点），组时值用
  Domain 已算好的末音值不重算；unrepresentable 不画 + fallback（诊断由 buildRenderScore
  发，不重发）；`requiredDurationExtent`（含附点 + 留白）并入 TAB-local 槽宽；
  `layoutTab` 两趟布局，按 `requiredSystemDepth` 用 `restackSystems` 逐行补高
  （`systemHeight` 92 覆盖到十六分音符）。
- T6.3 `6f8db32` 关系与 stroke：`tabRelations.ts`（`-S-/-H-/-P-` **同弦**关系线，
  跨弦由 parse 判 `jcx.parse.tab-relation.cross-string` 不建关系、渲染层不重报；端点
  按 `TabFretGlyph.memberIndex` 身份查找，不重放排序；`relationEndGap` 留白且 x1 ≤ x2；
  跨行 start/end 段同 anchor、label 只在 start）；`tabStrokes.ts`（`TabNote.stroke`
  原字符画第 1 弦上方不二次解释；`H` 前缀按「延长」附 info `tab.stroke-hold-inferred`
  （spec §26.4 INFERRED）；表外字符仍画 + warning `tab.stroke-unrecognized`；多成员拼接
  并入槽宽）。**能力边界**：M2 的 TAB 渲染支持单音级的扫弦/拨弦方向记号
  （`TabNote.stroke`，parse 层已填充），不支持组级的方向记号（`TabGroupEvent.stroke`，
  parse 层从不填充，M1.8 已知限制②）——每 TAB 声部一条 info
  `tab.group-stroke-not-modeled`，措辞不得写成「扫弦方向不可用」。
- T6.4 `bce5e7a` SVG 与 renderer：`tab/toSvg.ts`（与 jianpu 同约定：每节点一个 `<g>`
  带 `data-anchor-key`、fallback 角标、unknown 虚线框）；`renderer/components/notation/
  voiceRender.ts` 分派 tab；store `zoom`（clamp 到 `SCORE_VIEW_METRICS.zoomMin/Max`，
  非有限值拒绝）+ Toolbar 控件；**zoom 只作用渲染层像素换算**：画布宽 =
  `layout.width × cssPixelsPerUnitAtZoom1 × zoom`，`availableWidth = 容器像素 ÷
  (cssPixelsPerUnitAtZoom1 × zoom)`，layout 数值不变（D6），换行随之调整（D7）。
- T6.5 `8727c51` hardening（人工复验真实语料后）：① jianpu 跨行 tie/slur 续行段最小
  可见跨度 `arcContinuationMinSpan`（末段曾退化成 4u 尖角）；② TAB 关系续行段同规则
  `relationContinuationMinSpan`；③ **和弦符号不再占时间槽**：`SlotWidthKind` 新增
  `'overlay'`（width 0，x 贴后续第一个有宽度列或段末；等距降级下仍 0；decoration
  等策略未动）——真实语料 277 个和弦符号 12u → 0，TAB 每行多放一小节；④ 显示时去掉
  和弦符号外层一对 JCX 引号（`chordSymbolDisplayText`，Domain/serializer 不动）。
  全语料只读 smoke：无和弦符号的声部逐节点相同、同行弧线不变、诊断集合不变。
- 测试：tab.layout 27 / tab.duration 23 / tab.relations 25+3 / tab.toSvg 12 /
  scoreView.voiceRender 7 / spacing.overlay 12 / chordSymbolDisplay 9；全量 4140。

**T7 Staff + VexFlow（T7.0–T7.5 全部完成，✅ 2026-09-22 封板：3f00d35 推送后 GitHub Actions run 35696163723 macOS/Ubuntu/Windows 三平台 typecheck / test / fixture-report 全绿）**：

- T7.0 `f97b1cd` 地基：引入 `vexflow@5.0.0`（精确版本），全仓 vexflow 守卫
  （`tests/unit/notation/architecture.test.ts`）扫 `src/**`，唯一允许目录
  `src/renderer/integrations/vexflow/**`；守卫在该目录尚不存在时也必须通过
  （先立守卫、后写实现）。
- T7.1 `aa860f2` renderer-neutral 语义：`notation/staff/{staffPitch,staffDurations}.ts`
  等，`StaffPitch {letter, octave}` 用 scientific pitch notation 绝对八度号（中央
  C = octave 4），**大写字母 = 4、小写字母 = 5**（INFERRED / product decision，spec
  只钉死大小写的相对关系，没钉死绝对八度号）；语义时值 `'quarter'` 等由
  `decomposeDuration` 换算，`k ∈ [8,10]`（1/256 及更短）落 `beyondGlyphRange`（产品
  决定，范围收紧到 128th）；全程零 VexFlow 编码。
- T7.2 `c9ff3f7` `StaffLayout` 排布：`notation/staff/layoutStaff.ts`，纯数据、不碰
  vexflow；`STAFF_METRICS`（`src/notation/layout/metrics/staff.ts`，除 `lineCount: 5`
  外每项都是产品决定）；clef 只读 `voice.clef ∈ {treble,bass,alto,tenor}`（INFERRED
  扩展，不是已确认 JCX 能力），缺席 → treble + `staff.clef-absent`（info），其它值 →
  treble + `staff.clef-unrecognized`（warning）；调号只在 canonical spelling 与 raw
  一致时画（新 `layout/keySpelling.ts`），`keySignatureAccidentalReserve` 固定按 7
  个升降号保守预留；`M:` raw 不画拍号、不做 tick 校验（SOFT voice）；行首（clef/key/
  time）预留并入行首 stave 宽度、参与换行判定，预留空间归行首 stave 自己（不整体右移，
  避免死区）；范围外事件（越界 pitch 等）可见占位 + `staff.event-out-of-scope`
  （warning）；同修复 `K:Eb` 被 scoreHeader 误判为 mode 的 bug。
- T7.3 `8cbe6c0` 关系：tie 与 tuplet bracket 的 renderer-neutral 类型
  （`staffRelationTypes.ts`）与构造（`staffRelations.ts`）；不用 VexFlow `Tuplet`，
  自有 bracket 只画括号 + 数字（暂缓自动缩放裁决）；slur/lyrics 不画，voice 级发
  `staff.slur-not-modeled` / `staff.lyrics-not-modeled`（info）；grace 占位、逐 event
  发 `staff.grace-not-modeled`（info）；和弦成员里的休止占位 + `staff.chord-member-
  rest-not-modeled`（info）。9 条新诊断码（见下）在本轮与 T7.2 一起补齐。
- T7.4 `49ac5f1` VexFlow 5 真实渲染：`renderer/integrations/vexflow/renderStaff.ts`
  为**全仓唯一允许 import vexflow 的目录**（不是单文件），入口固定 `vexflow/bravura`
  （内嵌 Bravura/Academico 字体，仓库不放字体文件，调用方需先
  `await document.fonts.ready`）；横向真源：`notation/**` 只管 measure/system 切分与
  stave 目标宽，stave 内音符 x 全部交给 `Formatter().joinVoices([voice])
  .formatToStave(...)`，任何 pre-layout 的 `slot.x` 不参与最终定位；placeholder 用
  `TextNote`，chordSymbol 挂 `Annotation` 到下一 tickable、段末 zero-tick `TextNote`
  （保持 T6.5 overlay 契约）；barline 节点不生成 tickable，begin/end 分表映射；逐
  tickable 绘制而非 `voice.draw()`（`TextNote.draw()` 不 `openGroup`，需要手动包
  `<g>` 才能回写 `data-anchor-key`）；draw 后经 `getSVGElement()`/`openGroup` 回写
  anchor 属性；React 外层 wrapper + VexFlow 内层 host，`renderGeneration` 触发高亮
  重扫，StrictMode 幂等；每 stave try/catch 退化。
- T7.5 `93cc62a` 修复（Electron 人工 smoke 后）：① staff SVG 不随 zoom 缩放——根因
  VexFlow `SVGContext.resize()` 写 inline `width`/`height` 覆盖样式表，修法 resize
  后写 `viewBox`、清 inline 尺寸、zoom 宽度放外层 section；② 同小节 tie 塌缩——端点
  解析正确，实测符头间距仅 4.7px，`STAFF_METRICS.minNoteSlotWidth` 16 → 40（最宽
  Bravura 符头 24 + 最小可辨弧跨 16），修复后 tie 跨度 36.7px。
- 诊断码新增 9 条（`src/notation/model/diagnostics.ts`）：`staff.clef-absent`(info)、
  `staff.clef-unrecognized`(warning)、`staff.event-out-of-scope`(warning)、
  `staff.octave-mixed`(warning)、`staff.duration-beyond-glyph-range`(warning)、
  `staff.grace-not-modeled`(info，逐 event)、`staff.slur-not-modeled`(info)、
  `staff.lyrics-not-modeled`(info)、`staff.chord-member-rest-not-modeled`(info)。
- T7.5 smoke（人工，记录见 `docs/VALIDATION.md`）：Electron 桌面窗口，顺序
  corpus#05（含唯一 staff 声部的真实语料）→ 6 个 `tests/fixtures/jcx/*` 中
  `style=staff` 的 fixture → 一份合成 stress 样例（`K:Eb`、`M:3/4`、treble/bass/
  未知 clef 三声部、五种升降号、和弦、同小节与跨小节 tie、三连音、`Z` 休止、反复线、
  未知事件占位）。复验：50% 六小节一行缩进页宽，100%/150% 等比缩放、换行随 zoom
  变化，tie/升降号/三连音/bass 加线/反复线/占位角标/`clef` 三态诊断均正确。
- 数字：全量 vitest 73 文件 / 4448 用例；corpus smoke 11/11；vite renderer 打包
  1.39 MB（`vexflow/bravura` 比全字体入口省约 400 kB）；
  `grep -c artifactory package-lock.json` = 0；CI 三平台绿（run `35688854397`
  覆盖 T7.0–T7.4，run `35690835529` 覆盖 T7.5 修复）。

**T8 render matrix（✅ 已完成：`72f14eb` 只加测试，不改 `src/**`）**：为 C1/C2/C3
三条契约在 Chord / Jianpu / TAB / Staff 四种记谱上补齐用例，新增
`tests/unit/notation/render.matrix.test.ts`（317 行）+
`tests/unit/notation/renderMatrix.helpers.ts`（237 行，机械操作与契约/覆盖表的
**唯一权威出处**，T9 文档同步取这里而不是测试文件本身）。三条契约：C1 每个
`RenderItem` 在该声部布局里恰好一个可见节点；C2 每个 `fallback: true` 节点至少
一条诊断指向它；C3 每条渲染诊断的 `anchor` 可经 `DomainIndex` 解析且
`anchorKey()` 稳定。

- 用例构成（1434 条矩阵用例）：102 个 fixture × 两档 `availableWidth`
  （wide 100000 不换行 / narrow 16 逼出多行谱）× C1/C2/C3，另加 fixture × D12
  （style 缺席/未知）、fixture × chord 的 C1′ 口径、25 个合成边界用例 ×
  四种记谱 × 两档宽度 × 三条契约，加上 dangling 端点定点用例 9 条、反空转
  哨兵 3 条（每种记谱 fallback 节点数 > 0：jianpu 30 / tab 148 / staff 42；
  诊断种类数 > 10：staff 12 / tab 6 / jianpu 7；窄宽度下跨行 tie 确实产生
  > 1 个 system），以及跨行拆段 1 条、确定性（同输入两次布局结果相同）4 条、
  诊断码来源 1 条。
- chord 的 C1′ 口径：`Score.chordShapes` 是文档级对象，`ChordLayout.anchor`
  恒为 `{ kind: 'document' }`，与声部事件之间没有任何映射（D11：按名关联仅
  `INFERRED`，默认关闭）；矩阵断言改为「每个 `GuitarChord` 恰好一个
  `ChordLayout`、每个 `ChordLayout` 恰好 6 条弦标记、对事件的可见节点数恒为 0
  （不是漏画）、`ChordLayout` 没有 `fallback` 字段因此 C2 恒为空集」。
- 跳过项（均为显式改写，非静默跳过）：style 缺席/未知声部不跑通用 C1（D12 下
  无 layout），改为 D12 专用用例区分 style-absent / style-unknown 两态；
  dangling 端点用例（靠人为剪掉 `index.eventById` 里一项制造）不跑通用 C3
  （用通用 C3 断言等于断言「我造的故障没生效」），改为定点断言 relation 分支
  的 C3；跨记谱事件（tab 事件落入 jianpu/staff、pitch 事件落入 tab）靠
  `layoutVoiceAs` 强制分派造出，不依赖真实语料里恰好存在这类混排。
- 结果：零契约违规；变异检验通过——临时在 `buildRenderScore` 漏派一类事件，
  C1 断言红 204 条（证明矩阵不是摆设）。
- 数字：全量 vitest 74 文件 / 5882 用例；corpus smoke 11/11；GB18030 encoding
  composition 10/10；T8 只读审查（`/check`）无 P1/P2；测试运行耗时 494ms。

**T9 文档封板（✅ 本节，只改文档：`HANDOFF.md` / `CHANGELOG.md` /
`docs/VALIDATION.md` / `README.md`）**：把上面 T8 的契约与矩阵事实同步进这
四份文档；HANDOFF 顶部状态行与 §30 表 M2 行改为「T0–T9 完成、待 seal」（不
标 ✅，seal 由三平台 CI 全绿后单独 commit 补上）；§69「下一任务」改为指向
seal 流程与 M3 前的 UI 设计；把散落在 §30.1 第 5 条（T7 遗留）、T6 段（TAB
视觉细节）、T7 段第 6 条（Staff 遗留）里的债务合并为本节末尾的「M2 遗留债务
总表」，作为后续 Agent 恢复工作的单一入口。

**已知观察 / 待裁决（非债务，决策与说明记录，恢复时先看）**：

1. ~~duration capability（breve）~~ 已由 T5.2-E `f77d3d2` 解决（见上）。
2. 16 分音符最小槽宽 12u = 减时线长 12u，相邻减时线相连是正确写法，但紧跟小节线
   时显得拥挤（`12|`）；T4 间距设计，未动。
3. ~~`[V:1]` 段内 inline `L:` 同时进入两个声部的 `unitLengthChanges`：非 bug~~
   **已按 U06 结案修正**（2026-09-22，U06 修复任务）：只读探针证实这是真实
   泄漏（5 个语料 corpus#02/#03/#04/#10/#11 的简谱声部每小节时值曾 = 拍号 ×
   2.000），已改为「body `L:` 只作用于它所在的声部，不泄漏到其它声部」，
   归属产出于 `parse/body/segments.ts`（现拆到 `unitLengthBinding.ts`），装配
   在 `parse/index.ts`；`jcx.parse.unit-length.body-scope` 诊断改由那里发放。
   详见 `docs/JCX_SPEC.md` §8.5 / Appendix A U06。

**T8.1 `a3fa0fd`（M2 seal 之后的测试补丁，只改 tests）**：按用户六条补充裁决收紧矩阵——chord 退出 voice matrix，改为独立 document chord matrix（C1/C2 标 N/A，无 fake voice adapter）；D12 style 缺席/未知按声部级 fallback summary 测（两码各恰一条 + voice anchor 可解析 + `summarizeEvents` 确定性）；C3 加 ownership（event 的 voiceId 一致；relation 必须在该 Voice 的 ties/slurs/tuplets/tabRelations/brokenRhythms 之一）与 `anchorKey` 稳定/单射断言；C2 只并 RenderScore + layout 诊断，C3 另并 `layoutScoreHeader` 诊断；C1 只数 `layout.nodes` 的 event anchor（TAB stroke overlay 不重复计数有正面用例）；无硬编码 fixture 数。矩阵 1434→1194 用例（去掉 chord 空转），全量 74 文件 / 5642 用例；只读审查通过；仓库转 public 后 GitHub Actions run 35702615344（8e60856）macOS/Ubuntu/Windows 三平台全绿。

**M2 遗留债务总表（T9 整合，恢复 M3 前或做视觉 polish 时先查这里）**：下表合并了
T5.2/T6/T7 各阶段散落记录的债务（原 §30.1 第 5 条「T9 需记入文档的债务」、T6 TAB
visual debt、T7 第 6 条），按 视觉 / 架构 / 测试 分类，每行注明来源任务，T9 前均
不处理：

| 分类 | 内容 | 来源 |
|---|---|---|
| 视觉 | TAB `x` 品位字形比数字矮，按 `fretBaselineRatio` 定位后略高于弦线（可给 `x` 单独基线比例） | T6 |
| 视觉 | ~~TAB 相邻减时线不做 beam grouping~~ **已由 M2.5 T3.5 解决（`d2486aa`）**：TAB / 简谱按拍连成 beam 组（`M:` raw / 缺席时仍逐音画法） | T6 |
| 视觉 | TAB 休止画 `z`/`Z`/`@` 原字符，不用休止符号 | T6 |
| 视觉 | 简谱附点画在数字右侧、延音线之前（`X . _ _ _`），简谱习惯长音附点在延音线之后；未核实，用户 2026-09-17 已裁决记为 debt | T5.2 |
| 视觉 | 头部字号 CSS 与 `layout/metrics` 双来源，未统一 | T5 |
| 视觉 | **Staff header demand calibration**：行首预留按每个升降号 8 估算（`STAFF_METRICS.headerReserve`），VexFlow 5 实测约 11 / 个，≥ 2 个升降号的调号（D、B♭ 起）行首预留不足（C♯ 大调缺 59.4），tier 1 下行首小节内容被挤窄；另 Staff demand 不含 VexFlow stave 内部缩进（非行首 ≥ 17）——这是 Staff tier 2 的前置之一 | M2.5 T5.S |
| 视觉 | ~~歌词按列左对齐，居中留作视觉 polish~~ **已由 M2.5 T9c.P（`1e7fb1c`）解决**：有目标歌词以目标数字为中心、`middle` 绘制；超长歌词与相邻歌词碰撞仍是 polish（见 M2.5 债务分类 B） | T5.2 |
| 视觉 | ~~`STAFF_METRICS.lineGap` 8u 与 VexFlow 实际谱线距 10px 不一致（仅影响自绘 tuplet bracket / 热区偏移，不影响 VexFlow 自己画的谱线）~~ **已由 M2.5 T9b.S（`17efec3`）解决**：`lineGap` 校准为 10 并成为唯一线距真源，renderer 显式传给 VexFlow | T7 |
| 视觉 | `keySignatureAccidentalReserve` 固定按 7 个升降号预留，偏保守（多数调号用不到这么宽） | T7 |
| 视觉 | Staff 不做 beam（暂缓单独裁决） | T7 |
| 视觉 | Staff slur/lyrics 不画，仅 voice 级 info 占位 | T7 |
| 视觉 | Staff 行内不做两端对齐、密度校准（40u）待后续 engraving 轮次（**M2.5 部分覆盖**：systemized 路径的小节框已随 T4 两端对齐（Staff tier 1）；小节内音符密度与跨声部音符对齐仍未做，见 M2.5 债务 A.1） | T7 |
| 视觉 | Staff 极窄容器（`availableWidth` < 行首预留）时单小节超宽未测 | T7 |
| 视觉 | Staff `'256'` 时值码字形未核实 | T7 |
| 架构 | `ScoreHeaderTextLine.fontSize/width` 字段无消费方 | T5 |
| 架构 | a11y（无障碍）未做 | T5 |
| 架构 | `src/renderer/dist` 构建产物入库，待清理 | T5 |
| 架构 | `syllableKind` 类型可收窄 | T5 |
| 架构 | 350 行文件上限无自动守卫（人工约定） | T5 |
| 架构 | `src/notation/tab/tabEventNodes.ts` 339 行、`staffEventNodes.ts` 309 行，逼近 350 行上限，再加逻辑须先拆文件 | T6 / T7 |
| 架构 | ~~组级方向记号（`TabGroupEvent.stroke` 的 `V`/`U` 前缀）parse 层从不回填~~ **已回填（2026-09-22，M2.5 formats preflight）**；渲染层 `tabStrokes.ts` 早已写好消费该字段的画法，回填后随之生效（见 §30.1 M2.5 段落）；`tabGroupStrokeNotModeled` 诊断的措辞仍说「不支持」，未跟着更新（本任务不改 src/notation/**） | T6 |
| 测试 | 语料时值 `5/8` 2 处 `unrepresentable`，无专项回归 | T5 |
| 测试 | `spacing.ts` 里 `chordSymbol` 的两处判定点（`itemSlotWidth` 的 overlay 判定先行截断，`timedDurationOf` 穷尽性 `switch` 里再列一遍 `timed: false`）靠代码注释纪律保持一致，缺自动化的防分叉单测（两处改动不同步时不会有测试报警） | T6 |
| 测试 | VexFlow adapter（`renderer/integrations/vexflow/**`）无自动化 DOM 测试，人工 smoke 覆盖；不引入 jsdom 的理由是 5642 个用例（T8.1 后）全基于 Node 纯函数，不是「VexFlow 明示不兼容 jsdom」 | T7 |

**Jianpu Engraving Polish Phase A（2026-09-22，`80edda1`，独立于 M2.5 的字形/间距任务，用户 Electron 100% 实机复验通过）**：`jianpuGlyphs.ts` 机械拆出 `jianpuGlyphBuilders.ts`；附点/延音线/八度点/小节线/反复记号几何与 `JIANPU_METRICS` 重标定；`jianpuDashDotPlan` 按简谱惯例换算附点与延音线（`jianpuSlotWidths` 同源消费，只加宽契约保持）；文档页眉 `1=<调>` + 叠排拍号（`layoutScoreHeader.jianpuTonicLabel/jianpuMeterFraction`，仅含简谱声部时）；`buildHeaderLabels` 恒空（声部行首不再画 `K:/M:`，P1-2 改写为「声部行首不显示调号拍号，由页眉承担」）。**Phase B（减时线粗细/垂直间距/组内列宽字形层）未做**，与 beam 分组一并归 M2.5 T3.5。P2 debt：`labelFontSize`/`headerLabelGap` 成死常量、`labels` 渲染路径保留；`jianpuSections.ts` 336 行接近上限。**当前状态：Phase A 提交后主动暂停；不进 Phase B，不启动 M2.5 T0，需用户明确指令。**（2026-10-04 更新：用户指令启动 M2.5 T0；**Phase B 不单独实施**，横向 spacing / group width 留给 T3.5 / T4 一并解决。）

**M2.5 派发要点（方案已冻结：`docs/M2.5_SYSTEM_LAYOUT_PLAN.md` v1.0，2026-09-22；冻结后改动需用户裁决，T0 启动需用户明确指令）**：
- **T0 ✅（2026-10-04，`6e5a532`，CI run 37137587990 macOS/Ubuntu/Windows 全绿；命名修订 `3f5b48c`；见下方「M2.5 T0 实际状态」）**。
- **T1 ✅（2026-10-04，`2b9882c`，CI run 37140019863 三平台全绿；见下方「M2.5 T1 实际状态」）**。
- **T2 ✅（2026-10-04，`218d143`，CI run 37177350122 三平台全绿；见下方「M2.5 T2 实际状态」）**。
- **T2.1 ✅（2026-10-04，`9037351`，CI run 37181088740 三平台全绿；见下方「M2.5 T2.1 实际状态」）**。
- **T3 ✅（2026-10-04，`7ee1e27`，CI run 37189546271 三平台全绿；见下方「M2.5 T3 实际状态」）**。
- **T3.5 ✅（2026-10-04，`d2486aa`，CI run 37212689335 三平台全绿；见下方「M2.5 T3.5 实际状态」）**。
- **T4 ✅（2026-10-05，`9661810`，CI run 37271250936 三平台全绿；见下方「M2.5 T4 实际状态」）**。
- **T5 ✅（2026-10-05，`ed4ea88`，CI run 37284116914 三平台全绿；见下方「M2.5 T5 实际状态」）**。
- **T5.S ✅（2026-10-05，spike，结论 `feasible-with-cost` / no adapter merged；见下方「M2.5 T5.S 结论」与 `docs/M2.5_T5S_VEXFLOW_SHARED_TIMING_SPIKE.md`）**。
- **T6 ✅（2026-10-05，`c74094e`，CI run 37296973259 三平台全绿；见下方「M2.5 T6 实际状态」）**。
- **T8 ✅（2026-10-05，`b513261`，CI run 37305952319 三平台全绿；见下方「M2.5 T8 实际状态」）**。
- **T9a ✅（2026-10-05，`49b0e11`，CI run 37312875513 三平台全绿；见下方「M2.5 T9a 实际状态」）**。
- **T9b ✅（2026-10-05，`9eb5722`，CI run 37325626662 三平台全绿；见下方「M2.5 T9b 实际状态」）**。
- **T9b.S ✅（2026-10-06，`17efec3`，CI run 37339645866 三平台全绿；T9b 与 T9c 之间插入的 pre-seal 阶段；见下方「M2.5 T9b.S 实际状态」）**。
- **T9c A0 ✅（2026-10-06，`2c2634c`，CI run 37346900838 三平台全绿；seal coverage 测试加固：brokenRhythm 正面用例 + `architecture.t9c.test.ts`）**。
- **T9c.P ✅（2026-10-06，code `1e7fb1c` / docs `42fb4df`，CI 三平台全绿；T9c Stage A final smoke 中断后插入的补丁；见下方「M2.5 T9c.P 实际状态」）**。
- **T9c Stage A ✅ COMPLETE（2026-10-06，validation base `42fb4df`，docs `9a1fd5d`，CI run 37452773013 三平台全绿；见下方「M2.5 T9c Stage A 实际状态」）**。
- **Stage B M2.5 final seal ✅（2026-10-06，`30395fe`，CI run 37457437828 三平台全绿）——M2.5 ✅ SEALED**。
- 前置条件（M2.5 之前、独立 formats 小任务）：~~`strokePrefix → TabGroupEvent.stroke` 回填~~ **已完成（2026-09-22，M2.5 formats preflight）**：`scan.ts` 顶层循环把紧邻 `tabGroup` 的 `strokePrefix` 绑进 `TabGroupEvent.stroke`，不改 Domain 类型/serializer 代码，dangling-stroke 诊断未对绑定成功的 group stroke 误报（真悬空的仍照常发 info）。U06（body `L:` 按声部作用域）已于 `8a74e8e` 结案。
- 架构：`src/notation/system/**`（contracts 叶子层 → groupVoices / measureIdentity / timeline / composeSystem / justify / chordOverlay / pageModel）；System = overlay layers（chord diagrams，`layoutChord` 保持 document 级）+ ordered voice layers（jianpu/tab/staff 接受外部 system/measure 几何）+ attached layers（lyrics）；voice layout 不得反向 import composer。
- 关键裁决：`MeasureTimeline` 只含 timed onset（绝对 Rational 累计 offset）+ `chordSymbol` zero-time overlay，barline 固定 `endX`，decoration/grace/unknown 走 voice-local slot；跨 voice measure identity = ordinal candidate + 结构兼容性校验（时值总量逐 measure 绝对相等，不预设相等，不等进 tier 3；缺 measure 留空保留公共宽度；冲突 fallback + 诊断，不重写事件）；公共 measure width = 各 voice demand 取 max → packing → water-filling justify（`justified: full|partial|none`，末行不拉）；D11 精确名匹配（0 只画名 / 1 名+图 / >1 只画名 + ambiguity 诊断）；`ComposedSystemLayout {target:'screen'|'page'}`，PageModel 只收 page 产物，单 system 不跨页；Staff 验收 = tier 1（共享 measure 边界/宽度），T5.S 为非阻塞 spike。
- 刻印（T3.5，先于 T4 demand solver）：TAB/简谱 beam 按拍分组（x/4 四分一拍、6/8 等附点四分一拍、5/8·7/8 与 `M:` raw 不分组；用 voice 自身 offset，不依赖 shared timeline）；**P1-3 窄化为新裁决**：Meter 不得直接决定 spacing，可用于 engraving grouping，glyph demand 反向约束最小宽度；扫弦 `V/U` → ↓/↑；纵向次序 和弦名 → 和弦图 → 箭头 → 第 1 弦。
- 任务链：T0 contracts + negative guards → T1 group → T2 measure identity → T3 timeline → T3.5 beam/demand → T4 packing/justify（+ positive guard）→ T5 voice external geometry（只做三个 layout 的 adapter）→ T5.S staff spike → T6 chord overlay → T8 system matrix + **纵向 system 组装**（composer 调用三个 external layout、层 top / height、歌词 / TAB 深时值补高、和弦带、`ScoreSystemLayout` / `ComposedSystemLayout`，T5 用户裁决 N-a）→ T9a PageModel → T9b renderer system 化 → T9b.S Staff 纵向需求（pre-seal 插入）→ T9c smoke/docs/seal（实际执行为：A0 测试加固 → Stage A 第一次 final smoke 中断 → T9c.P 补丁 → Stage A ✅（final validation `42fb4df` + 六文档同步 docs `9a1fd5d` + CI run 37452773013 三平台全绿）→ Stage B 独立 seal commit ✅（`30395fe`，CI run 37457437828 三平台全绿，M2.5 SEALED））。每步 ≤350 行、无 class/as/any、诊断码只追加、只用现有四种 Anchor。

**M2.5 T0 实际状态（2026-10-04，`6e5a532` CI run 37137587990 + 命名修订 `3f5b48c` CI run 37137776164，均三平台全绿）**：
- 范围：只做 contracts / system metrics / 诊断码 / negative guards；renderer、三个 voice layout、Domain / parse / serializer 零改动。
- **命名裁决（用户 2026-10-04，冻结方案的 post-freeze amendment）**：方案 §B.3 的 `SystemLayout`（跨声部成品谱 system）改名 **`ScoreSystemLayout`**，避免与 `layout/systems.ts` 的 `SystemLayout`（单声部换行结果，不动）同名不同义；`ComposedSystemLayout` / `PageComposedSystemLayout` 名称不变，`systems: readonly ScoreSystemLayout[]`。`docs/M2.5_SYSTEM_LAYOUT_PLAN.md` 顶部已加修订记录并全文替换；测试用 `@ts-expect-error` 钉住 contracts 不再导出 `SystemLayout`。
- `src/notation/system/contracts.ts`（199 行，预算 200，再加类型须拆文件）：纯类型叶子层。**T0 裁决 A**：白名单为精确的 type-only `../../domain`、`../layout/primitives`、`../model/types`（不放开 `model/**`）；`ChordDiagramOverlay.anchor: EventAnchor = Extract<Anchor,{kind:'event'}>`。`MeasureParticipation` 为真正的判别联合（`absent` 无 `localMeasureIndex`）；单页命名 `PageLayout`；补 `LayoutTarget` / `PackingPolicy` / `PageSpec` / `PageComposedSystemLayout = ComposedSystemLayout & {target:'page'}`。`JustifyState.partial` 以 §Q4.5 water-filling 为准（全部 measure 触顶后仍有剩余宽），§B.3 / §Q7.2「有 measure 触顶」的措辞与之矛盾，**T4 断言按 §Q4.5 写**。
- `src/notation/layout/metrics/system.ts`（`SYSTEM_METRICS`，用户整表裁决）：`systemGap` 24 / `layerGap` 8 / `chordBandGap` 6 / `maxJustifyRatio` 1.5 / `minJustifySlack` 2；`page` 794×1123、四边距 56、首页页眉 160、续页页眉 24、页脚 24。A4@96dpi 只是数值标定来源，**不建立 abstract unit 与 CSS px 的契约**；T9b 真实页面出来后再视觉标定。
- `model/diagnostics.ts` 追加 9 条（`system.group-span-overflow` / `system.connector-not-modeled` / `system.measure-count-mismatch` / `system.measure-structure-conflict` / `system.measure-timing-degraded` / `chord.name-ambiguous` / `chord.symbol-conflict` / `chord.diagram-collision` / `system.page-overflow`），**只定义不发放**，码表共 48 条；按冻结方案在 T1/T2/T6/T9a 发放。
- `architecture.test.ts` 追加 §Q7.4 negative guards 1/2/3/5（均先去注释再扫描，按规范化绝对路径判定，均带反例探针）：contracts 叶子 + type-only（值 import、`import { type X }`、re-export、bare/动态 import 均拦）；`jianpu|tab|staff|chord/**` import `system/` 只许 `system/contracts`；`SIBLINGS` 恒为四个记谱目录；`system/pageModel.ts` 零 screen 概念且不 import voice layout / composeSystem。positive guard 4 留 T4。`tests/unit/notation/system.contracts.test.ts`：码表、`@ts-expect-error` 类型断言（event anchor / participation / page-only 入参）、metrics 整表与页面可用高度 > 0。全仓 75 文件 / 5846 用例。
- 待办 / 债务：① **T9a 落地 `pageModel.ts` 时把守卫 5 的 `existsSync` 分支改成断言文件存在**（防改名后空跑）；② ~~`SystemLayout` 同名不同义~~ **已裁决改名 `ScoreSystemLayout`（`3f5b48c`）**；③ 守卫 2 只覆盖四个记谱目录，`layout/**` / `model/**` 反向 import `system/**` 无守卫（方案未要求，T4 再议）；④ ~~`docs/UI_DESIGN_BRIEF.md` 附录 A「39 条」计数过期~~ **已同步为 48 条并补齐 9 条用户话术**（Brief v1.3.2；第 29 条 `tab.group-stroke-not-modeled` 改注为遗留码）。

**M2.5 T1 实际状态（2026-10-04，`2b9882c`，CI run 37140019863 三平台全绿）**：
- 范围：只做 `Score.voices → SystemGroup[]` 的视觉分组；measure identity、timing、renderer、三个 voice layout、Domain / parse / serializer 零改动。`groupVoices` 尚无消费方（T4 composer 接入），渲染结果无变化。
- `src/notation/system/groupVoices.ts`（125 行）：`groupVoices(voices: readonly Voice[]): VoiceGrouping { groups, diagnostics }`，纯函数、确定性、不改入参。**分组规则（用户 2026-10-04 裁决 ①–④ + 补充裁决）**：安全整数 `bracket=N`（N ≥ 2）从当前声部起成 N 层 `bracket`/`declared` group，越界截断 + `group-span-overflow`（warning），截断到 1 层退为 singleton；`bracket=1` → singleton 无诊断；`bracket` 非安全整数（防御：parse 保证安全整数，手工 Voice 才有 1.5 / NaN / Infinity / `MAX_SAFE_INTEGER + 1`）或 N ≤ 0 → singleton + `group-declaration-ignored`（info）；`brace` / `staves` → 声明声部 singleton、**不吞并后续声部**、每个声明一条 `connector-not-modeled`（info）；属性优先级固定 bracket > brace > staves，**不做 fallback**；被前一 group 覆盖的声部只发诊断（`bracket` → ignored、`brace` / `staves` → not-modeled），**绝不改变 group**、每个属性只一条原因诊断；group 顺序与层序 = 文档顺序；诊断挂 voice anchor、`sourceRef = origins[0]`（空则省略），drafts 只收集一次。重复 `VoiceId` 视为人工破坏 Domain 的防御性输入：不新增诊断、不去重，按数组位置处理。
- 新增 info 码 `muse.render.system.group-declaration-ignored`（**post-freeze amendment**，方案顶部修订记录与 §Q1.5 / §C 已同步）；渲染码表共 49 条，其中 M2.5 码 10 条；message 只描述本版处理，不断言 JCX 格式非法。
- 测试 `tests/unit/notation/system.groupVoices.test.ts`：19 行分组矩阵 + 诊断契约（C3、level、措辞不含「非法」、`sourceRef`、id 稳定）+ 非安全整数五值 + 重复 VoiceId + fixture 全集划分不变量。**语料口径 = synthetic shape coverage**（1 / 2 / 3 / 9 声部四种已知形态由合成源码复刻），**真实语料本轮未重跑**（本机 `legacy-corpus/jcx/` 缺席）；真实 corpus probe 留到 T8 system matrix / T9 smoke 前。独立 review 的变异测试（覆盖区 bracket 扩张 / 重复报 / 越界报 overflow、措辞含「非法」、`isInteger` 退化、`JSON.stringify` 展示数值、单层仍产 bracket）全部被测试杀死。全仓 76 文件 / 6004 用例。

**M2.5 T2 实际状态（2026-10-04，`218d143`，CI run 37177350122 三平台全绿；以下为 T2 当时快照，T2.1 的变化见下一节）**：
- 范围：只做跨声部 measure identity（ordinal candidate + structural compatibility validation + 前缀对齐 / absent + T2 诊断）；T3 timeline、T4 width / packing、renderer、三个 voice layout、Domain / parse / serializer、contracts 零改动，不新增 `MeasureId`。`alignMeasures` 尚无消费方（T4 composer 接入），渲染结果无变化。
- `src/notation/system/measureIdentity.ts`（219 行）：`alignMeasures(groups, voices: readonly RenderVoice[]): MeasureAlignment { groups, diagnostics }`。阶段类型 `SliceTotal` / `AlignedMember` / `MeasureVerdict` / `AlignedMeasure` / `GroupMeasureAlignment` / `MeasureAlignment` 导出于此、供 T3 / T4 使用（裁决 A：不改 contracts，不伪造 `SystemMeasureGeometry` 的 x / width / demandWidth / timeline）。measure 一律由 `splitMeasures` 切出，按 ordinal 前缀对齐，超出范围 `absent`，**无 LCS / DTW / 搜索 / 插入 / 移动**。
- **判定（裁决 C / D / E）**：每个 ordinal 只在在场声部之间判定（< 2 即 compatible，singleton 恒走这里）。S1 trailing barline raw 去重后 > 1 或 S2 孤立线对非孤立线 → `structure-conflict`（无等价表；tail 不单独冲突，S4 只是描述事实）；否则已知绝对 `Rational` 总量（domain `add` / `equals`，零浮点、零比例、不读 Meter）不全等 → `total-mismatch`。任一冲突 → 整个 measure 所有在场者 `incompatible`，**不做多数投票**，`localMeasureIndex` 全保留。弱起 / 零时值小节 / `durationUnrepresentable`（1/3）均按字面绝对总量比较，不补偿。
- **诊断分工（裁决 B）**：T2 发 count 不等 → `measure-count-mismatch`（warning，group 内每个声部一条 voice anchor，sourceRef = `origins[0]`）；D3 → `measure-structure-conflict`（warning）；**D4 → `measure-timing-degraded`（info）**；后两者每个在场声部一条、挂该 measure 首事件 event anchor，sourceRef = 该事件 origin。**T3 只对 D1 / D2 / 溢出发 `timing-degraded`，并跳过 `verdict !== 'compatible'` 的 ordinal**，同一 ordinal 不重复报。
- **unresolved（裁决 G）**：`SliceTotal` 不可知时带 `reason: 'duration-undefined' | 'arithmetic-overflow'`（只捕获 `add` 的 `RangeError`，其它异常照抛）；T2 不因此发诊断、不标 incompatible，unresolved 不参与比较（其余已知总量不等仍 total-mismatch）。
- **防御（裁决 H）**：按 VoiceId 查找，重复 id 取首次；`SystemGroup.voiceIds` 有找不到的 VoiceId 时该声部按 absent 参与 alignment、不抛异常、结果确定，**整个 group 的全部 T2 诊断经 `diagnosticsSuppressed` 单一闸门抑制**（不把调用方错误伪装成源文件问题）；已解析但 0 个 measure 的真实 Voice 照常参与 count mismatch。
- `src/notation/system/timedDuration.ts`（44 行，裁决 F）：`eventTiming(event)` 穷尽 switch，T2 / T3 共用；不 export / 修改 `spacing.ts` 私有 helper；测试对 fixture 全集（10 种事件）与 `itemSlotWidth()` 的 kind / 宽度做 cross-check 防分叉。
- 测试 `tests/unit/notation/system.measureIdentity.test.ts`（50 条）：**synthetic shape coverage**（68/69、59/61、22/23 计数形态 + E-5 中段零时值小节），**真实语料本轮未重跑**。独立 review + 23 个变异（D4 错报 structure、两类浮点、多数投票、后缀对齐、absent 收诊断、重复 id 取末次、吞所有异常、去掉 RangeError catch、诊断闸门部分失效等）全部被杀。全仓 77 文件 / 6068 用例。
- **已知后果（F-1 的保守语义，不是 bug）**：某声部中段多出零时值小节时，其后所有 ordinal 错开一格，大面积落 tier 3（仍共享边界与宽度）并产生大量诊断；真实 corpus#10 / #11 恢复后应作为进入 T3 前最优先的只读 probe。
- **流程教训**：T2 review 时只读 agent 交回报告后仍在后台用旧备份恢复主工作区、覆盖了实现修改（已发现、停掉 agent、重新落地并复核）。此后 **mutation review 一律在独立 worktree / 临时副本里运行**，提示词明确禁止修改主工作区。

**M2.5 T2.1 实际状态（2026-10-04，`9037351`，CI run 37181088740 三平台全绿）**：
- **起因（T3 调研时的真实语料 probe）**：F-1 前缀对齐 + 规则 7（孤立线参与 ordinal 编号）在 corpus#10 / #11 上造成「判 compatible、实为错开一小节」的配对——某声部中段一根单独的小节线 measure（corpus#11 为单独的 `|:`）让其后全部 ordinal 错位，而各小节总时值相等，T2 判 compatible（corpus#10 有 8 个、corpus#11 有 15 个这样的 ordinal）。若不处理，T3 会在错位配对上建 shared timeline、T4 会共享其边界。
- **desync latch（用户裁决 R0-b + P2-4-b）**：某 ordinal 出现「isolated-barline-only measure vs 含至少一个 timed 事件（`eventTiming(...).timed === true`，不看 duration 是否已知、总量是否为正）的 measure」时，该 ordinal **仍为 `structure-conflict`**、诊断只在此报一次（每个在场声部一条，message 说明此后序号可能错开、不再做跨声部时间对齐）；**其后**全部 ordinal 判 `desynced`（在场者全 `incompatible`、`localMeasureIndex` 保留、不再判定、不发逐小节诊断，T3 不建 shared timeline）。普通 S1 raw 冲突、D4、孤立线 vs **纯 untimed** 非孤立 measure（只有 chordSymbol / decoration / grace / unknown，零时值）都不触发——后者只造成当前 ordinal 的 `structure-conflict`，后续照常判定。latch 只在本 group 内生效、本期不自动恢复同步、count-mismatch 不受影响。`MeasureVerdict` 增至四态。
- **`GroupMeasureAlignment.diagnosticsSuppressed`（R5-b）**：group 含找不到的 VoiceId 时为 true，**是 T3 继承 missing-voice 防御语义的唯一来源**（T3 不重复实现查找规则）。
- **`src/notation/system/measureFeatures.ts`（61 行，新建）**：从 `measureIdentity.ts` 抽出的纯函数（`sliceTotal` / `trailingBarline` / `isIsolatedLine` / `hasTimedEvent`），只看单个切片、不做跨声部判定；`SliceTotal` 唯一定义在此，`measureIdentity.ts`（204 行）只 `import type` + `export type` 转出，无循环依赖。
- **真实语料只读核对（ordinal 按 1 起算）**：corpus#10 第 50 个 ordinal 发生 isolated-line vs timed-content 结构冲突并触发 desync latch，其后 11 个 ordinal 为 `desynced`；corpus#11 第 6 个 ordinal 触发，其后 17 个 ordinal 为 `desynced`。T2 时被误判 compatible 的 8 / 15 个错位 ordinal **全部落入锁存区间**，两份语料触发点之前的判定与 T2 逐个一致；corpus#02 / #03 / #04 / #07 / #09 触发 0、desynced 0，判定与诊断与 T2 完全一致；单声部语料无 `desynced`。代价：corpus#11 只剩前 5 个 ordinal 有跨声部时间对齐。
- 测试：`system.measureIdentity.test.ts` 共 65 条（T2.1 新增 15 条：触发点 / 锁存后 / S1-only / D4 / 三声部 / 同位孤立线 / missing voice + latch / 跨 group 隔离 / 单声部 / tail S1 缺席 / 单音 tail 非孤立线 / P2-4-b ①②③）。独立 review 在独立 worktree 跑 33 个变异，加上补跑的 10 个，已知存活项（跨 group 泄漏、isIsolatedLine 不查 barline、tail 返回 `|`）均已补测杀死；P2-4-b 的两个关键变异（timed 退化成「任意非 barline」、退化成「resolved total > 0」）分别被 ①、② 杀死。全仓 77 文件 / 6090 用例，`jcx:corpus-test` 11/11。
- **流程教训**：mutation harness 必须 fail-fast——第一次 worktree 变异脚本因 zsh 不对 `$FILES` 分词导致拷贝全部失败、两侧 hash 都为空却判「未改动」的假绿（已发现并重跑）。此后 harness 固定 `set -euo pipefail`，显式文件列表，并在比较前确认源/目标文件存在、hash 非空、拷贝成功、变异实际生效、vitest 基线实际跑过。
- **T3 设计裁决（R1–R6，2026-10-04，待 T3 编码落地）**：R1 T3 显式保存 `OverlayOnset`（chordSymbol 贴附位置：后续 onset 下标或 measure-end）；R2 D1 / D2 / 溢出的 system `measure-timing-degraded` 只挂原因声部、该小节至少两个在场声部时才发、每个（声部, 小节）合并一条；R3 无 timed 事件的小节 `offsets = []`，方案与 contracts 措辞改为「非空时首项为 ZERO」；R4 单声部（或只剩一个在场声部）的 D1 / D2 记录 degraded 状态但不发 system 诊断；R5 继承 `diagnosticsSuppressed`；R6 导出纯函数 `voiceMeasureOnsets(slice)` 供 T3 / T3.5 共用，helper 不负责 tuplet，tuplet 由调用层结合 `Voice.tuplets` 判断。T3 阶段类型住在 `timeline.ts`，不伪造 `MeasureTimeline` 的 x / endX。

**M2.5 T3 实际状态（2026-10-04，`7ee1e27`，CI run 37189546271 三平台全绿；以下为 T3 当时快照，`voiceMeasureOnsets` 的实现位置在 T3.5 下沉到 `layout/`，见下一节）**：
- 范围：纯 timing 数据层——offsets / total / 逐声部 onset 映射 / chordSymbol overlay 位置 / 退化状态与诊断；**不求 x、不求 endX、不构造 `contracts.MeasureTimeline`**（T4 再用 §Q3.6 的段宽合成）；renderer、voice layout、Domain、parse 零改动；未开始 T3.5 / T4。
- **N1**：`measureFeatures.voiceMeasureOnsets(slice)` 是 T2 / T3 / T3.5 **唯一的 literal timing 累计实现**（绝对 `Rational`；timed 事件 `onset = off; off = add(off, duration)`，chordSymbol 只记当前 off，barline / decoration / grace / unknown 不进入；遇 undefined → `duration-undefined`，只捕获 `RangeError` → `arithmetic-overflow`）；`sliceTotal` 是它的纯投影（测试另有源码守卫：`sliceTotal` 体内不得出现 for / add / ZERO / RangeError）。T2 / T2.1 行为等价（原 65 条测试不改全绿；独立 review 对 fixture 216 片、真实语料 1104 片、手工篡改 720 片逐切片比对新旧 `sliceTotal` 全等）。
- **N2**：在场 `AlignedMember`（present / incompatible 分支）携带 T2 已解析的 `renderVoice`；`buildMeasureTimings(alignment)` 不接收 voices、不做 VoiceId 查找；missing-voice 的诊断闸门只读 `diagnosticsSuppressed`。
- **`src/notation/system/timeline.ts`（200 行）**：`buildMeasureTimings(alignment): MeasureTimings`，阶段类型 `TimedOnset` / `OverlayPosition` / `OverlayOnset` / `VoiceMeasureTiming` / `TimingDegradation`（= `UnresolvedReason | 'tuplet'`）/ `DegradationCause` / `SharedMeasureTiming`（`shared` / `not-compatible` / `degraded`）/ `GroupMeasureTiming` / `MeasureTimings`。`memberIndex` 恒指原始 `AlignedMeasure.members` 下标；`itemIndex` 是切片内下标（T4/T5 经 `slice.startIndex` 换算）。tuplet 成员集合按 RenderVoice 在单次调用内缓存（纯局部派生索引，无跨调用状态）。
- **规则**：T2 verdict 非 compatible（含 `desynced`）→ `not-compatible`，不重判 D3 / D4 / desync、不发诊断；D1 / overflow 沿用 T2 的 `SliceTotal` 原因（不再累计），D2 = 本小节切片里有事件属于该声部 `Voice.tuplets[].members` → `degraded`（causes 只列原因声部，多原因合并）；否则 onset 并集按 `cmp` 排序、`equals` 去重（与声部顺序无关），无 timed 事件时 `offsets = []`（R3）；chordSymbol 位置 = 同一声部后续第一个 timed 事件的 offset，否则 `measure-end`（R1，不以 onset === total 推断）；理论上已 resolved 却算出 unresolved 时按实际原因防御性降级、不 throw。
- **诊断（R2 / R4 / R5）**：`measure-timing-degraded`（info）只挂原因声部，每（声部, 小节）一条、多原因合并（message 列出原因），anchor = 该声部本小节首事件、sourceRef 取该事件；仅当本 ordinal ≥ 2 个在场声部且 `diagnosticsSuppressed === false` 时发；单声部 / 只剩一个在场声部只记 degraded 不发。已有 `duration.unresolved`、`tuplet.timing-not-modeled` 照旧保留。
- 测试：`system.timeline.test.ts` 共 **40 个测试声明**（voice-local 原语、并集、D1 / D2 / overflow、与 T2 / T2.1 衔接、单声部、零 timed 小节、overlay 位置含零时值 timed 反例、契约与防御）；全仓 Vitest **78 files / 6137 pass**（相对 T2.1 的 6090 净增 47 = 40 个新声明 + 架构 / svg 守卫对新文件 `timeline.ts` 逐文件展开的 7 条）。独立 review 在独立 worktree 跑 33 个变异 + 26 条反例探针，存活项（浮点排序、total 归一化两种写法、chordSymbol 进并集、非空 offsets 时末端映射到最后 onset、T3 层把 1/3 判退化、不沿用 T2 原因而重新累计、overlay 用声部内下标、anchor 改首个 note、sliceTotal 恢复第二套循环）全部补测后在独立 worktree 复跑确认被杀。
- **真实语料基线（只读，供 T3.5 / T4 回归）**：19 groups，shared **725**、degraded **8**、not-compatible **46**；8 个 degraded 全部来自 corpus#08 的单声部 tuplet 小节，按 R4 system timing 诊断 = 0；多声部真实语料当前**没有** D1 / D2 / overflow 退化；overlay 共 244 个，全部贴在后续 onset 上（measure-end 0）；把 group 声部顺序反转后结果不变。

**M2.5 T3.5 实际状态（2026-10-04，`d2486aa`，CI run 37212689335 三平台全绿；以下为 T3.5 当时快照，「T4 未启动」已过时，见下一节）**：
- 范围：TAB / 简谱的 voice-local beam 分组与刻印、notation-local 列宽需求、扫弦箭头；**不做**跨声部取 max / packing / justify / `xByOffsetIndex` / `endX` / `composeSystem`（T4）；Domain / parser / serializer 零改动、不新增诊断码。按用户裁决 Q15-c 分 5 个内部阶段（T3.5-0 原语迁移 → -1 分组核心与回归门 → -2 TAB 数据 → -3 简谱 → -4 TAB SVG / 扫弦 / renderer 接线），一个代码提交。
- **用户裁决 Q1–Q16（2026-10-04，冻结方案的 post-freeze amendment，方案顶部修订记录已同步）**：Q1 `eventTiming` / `voiceMeasureOnsets` 原样下沉 `layout/eventTiming.ts` / `layout/measureOnsets.ts`，`system/timedDuration.ts` / `measureFeatures.ts` 只 re-export（记谱目录按 §B.2 只能 import `system/contracts`，守卫 2 不放宽）；Q2 `TabContext.meter?: Meter`，`voiceRender` 只透传 `score.meter`（T3.5 的明确 renderer 例外，不代表开放 T4 renderer scope）；Q3 拍单位只取冻结表（`x/4`→1/4、`x/8` 且 `x%3===0`→3/8、`x/2`→1/2），其它分母 / 非法 `num` / raw / 缺席一律不分组、不类推 `/16`；Q4 chordSymbol 跳过不断组；Q5 grace 断组；Q6 同拍 = `floor(onset / beatUnit)`（BigInt 精确，只看 onset）；Q7 F-10 澄清：`1..commonBeams` 整组连续，更高 level 按最大连续段，≥ 2 → secondary span，= 1 → beamlet（组首向右、其余向左，长度复用 `beamLength`，不设 `beamHangLength`）；Q8 TAB 主梁在本组最深成员逐音最深减时线 y、次级朝谱线向上叠；Q9-d `TAB_METRICS.beamThickness = JIANPU_METRICS.beamThickness = 1.4`（继承既有 CSS），仍是线段、本期不加粗、SVG 必须实际消费；Q10 简谱组横线 `[x首 − h, x末 + h]`，`h = digitFontSize × digitGlyphWidthRatio / 2 = 4.8`；Q11 `G_min = minSlotWidth = 12`，相邻成员 gap ≥ G_min，同时值组只加宽到 `max(gaps, G_min)`，不同时值组不强制等距，废弃「组 demand ≤ 逐音 demand 之和」断言；Q12 `V → ↓`、`U → ↑`，其余原字符，诊断按原字符；Q13 F-11 只保证箭头在第 1 弦上方，chord 名 / 图与箭头的最终次序是 T6 integration contract；Q14 `beams` 字段恒在、raw / 缺席必为 `[]`，normalized 回归门 + 入库 sha256 golden；Q16 `tabGroupStrokeNotModeled` 不在本轮处理。
- **P1-3 窄化（F-9，语义升级，原样记录）**：`Meter` 仍不得直接决定 spacing / 拍宽；允许 `Meter` 用于 engraving grouping；允许 engraving 产生的 glyph minimum demand 反过来约束最小宽度。三条原样写在 `layout/beamGroups.ts` 文件头。
- 新文件：`layout/beamGroups.ts`（199 行，记谱无关分组核心：`beatUnitOf` / `beatIndex` / `planMeasureBeams` / `planVoiceBeams` / `equalizeGroupSpacing` / `BEAM_MIN_STEM_GAP`）、`layout/beamEngraving.ts`（组成员节点按 `EventId` 原位替换的共享骨架，节点同长同序、anchor 不变）、`tab/tabBeams.ts`（132 行，`tabMeasureSpacing` 是 T4 的 TAB 列宽需求出口）、`jianpu/jianpuBeams.ts`（108 行，`jianpuMeasureSpacing` 同理）。`TabLayout.beams` / `JianpuLayout.beams` 是独立字段，**组不进 `nodes`**（C1）；组成员节点只替换符干 / 清空逐音减时线。组线 SVG 用独立 class `tab-beam-line` / `jianpu-beam-line`（`global.css` 只给颜色），线粗由 `beamThickness` 呈现属性实际决定；未入组单音仍走旧画法与旧 CSS。
- 守卫：`layout/**` 不 import `system/**`；`src/notation/**` 只有 `layout/measureOnsets.ts` 值导入 Rational `add`；不以命名空间形式导入 Domain。
- 回归门（Q14）：`tests/fixtures/golden/t35-raw-absent.sha256.json`（168 条，由 `35f7ad9` 独立 worktree 运行 `scripts/notation/beam-regression-golden.ts` 生成，测试只读不改写）覆盖全部 fixture × `M:C` / `M:C|` / 删除 `M:` × 两档宽度的 TAB / 简谱 layout + SVG；规范化只允许去掉 `beams` 字段与 V/U 映射。
- 测试：全仓 Vitest **82 files / 6276 pass**（相对 T3 的 6137 净增 139）。独立只读 review 两轮（1 MEDIUM：组线 CSS 覆盖 metric，已修；3 LOW 已修；6 处未钉住裁决点已补测）。独立 worktree 变异 77 个，杀死 74 个；3 个存活记为**当前可达状态下不可观测的等价变异**（用户裁决）：`tabMeasureSpacing` 不传 beamed（逐音减时线项 12 被 `minSlotWidth` 12 遮蔽，函数契约由压窄 spacing 单测 + 对照变异钉住）、`jianpuMeasureSpacing` 不调 `equalizeGroupSpacing`（当前简谱同时值组列宽必然相等，review 模糊探测 3505 组差异 0）、golden helper 去掉规范化（只作用于基线侧）。
- **真实语料**：TAB 937 组 / 简谱 456 组；tuplet 整小节不分组 TAB 4 / 简谱 4（corpus#09）；D1 / 溢出 0；节点 / 列宽 / 行高相对不分组零漂移；扫弦 V/U 499 个（全在 corpus#03）画成箭头、`B` 5 个原样；真实语料无 raw / 缺席拍号（review 另做 102 条 raw / 缺席 normalized 比对零漂移）；T3 基线 19 groups / shared 725 / degraded 8 / not-compatible 46 不变。
- 已知限制（不在 T3.5 处理）：TAB 扫弦记号与 voice-local 和弦符号同在第 1 弦上方 −6 基线，corpus 有 54 处同 x 重叠（归 T6 integration）；简谱未入组单音的减时线仍是旧画法 `[x, x+12]`（raw / 缺席回归门要求不变）；`tabGroupStrokeNotModeled` 码保留未发。

**M2.5 T4 实际状态（2026-10-05，`9661810`，CI run 37271250936 三平台全绿；以下为 T4 当时快照，层纵向几何与 composer → layout 的归属已由 T5 裁决 N-a 改归 T8，见下一节）**：
- 范围：公共 demand solver + 逐 group packing + water-filling justify + shared measure 段几何，**第一版只到几何**；renderer / 三个 voice layout 默认路径 / Domain / parser / serializer 零改动，不新增诊断码。按用户裁决 O 分 3 个内部阶段（T4-0 demand → T4-1 justify → T4-2 compose），一个代码提交（14 文件：6 改 + 8 新）。
- **用户裁决 A–O + a / b / c（2026-10-05，冻结方案的 post-freeze amendment，方案顶部修订记录与 §Q3.6 / §Q4.1 / §Q7.4 / §D 已同步）**。
- **阶段产物（A）**：`system/composeSystem.ts` 导出 `composeSystemGeometry(renderScore, measurer, policy): ComposedSystemGeometry { target, lines: SystemLineGeometry[], diagnostics }`；`SystemLineGeometry { systemIndex, groupIndex, lineIndex, lineStartReserve, width, justified, measures: SystemMeasureGeometry[], barsPerStaffHonored? }`。**T4 不构造 `ScoreSystemLayout`**（~~layer 纵向几何归 T5~~ 已由 T5 裁决 N-a 改归 T8、和弦 overlay 归 T6、行高归 T8，不塞占位值）；T8 在其上组装。`systemIndex` 全文档按 group 文档顺序累加（N）。一次 compose 内 T1 / T2 / T3 各只跑一次；`diagnostics` = `renderScore.diagnostics` + T1 + T2 + T3（顺序固定）。
- **contracts 变更（G / D / E）**：`SystemMeasureGeometry.contentOffsetX` 新增——普通 measure 为 0，每行首 measure = 本行 `lineStartReserve`；shared timeline 的 x 已含它，**T5 不得重复叠加**。`demandWidth` = 量化后的内容最小宽（不含预留）。`MeasureTimeline` 新语义：`xByOffsetIndex[0] = contentOffsetX + lead'`、逐段累加；`endX` = 收尾 barline 的 measure-relative x（无收尾 barline 时为逻辑内容末端），**不再等于 measure 宽**；`geometry.width = endX + tail'`。零 timed 的 shared measure 保留空 timeline（C）；tier 3 无 timeline。
- **demand（J / M）**：新 `system/measureDemand.ts`（172 行）。每声部每 measure 的需求只有一个来源：TAB `planTabBeams` + `tabMeasureSpacing`、简谱 `planJianpuBeams` + `jianpuMeasureSpacing`、Staff `staffMeasureSpacing`，fallback 声部 0；按 `RenderVoice` 缓存，不再调 `spaceItems` / `widenFor*`。shared measure：按 T3 的 onset 映射把每列归到 lead（首 onset 前）/ 段 / tail（收尾 barline），各分量跨声部取 max，`demandWidth = lead + Σsegment + tail`（再与各声部整小节需求 max 取大，差额补进 tail）；tier 3 = 各在场声部整小节需求的 max。行首预留 = 各层行首预留的 max（当前只有 Staff 非 0；TAB 0，F）。
- **fixed-point（I）**：新 `system/geometryTicks.ts`（55 行），`SYSTEM_METRICS.geometryQuantum = 1/1024`（数值稳定性量化网格，非视觉 metric）。demand / 预留向上、可用宽向下取整到 tick；packing / water-filling / 段分配 / x 累计全链路整数 tick，产出时换回 unit（二进制精确）。`distributeTicks` 用 BigInt 求下取整份额，余数按下标顺序只补给有小数部分的项（每项 ≤ 精确份额上取整）。
- **packing**：逐 group 独立（F-5），沿用 `layoutSystems` 贪心（单个超宽 measure 独占一行）；阈值 = ⌊可用宽⌋ − ⌈行首预留⌉（预留在 packing **之前**扣）。page 策略的有效 hint（`Number.isSafeInteger(N) && N ≥ 1`）：本行 N 个放得下就强制 N 个，否则本行退回自动（H：不发诊断）。**`barsPerStaffHonored` 三态（a / b / c）**：缺席 = 没有可应用的有效 hint（缺席 / 非法 / screen / 全零 group 主动忽略）；`true` = 有效 page hint 被采用（文档自然结束导致末行不足 N 仍为 `true`）；`false` = 本行 N 个放不下、退回自动 packing。**全零 group**（预留 0 且全部需求 0，如只有 fallback 声部，M）忽略 hint、一行装完、`justified: 'none'`。
- **water-filling（新 `system/justify.ts`，82 行）**：`none` ⇔ 末行（含 group 唯一一行）、`Σdemand = 0` 或剩余 < `minJustifySlack`（2 unit）；否则按 demand 比例分配剩余宽，以**当轮**剩余宽用 BigInt 交叉乘判定越过 cap = `⌊demandTicks × 3/2⌋` 的 measure、固定在 cap 并重分配，直到无新触顶；收敛后仍有未触顶 → `full`（整数级严格 `Σ widthTicks === 内容可用 ticks`）；全部触顶仍有剩余 → `partial`（右侧留白，全部 measure 在 cap）。行首预留**不参与 justify / cap**，只加到行首 measure 的 `width` 与 `contentOffsetX`。measure 内终宽再按 lead / 段 / tail 的需求比例分回（`distributeMeasure`）。
- **Staff 抽取（O）**：新 `staff/staffHeader.ts`（51 行，谱号 / 调号 / 拍号行首预留原样搬出 `layoutStaff`，加 `staffLineHeaderReserve(score)`）；`staffSlotWidths.ts` 导出 `staffMeasureSpacing`；`layoutStaff.ts` 282 → 240 行。**Staff 默认输出零变化**：9 个 Staff 声部 × 3 档宽度共 27 条 layout hash 与 `58c015c` 逐条相同（review 另做 4 档 36/36 JSON 对比）。
- **守卫（B / K / L）**：§Q7.4 旧 positive guard 4（`composeSystem.ts` import 三个 voice layout 与 `layoutChord`）**作废重写**为：`measureDemand.ts` 真正值导入并调用三个 `*MeasureSpacing`、`composeSystem.ts` 真正值导入并调用 `measureDemand` 出口（禁止 unused import）；新增 negative guard：`system/**` 不 import 任何 voice layout 入口与 `layoutChord`（voice layout 正面边留给 T5、`layoutChord` 留给 T6）；`model/** → system/**` 并入既有方向守卫。`system.contracts.test.ts` 的 metrics 整表断言纳入 `geometryQuantum`。
- 测试：新增 `system.demand.test.ts` / `system.justify.test.ts` / `system.compose.test.ts`；全仓 Vitest **85 files / 6382 pass**（相对 T3.5 的 6276 净增 106）；fixture-report 105/105、corpus-test 11/11。独立只读 review 一轮（无 HIGH；2 MEDIUM：行首预留先扣的测试实为空转、诊断聚合有两段为空；6 LOW：water-filling 第二轮触顶、容差过松 1024 倍、tail 补差分支未覆盖、barsPerStaff 边界与混排、行首零 timed measure 被拉伸、不变量测试自比；均已补测），其中 barsPerStaff 的语义由用户裁决 a / b / c 定稿。独立 worktree 变异 **63 个，杀死 62 个**；唯一存活 `05-jianpu-pre-T35-spacing`（简谱 demand 不传分组计划）记为**当前可达状态下不可观测的等价变异**——简谱同时值组列宽在当前可达状态下天然相等，与 T3.5 已认可的 `J-no-equalize` 同因；主工作区 hash 零漂移。
- **真实语料（compose 实测）**：shared 725 / tier 3 54（not-compatible 46 + degraded 8）/ 零 timed shared 0；行数：宽 100000 → 19（每 group 一行，全 `none`）、宽 960 → 84（full 61 / partial 0 / none 23，none 含 9 个全零 fallback group，全在 corpus#08）、宽 16 → 471（全 `none`）；行首预留只在 corpus#05 的 Staff group 触发；不变量（`width ≥ demand ≥` 各 raw voice / segment demand、full 时整数级严格相等、partial 时全部触顶）零违例；112 个 shared measure 有非零 lead、215 个 shared measure 的 `lead + Σseg + tail` 严格大于各声部整小节最大值（最多 89.7）。T3 基线 19 / 725 / 8 / 46 与 T3.5 基线 937 / 456 不变。
- 已知限制（不在 T4 处理）：`composeSystemGeometry` 尚未接任何调用方（~~T5 接 voice layout~~ 生产编排归 T8，T5 只在测试侧把它整理成 external 输入；T9b 接 renderer）；可用宽为 `Infinity` 时按 0 处理（每 measure 一行，调用方从不传无限宽）。

**M2.5 T5 实际状态（2026-10-05，`ed4ea88`，CI run 37284116914 三平台全绿；以下为 T5 当时快照，T5.S 已完成，见下一节）**：
- 范围：**只做三个 voice layout（Jianpu / TAB / Staff）的 external geometry adapter**；renderer、`system/**`、Domain / parser / serializer 零改动（`git diff 25c3015` 对这些目录为空）。按用户裁决分 5 个内部阶段（T5-0 helper + 默认路径 golden → T5-1 Jianpu → T5-2 TAB → T5-3 Staff → T5-4 集成 + 守卫），一个代码提交（18 文件：7 改 + 11 新）。
- **用户裁决 A–P + 额外裁决 1–9（2026-10-05，冻结方案的 post-freeze amendment，方案顶部修订记录与 §B.4 / §Q3.1b / §Q3.3 / §Q3.5 / §Q7.4 / §D 已同步）**。
- **API（A1 / A2 / A3）**：三个 Context 新增可选 `external?: { measures: readonly SystemMeasureGeometry[]; systems: readonly System[] }`（原子成对、内联、不进 contracts）。缺席 → 走默认路径，**与 `25c3015` 逐字段一致**；存在 → 不换行、不 restack，`availableWidth` 不使用。external 输入的任何 mapping / system / timeline / 数值不变量失败一律 `RangeError`，**绝不回退**默认路径或 tier 3。
- **映射（B）**：measure 只按 `voiceId + participation.localMeasureIndex` 取公共框，**不是** `measureOrdinal`、也不是数组位置；本声部 local measure 的键集合必须恰为 `0..n−1`。absent 不造 measure / 节点 / slot / 诊断。
- **systemIndex（C）**：T4 的全文档全局 systemIndex 原样保留，**不得**作为 `systems[]` 下标、不重新编号；三个 layout 与 `tabRelations` 一律按 `System.index` 查找（默认路径 index 恒等于位置，结果不变）；`jianpuArcs` 跨行弧只遍历实际存在的行谱、两端缺失仍抛错；`assignLyricSyllables` 的兜底行谱参数化（external 取本声部最小 index）。
- **共享 helper（L）**：新 `layout/measurePlacement.ts`（212 行），结构类型、不 import `system/**` 与任何记谱目录：`mapExternalMeasures` / `placeExternalMeasure` / `externalExtent`。onset 映射（D）在 layout 内复用 `voiceMeasureOnsets` + Domain `equals` 与 `timeline.offsets` 精确匹配，不扩 contracts。
- **shared placement（E-c / J）**：每个不同 offset 的首个 timed 项是锚点，x 恒为 `geometry.x + xByOffsetIndex[k]`（Jianpu / TAB / 公共 timeline 三方逐位相等）；同 onset 的后续零时值 timed 项从锚点起保原宽向右排（左簇）；decoration / grace / unknown 等其余 untimed 项保原宽、整串**右贴下一锚点**（lead 段区间 `[contentOffsetX, 首锚点]`，末段贴 `endX`）；零宽 chordSymbol 位于段尾时逐位落在下一锚点；收尾 barline 在 `endX`、宽 `width − endX`。零 timed shared 跟随同一规则。左右簇相交即 `RangeError`——段内原宽按与 T4 `measureDemand` **同序同源**的累加与公共区间（tick 网格上两 x 之差）精确比较。
- **tier 3 placement（F-d）**：非尾 barline 内容按**本声部**比例拉满 `contentOffsetX → width − 尾宽`，尾 barline 保留原始 slot 宽并钉右；`bodyRaw = 0` 不除零；scale < 1（本声部整小节原宽 > 公共内容宽）为契约违例。
- **slot / node（P / 额外裁决 7）**：external slot 一律 clone，`x` 为 measure 内最终相对 x、`width` 为最终分配列宽；`node.width` 取最终宽；原 spacing 不被修改。节点 x = `system.origin.x + geometry.x + slot.x`。
- **external Jianpu / TAB（H-a / G / G-2a / I）**：**不 restack**，外部 System 的 y / height 为真值；`layout.systems` = 外部 systems 按 index 升序（对象原样、全局 index 原样，本声部没有 measure 的公共行谱也保留）；宽高取全部 system 的最大外沿（不依赖数组顺序）；TAB 弦线只覆盖本声部在该行谱上真实 measure 的范围，无 measure 的行谱不画。
- **external Staff（K-b，tier 1）**：`stave.x / width` = 公共 measure 的 `x / width`（行首 `width` 已含预留），行首 header 判据为 `contentOffsetX > 0`，**不重复叠加** `staffLineHeaderReserve`；不做 VexFlow 音符 x 对齐（tier 2 归 T5.S）。
- **T8 归属（N-a / 额外裁决 1，架构修改）**：T5 只提供三个 voice layout 的 external adapters；**T8 负责真正的纵向 system 组装**——调用三个 external layout、`VoiceLayerLayout.top / height`、Jianpu 歌词带补高、TAB 最深时值补高、T6 和弦 overlay 带、`system.box.height`、最终 `ScoreSystemLayout` / `ComposedSystemLayout`。§Q7.4 的「system → voice layout 正面边」改归 T8；T5.S / T6 期间**不得**提前组装半成品 composer 或固定层高。
- **默认路径回归门（M）**：`tests/fixtures/golden/t5-default-layout.sha256.json` **945 项**（全部 fixture × jianpu / tab / staff 强制记谱 × 宽 100000 / 960 / 16），基线 `25c3015`，**严格序列化**（区分 `-0` / `NaN` / `±Infinity` / `undefined` 键 / `Map`），由独立 `25c3015` worktree 运行 `scripts/notation/t5-default-golden.ts` 生成；`t5.defaultRegression.test.ts` 只读、不自动更新。会话内另对 11 份真实语料补比 99 项（3 宽度 × 3 记谱），漂移 0。
- 守卫：三个 voice layout **type-only** import `system/contracts` 的 `SystemMeasureGeometry` 并实际使用（含反例）；三个 layout 真正调用 `measurePlacement` 的三个出口；`measurePlacement.ts` 不 import `system/**` 与记谱目录；**T9b 前** `renderer/**` 不出现 `external`（可能过严误报，T9b 接 renderer 时删除 / 改写）；T4 的「`system/**` 不 import voice layout 入口」保持。
- 测试：新增 `layout.measurePlacement` / `jianpu.external` / `tab.external` / `staff.external` / `system.external.integration` / `t5.defaultRegression` 及两个 helper；全仓 Vitest **91 files / 6471 pass**；fixture-report 105/105、corpus-test 11/11。集成测试对全部 fixture × 宽 960 / 16 用真实 T4 输出逐声部跑 external（0 抛错，C1、shared timed x、Staff stave 边界全对）。独立只读 review 无 HIGH（1 MEDIUM：测试 `origin.x` 恒 0；4 LOW：Staff slot 断言空转、golden 序列化抹平 `-0` / `NaN`、system box 与 offsets 严格递增未校验、弧线端点缺失抛错无测试——均已补测 / 补校验）。独立 worktree 变异 **58 个全部杀死**（首轮 47 杀 46，存活的「宽高取最后一项」因单测构造巧合，已补反例）。主工作区 hash 零漂移。
- **真实语料**：T3 基线 19 / 725 / 8 / 46、T3.5 基线 937 / 456、T4 @960 shared 725 / tier 3 54 / full 61 / none 23 / partial 0 全部不变；真实语料中「记谱声部的全局 systemIndex 非 0」零样本（只有 corpus#08 的 fallback 声部），由合成多 group 用例覆盖。
- **已知限制（阶段性债务，T8 清理）**：① external 模式不 restack，Jianpu 歌词带与 TAB 深时值刻印可能暂时超出外部 `System.box.height`；② external shared 以公共 timeline 为最高优先级，T3.5「同时值 beam 组等距」在 external 路径**不再保证**（默认路径不受影响）。另：golden 生成脚本不在 `tsconfig` include 内（与 T3.5 生成脚本同模式，非生产路径）。
- **流程教训**：首次同步 mutation worktree 时，zsh 不对字符串文件列表分词、`set -e` 亦未中止，拷贝静默失败，被最后的条数检查拦下；此后 harness 一律写成 bash 脚本、用数组、每项检查显式 `|| exit 1`。

**M2.5 T5.S 结论（2026-10-05，VexFlow shared timing spike，用户裁决 A；结论文档 `docs/M2.5_T5S_VEXFLOW_SHARED_TIMING_SPIKE.md`）**：
- **结论 `feasible-with-cost`，no adapter merged**。M2.5 **继续只承诺 Staff tier 1**（stave x / width = 公共 measure 几何）；Staff tier 2（stave 内音符 x 与 Jianpu / TAB 逐音对齐）移为 **post-M2.5 enhancement**。spike 期间仓库零改动（生产代码、`system/**`、三个 voice layout、Domain / parser / serializer、renderer 均未动），恢复点仍是 `2678563` 之上的本文档提交。
- **依据**：VexFlow 官方 `5.0.0` 标签源码（提交 `8879d09`，与项目锁定版本一致）+ Chromium 实测（VexFlow 5 的字形宽度全靠 canvas `measureText` + Bravura 字体，Node 下为 0，故在浏览器中实验）。
- **布局链**：音符绝对 x = `tickContext.x + stave.getNoteStartX() + Stave.padding(12)`；Formatter 只在 `preFormat` 写 x；draw 不重算 x；Beam 斜率在 `postFormat` 时按当时符干 x 计算；Tie 端点基于最终 `getAbsoluteX`。
- **Route A**（Formatter 后覆写 `TickContext.x`，`tc.x = stave.x + target − noteStartX − Stave.padding`）成立：均匀 / 非均匀目标、stave.x ≠ 0、和弦 / 错位符头 / 休止 / 附点 / 升降号 / `TextNote` 占位，draw 后绝对 x 逐位命中；tie 跟随；beam 跟随（覆写须早于 beam postFormat）。**Route B**（手动 context）同样成立且修饰偏移与 A 完全相同，但维护成本更高；**Route C** 对「x 是否可控」不必要。外部 x 过窄时 VexFlow **不抛错、不挪动，静默重叠**。
- **关键约束（真实语料 probe）**：相邻锚点间距在 corpus#05（47 对）与 fixture（42 对）中**全部宽于** VexFlow 最小间距、小节尾全部放得下；冲突**只在非行首小节的首个 onset**——T4 让首个 onset 贴 measure 左边界，VexFlow 要求 ≥ 17（`noteStartX` 的 5 + padding 12）+ 首音左侧修饰：corpus#05 @960 有 **11 / 16** 小节过窄（最大缺口 **24.21**），fixture @960 有 6 / 14（最大 17）；行首小节在真实语料中全部放得下，但 T4 行首预留（104）对 ≥ 2 个升降号的调号即不足（VexFlow 每个升降号约 11，T4 按 8；见 §30.1 债务表「Staff header demand calibration」）。
- **tier 2 的三个 prerequisite（post-M2.5，单独立项）**：① Staff demand calibration（T4 范围：lead 计入 VexFlow 内部缩进与首音左侧修饰，行首预留按实际升降号宽度或 renderer 注入的测量接口；notation 层不得 import vexflow）；② Staff 契约扩展（标记哪些 stave 是 shared，或由 T8 / T9b 把公共几何交给 renderer；`StaffEventNode.slot` 不含 x）；③ renderer adapter（约 40–60 行，限 `renderer/integrations/vexflow/**`，只对 shared 小节覆写，tier 3 仍交 Formatter）。
- **硬约束**：**T6 / T8 期间不得顺手实现 Staff tier 2**（含 adapter、Staff demand 调整、契约标记）；下一任务为 **T6（chord overlay）**，待用户明确指令。

**M2.5 T6 实际状态（2026-10-05，`c74094e`，CI run 37296973259 三平台全绿；T8 已于 `b513261` 完成）**：
- 范围：**只做和弦图 overlay 的水平规划**——chordSymbol 收集、来源选择 / 语义去重、精确查表、shared / tier 3 x、footprint、碰撞与三种诊断；**不做**最终 y、`VoiceLayerLayout.top / height`、和弦带纵向堆叠、`system.box.height`、`ScoreSystemLayout` 组装与 renderer（均归 T8 / T9）。`chord/**`、三个 voice layout、contracts、renderer、Domain / parser / serializer 零改动。按用户裁决分 4 个内部阶段（T6-0 analysis 暴露 → T6-1 lookup / source / x → T6-2 collision / diagnostics → T6-3 tests / guards），一个代码提交（7 文件：4 改 + 3 新）。
- **用户裁决 A–N + 附加裁决 1–10（2026-10-05，冻结方案的 post-freeze amendment，方案顶部修订记录与 §Q5.2 / §Q7.4 / §D 已同步）**。
- **产物（A-a）**：`system/chordOverlay.ts` 导出 `planChordOverlays(renderScore, composed, measurer): ChordOverlayPlanning { plans: ChordOverlayPlan[], diagnostics }`；`ChordOverlayPlan { anchor, sourceRef, displayText, form: 'diagram' | 'name', shapeIndex?, groupIndex, systemIndex, measureOrdinal, x, footprint { left, right, height } }`，**不带 y**；T8 再加 y 组装最终 `ChordDiagramOverlay`。
- **T4 产物扩展（C-b）**：`ComposedSystemGeometry.analysis = SystemAnalysis { grouping, alignment, timings }`，纯数据、无函数 / cache；一次 compose 内 T1 / T2 / T3 仍只跑一次。`composed.diagnostics` 不变；T6 诊断只含三种码，不重新合并 analysis 内诊断；**T8 最终诊断顺序 = `composed.diagnostics` + T6 诊断**。
- **x（B-a / D-a）**：system box 内的时间锚点，图 / 名以它为中心。shared 只消费 T3 `OverlayOnset`（onset(k) → `G.x + xByOffsetIndex[k]`，measure-end → `G.x + endX`）；tier 3 = 与 T5 external layout 同源的 `placeExternalMeasure` slot x（spacing 按需计算）。缺公共几何、shared 缺 timeline → `RangeError`；degraded / not-compatible 正常走 tier 3。不 clamp。
- **流水线顺序**：shared = source resolution → 跨声部同文本去重 → 对保留候选精确查表（`chordSymbolDisplayText(raw) === chordShapes[i].name`，零归一化）→ `name-ambiguous`（每个保留候选一条）→ 碰撞；tier 3 不跨声部去重 / 判冲突，每个事件独立查表。同位置以 (voiceOrder, itemIndex) 最早者为 base，跨声部与 base 不同的每个事件一条 `symbol-conflict`（G/G/C → 1、G/C/C → 2），同声部同位置逐个保留；**§Q5.2「横向并排」作废**，同位置不同文本保持相同音乐 x。
- **footprint / 碰撞（G / F-4 / H-a / I / N）**：带图取真实 `ChordLayout` 局部包围（网格、居中名字、capo；`SYSTEM_METRICS.chordDiagramWidth = 108`），只画名取实测名宽；每 system 按 `systemIndex → x → measureOrdinal → voiceOrder → itemIndex` 严格判重叠，带图降级为只画名 + `diagram-collision`（info），降级后以名字框继续参与。`layoutChord` 按 shapeIndex 按需缓存、签名不变。
- **职责拆分**：`chordOverlaySources.ts`（86 行）只负责来源选择 / 去重 / 冲突，不认识几何、不查表、不调 `layoutChord`；`chordOverlay.ts`（197 行）负责定位 / 查表 / footprint / 碰撞 / 诊断汇总。守卫：`layoutChord` 只允许 `chordOverlay.ts` 值导入并调用；voice layout 入口对 `system/**` 仍禁止（T8）。
- 测试：新增 `system.chordOverlay.test.ts`（含 108 宽几何、独立逐元素 footprint 断言、去重 / 冲突组合、顺序契约、四种 tier 3 来源与 T5 external 节点 x 一致、跨 system / 首尾相接碰撞、RangeError、全 fixture 不静默丢弃）；全仓 Vitest **92 files / 6523 pass**；fixture-report 105/105、corpus-test 11/11。独立只读 review 无 HIGH（MEDIUM：去重三分支未测；LOW：footprint 预言同源等；均按用户裁决补测 / 修复）。独立 worktree 变异 41 个：**39 个非等价全部杀死**；2 个等价——tier 3 用 `measureOrdinal` 代 `slice.index`（前缀对齐下恒等，1320 个在场成员反例搜索 0）、`showFinger → false`（不影响 footprint）。主工作区 hash 零漂移。
- **真实语料**：chordSymbol 296（shared 244 / tier 3 52），唯一图形精确命中 38（corpus#07 6/6），宽 960 下带图 25、碰撞降级 13、左缘溢出 40；T3 19 / 725 / 8 / 46、T3.5 937 / 456、T4 @960 shared 725 / tier 3 54 / full 61 / none 23 / partial 0、T5 默认路径 golden 945 项均不变。review 的一次性探针（11 语料 × 4 策略共 1184 个 plan：0 抛错、诊断 id 0 重复、footprint 0 漏元素、external TAB chordSymbol x 与 plan x 对齐 shared 900/900、tier 3 208/208）记为验证证据，**不作为永久 golden**。
- **T8 / T9 集成前提（必须遵守）**：
  - **Staff**：T6 overlay x 是 shared musical anchor；Staff tier 1 下音符 x 仍由 VexFlow Formatter 决定，**本阶段不保证二者逐音一致**——这不是 T6 regression。
  - **TAB**：T8 调 external `layoutTab` 时必须继续传 `score.meter`，否则 tier 3 spacing（`planTabBeams`）与 T6 分叉。
  - **Chord**：T9 再调 `layoutChord` 时必须保持 `width = SYSTEM_METRICS.chordDiagramWidth`、`showFinger = score.showFinger`；不得重新做查表 / 去重 / 碰撞决策。
  - **T8 ownership**：左缘溢出（行首和弦图伸出 system 左缘）、和弦带高度（取各 plan `footprint.height`）、F-11 纵向次序（和弦名 → 和弦图 → 扫弦箭头 → TAB 第 1 弦）、最终 y 与 system 高度；TAB 扫弦与 voice 内 chordSymbol primary 节点同 x 的 54 处也在 T8 集成处理。

**M2.5 T8 实际状态（2026-10-05，`b513261`，CI run 37305952319 三平台全绿；T9a 已于 `49b0e11` 完成）**：
- 范围：**最终 vertical system 组装**——把 T4 公共几何、T6 和弦 overlay 规划与三种 voice layout（T5 external 路径）组装成
  最终 `ScoreSystemLayout` / `ComposedSystemLayout`。不接 renderer、不实现 Staff tier 2、不做 PageModel。一个代码提交
  （14 文件：5 改 + 9 新）。用户裁决 A–L + 修复轮裁决（2026-10-05，冻结方案顶部修订记录与 §Q7.4 / §D 已同步）。
- **API**：`system/composeLayout.ts` 导出 `composeScoreLayout(renderScore, index, measurer, policy): ScoreLayout
  { composed: ComposedSystemLayout, voiceLayouts: VoiceLayoutEntry[], diagnostics }`。`VoiceLayoutEntry` 为
  jianpu / tab / staff 判别联合（contracts 是叶子层，不能引用 voice layout 类型，所以非 contract 包装住在 system/）。
- **vertical-demand prepass（A）**：`system/verticalDemand.ts` 只凭 measure → system 归属算每个 (声部, system) 层高，不依赖
  y，因此「行高 ↔ layout y」不成环；每个真实 voice layout 最终**恰好调用一次**（守卫钉住）。
  - 简谱 = `systemHeight + lyricBandHeight(rows)`，沿用既有公式（**C**：不收紧 46u 余量）；行数口径与 external 路径一致
    （无目标兜底 = 本声部最小 systemIndex）。
  - TAB = `systemHeight + extraSystemHeight(本声部本行 measure)`，按 (声部, system) 计，不跨行、不跨声部。
  - Staff 固定 96；fallback 0。
  - **B**：已知记谱声部尾部缺 measure 的行仍保留基础高度空层，并照常作为该声部 external `systems` 的一项传入。
  - 缺失预期需求 / rebase 后 measure / 纵向 frame / 声部层 → `RangeError`（结构不变量被破坏，不静默给 0）。
- **纵向堆叠（`system/verticalLayout.ts`，E / G / I）**：和弦带 = `max(footprint.height) + chordBandGap`（无和弦 0、不留 gap），
  带在全部层之上（F-11）；层 top 相对 box 递推，`layerGap` 只在相邻已知记谱层之间；**fallback 层 `height = 0`、不计
  `layerGap`、不调用 layout、不进 `voiceLayouts`、绝不回退 Staff**；y 自 0 起，`systemGap` 只在相邻 system 之间、不计入
  box，跨 group 不重置。`ChordDiagramOverlay.y` = **overlay 块顶**（块底对齐带底）。
- **横向 extent（F + post-freeze amendment）**：`ScoreSystemLayout.box` 包含 **T4 system geometry + T6 chord ink extents**，
  **不宣称包含歌词墨迹**。left 向下、right 向上吸附到 `geometryQuantum = 1/1024`（各多 < 1 tick 的不可见留白，不裁墨迹），
  `box.origin.x = left`、`box.width = right − left`、`dx = −left`；最终 `measures[].x` 与 overlay x 统一 `+dx`，external
  `System.origin.x = left`、`width = box.width`。**精度契约**：T4 measure / shared x 为 bitwise-preserving rebase（二进制
  定点可证明）；tier 3 voice-local x 只承诺严格浮点误差界 `4ε·max(1,|x|,|local|,|origin|)`（合成用例 57.6 + 54 跨 2⁶
  即不逐位还原）；真实语料 2368 个 overlay 实测逐位相等只是 observed evidence，不是契约；也不加运行时相等断言。
- **简谱歌词居中（D，历史裁决，已由 T9c.P D2 supersede；现行合同为 `text.x = node.x` + `middle`，target-missing 为左缘 + `start`）**：只改 external / systemized 路径——有目标音节 left = `node.x + node.glyphWidth/2 − 音节宽/2`（历史公式，已被取代）；
  missing-target 仍从同一 (行谱, verse) 上一音节右侧顺排；legacy 默认路径逐字段不变（T5 golden 945 项未更新）。
  `buildLyricNodes` 新增可选 `centerOf` 参数，只由 external 路径传入。
  **⚠ 已被 T9c.P 裁决 D2 取代（2026-10-06，`1e7fb1c`）**：上式把「x 为左缘」误当成数字中心再减半宽，而 CSS 又按 middle
  绘制，导致歌词被双重居中、视觉偏左。现行合同见「M2.5 T9c.P 实际状态」：systemized 有目标音节 `text.x = node.x`、SVG `middle`。
- **诊断（H）**：`composed.diagnostics`（已含 renderScore / T1 / T2 / T3）→ T6 chord → voice layouts（group 顺序、组内
  `voiceIds` 顺序），只拼接、不重排、不去重、不重复合并 renderScore。
- **TAB / 简谱 meter**：两者都传文档 `meter`（beam 分组）；Staff 传整份 `score`。
- **守卫（J）**：三个 voice layout 入口只允许 `composeLayout.ts` 值导入，且各**恰好调用 1 次**（防止以后在测量趟再调一次、
  重开双布局循环）；`verticalLayout.ts` 不 import 任何记谱目录；`verticalDemand.ts` 只经 `jianpuVerticalDemand` /
  `tabVerticalDemand` 取层高；两个 helper 不得 import 各自的 layout 入口；`layoutTab` / `layoutJianpu` 默认路径真正使用
  迁出的 `extraSystemHeight` / `lyricBandHeight`。
- 文件：`composeLayout.ts` 195、`verticalLayout.ts` 116、`verticalDemand.ts` 98、`jianpuVerticalDemand.ts` 61、
  `tabVerticalDemand.ts` 49 行；测试 `system.composeLayout.test.ts` 244 / `.lyrics.test.ts` 150 / `.helpers.ts` 69、
  `system.verticalLayout.test.ts` 176 行。**文件规则**：自 T8 起新增或实质修改的 source / test 文件 ≤ 350 行；
  **`architecture.test.ts`（913 行）为历史冻结超长文件**，T8 守卫按豁免保留，**T9a / T9b / T9c 及以后任何新 architecture
  守卫不得再追加到该文件，必须新建 `architecture.<stage>.test.ts`**。
- 验证：typecheck；Vitest **95 files / 6710 pass**；fixture-report 105/105；corpus-test 11/11；T3 / T3.5 / T4 / T5 / T6
  baseline（5 files / 110）全绿。独立只读 review 无 CRITICAL / HIGH（MEDIUM：tier 3 精度不可证明 → 改为分级契约 + 合成
  用例；LOW：右界未吸附、测试 `as`、不可达兜底、守卫只验 ≥1、测试超 350 行、TAB 分 system 补高测试不足——均按裁决修复）。
  独立 worktree 变异 **60/60 杀死、0 等价**（含右界不吸附 / 向下吸附、缺失需求兜底 0、只平移一半路径、overlay 不随
  measure rebase、fallback 计入 gap、renderScore 诊断重复合并等）；主工作区 hash 零漂移。真实语料 11 文件 × 4 宽 ×
  screen/page 共 88 次运行：0 抛错，6232 measure 逐位还原，2368 overlay（shared 1952 / tier 3 416）全在误差界内，box 全部
  包住和弦墨迹；随机右溢出探针 20000 例 0 违反。
- **T9 集成前提（必须遵守）**：
  - **T9b chordSymbol**：systemized renderer 必须 suppress **全部** voice-local chordSymbol glyph（不是只 suppress 保留下来
    的 overlay anchor；被跨声部去重的同名事件也有 primary 节点）；layout nodes 保留，不改 voice layout。
  - **T9b 歌词溢出**：systemized 歌词居中后可能横向越过 system box（box 只含 T4 geometry + T6 chord ink；歌词墨迹要在
    external Jianpu layout 后才知道，纳入会重开 layout → box → layout 循环）；T9b / PageModel 联调时检查
    overflow-visible / clipping 策略。
  - **Staff**：仍是 tier 1，音符 x 由 VexFlow Formatter 决定，与 overlay x 不保证逐音一致。
  - **Chord**：T9 调 `layoutChord` 保持 `width = SYSTEM_METRICS.chordDiagramWidth`、`showFinger = score.showFinger`，
    不重新查表 / 去重 / 碰撞；overlay y 是块顶。

**M2.5 T9a 实际状态（2026-10-05，`49b0e11`，CI run 37312875513 三平台全绿；T9b 已于 `9eb5722` 完成）**：
- 范围：`PageComposedSystemLayout { target:'page' }` → `PageModel` 的纯数据 system → page 分配。contracts / metrics /
  diagnostics 与冻结的 `architecture.test.ts` 零改动；不接 renderer、不做打印 UI。一个代码提交（3 个新增文件）。用户
  裁决 A–N + 修复轮裁决（2026-10-05，冻结方案顶部修订记录、§Q6.6、§Q7.4 守卫 5、§D 已同步）。
- **API**：`pageModel(input, spec = SYSTEM_METRICS.page) → PageModelResult { model: PageModel, diagnostics }`（非 contract
  包装，**不修改现有 `PageModel` contract**；`model.pageSpec` 只要求值等于输入 spec）。
- **页面 box**：header / content / footer 都在左右边距内、等宽，header 贴上边距，content 紧接 header，footer 紧接 content、
  其下是下边距；首页与续页唯一差别是 header 高。默认首页 header (56,56,682,160) / content (56,216,682,827) /
  footer (56,1043,682,24)；续页 header (56,56,682,24) / content (56,80,682,963)。
- **分页**：只看输入顺序与 `box.height`，**完全不使用 `box.origin.x / y` 或 width**。页首无 gap、system 之间一个
  `systemGap`、页尾无 gap、翻页不继承 gap，放得下用 `≤`；**零高 fallback-only system 仍作为 system 参与 gap 语义**。
  `systemIndices` 保留原 `ScoreSystemLayout.index`，`PageLayout.index` 连续 0-based；空 system 输入 → `pages = []`。
- **overflow**：按 system **实际所在页**的内容高判断（`>` 才算，相等不算）；overflow system 独占并封页、不拆、不缩放，
  其后的 system 一律开新页（不另设判断：overflow 页 `used > capacity`，gap 与后续 height 均 ≥ 0，数学上必然放不下）；
  全谱第一个 system 若对首页超高，就直接 page 0 overflow，**不制造空首页**。每个 overflow system 一条
  `system.page-overflow`（warning），anchor 固定取第一层 voice——**只用于定位，不代表该声部造成超高**，措辞中性。
- **校验**：PageSpec 对所有调用都校验（含空输入），非法值 `RangeError`；system `height` 必须 finite 且 ≥ 0，
  `layers.length === 0` 属结构错误（对全部 system 先验，不只在 overflow 时）。`barsPerStaffHint` 在 M2.5 中字段缺席。
- **诊断**：page diagnostics 只含 T9a 自己的诊断；**最终 page-path 汇合顺序 = `scoreLayout.diagnostics → page
  diagnostics`**（id 键为 anchor + code，page-overflow 不与 T8 诊断撞 id）。M2.5 中只有测试走 page 路径，M5 再接入。
- **调用方前置条件**：compose 时 page policy 的 `contentWidth` 必须等于 PageSpec 内容宽；PageModel 无法反查，也不用
  `box.width` 校验（T8 box 合法地含和弦墨迹）。T8 产物可经属性收窄直接喂入（`if (c.target === 'page')
  pageModel({ target: c.target, systems: c.systems })`，无需 `as`）。
- **守卫**：`architecture.test.ts` 继续冻结（T0 守卫 5 照常检查已存在的 `pageModel.ts`）；**守卫 5「文件不存在时允许
  空跑」的到期提醒由 `architecture.t9a.test.ts` 的存在性断言正式承接**。t9a 守卫自带最小本地 helper：import 白名单、
  屏幕侧概念（`availableWidth` / `zoom` 不设词边界，含 `getAvailableWidth` / `maxZoom`；`ResizeObserver`、`scoreView`、
  `SCORE_VIEW`、`computeAvailableWidthUnits`）与抽样 DOM 入口禁用、正向依赖 `SYSTEM_METRICS` 与诊断 helper，均带
  反例；已知限制（接受）：正则级去注释遇字符串里的 `//` 可能误删同行代码。**T9b / T9c 的新守卫仍另建
  `architecture.<stage>.test.ts`**。
- 文件：`pageModel.ts` 157 行（预算 180）、`system.pageModel.test.ts` 320、`architecture.t9a.test.ts` 148。
- 验证：typecheck；Vitest **97 files / 6872 pass**；fixture-report 105/105；corpus-test 11/11；T3–T8 baseline 254 条
  全绿。独立只读 review 无 CRITICAL / HIGH（MEDIUM：anchor 测试分不清首层 / 最高层；LOW：续页内容高 = 0、自定义
  spec 只验 box、守卫词边界与注释、import 顺序、压缩字面量——均按裁决修复；冗余的 `!current.overflow` 已删除）。
  独立 worktree mutation 48 个：**47 non-equivalent mutants killed；1 equivalent mutant：width/height `<= 0` → `< 0`**
  （被内容宽高校验蕴含；直接的 width/height 正值检查是刻意保留的公开输入校验合同）；类型放宽（接受 screen 产物）由
  tsc 杀死。主工作区 hash 零漂移。真实语料 PageModel 探针（只作验证证据，不做 page-count golden）：默认 PageSpec
  11 文件共 34 页、0 overflow，每页 1–9 个 system；窄高合成 spec 88 页、3 overflow，index 一一对应、无超容量页、
  重复运行一致。
- 流程备注：本阶段起禁止 `npx` / `npm exec` / `pnpm dlx` 等隐式下载；typecheck / 测试走 `npm run` 脚本，scratch 探针用
  `node --import tsx`。

**M2.5 T9b 实际状态（2026-10-05，`9eb5722`，CI run 37325626662 三平台全绿；Staff 纵向墨迹越界已由 T9b.S 于 `17efec3` 解决）**：
- 范围：**renderer system 化**——renderer 正式从声部级路径切到 `composeScoreLayout(screen) → system DOM`。不接 PageModel UI、
  不实现 Staff tier 2、不改 Domain / parser / serializer；冻结的 `architecture.test.ts` 零改动。一个代码提交（17 项：6 改、
  3 删、8 新）。用户裁决 A–P + 补充裁决 1–8 + 修复轮裁决（2026-10-05，冻结方案顶部修订记录与 §D 已同步）。
- **管线**：`ScoreView` 唯一编排入口 `composeScoreLayout(renderScore, index, MEASURER, { kind: 'screen', availableWidth })`
  → `buildScoreRender`（`components/notation/systemRender.ts`，纯组装）→ `SystemView`（每个 system 一个
  `section.score-system[data-system-index]`）。**旧 `voiceRender.ts` / `StaffVoiceView.tsx` 已删除**；`computeAvailableWidthUnits`
  迁入 `systemRender.ts`，公式不变（`cssWidth / (cssPixelsPerUnitAtZoom1 × zoom)`）。方案 §D 写的 feature flag 从未落地，
  没有双轨。
- **切片（`systemSlices.ts`）**：简谱 / TAB / Staff 全部按 system 切片。简谱 / TAB 在 layout 副本上按 `systemIndex` 过滤后调用
  **不改动的** toSvg，只把根 viewBox 换成声部 layout 自己的层 box（= system box 左上 + 层 top）；简谱 tuplet 按括号 y 归属、
  `L:` 标记按事件归属（不唯一 → `RangeError`），头部 labels 非空 → `RangeError`；Staff 一个 `(system, voice)` 一个 VexFlow
  host，`renderStaff(host, StaffSystemSlice)`，stave 平移到层内坐标，拍号沿用「整份 StaffLayout 第一条带拍号的 stave」。
- **chordSymbol**：全部声部内 chordSymbol（含被跨声部去重、tier 3、降级的）**只在 renderer 可见层抑制**（唯一判断
  `kind !== 'chordSymbol'`，三个切片构造各调用一次），layout nodes 保留，C1 契约不变。adapter 中处理 chordSymbol 的分支与
  `.vf-staff-chord-symbol` 样式保留，在 systemized 路径下不会触发。
- **和弦 overlay**：直接使用 T6 / T8 冻结的 `shapeIndex / x / y / anchor`——带图 = `layoutChord(chordShapes[shapeIndex],
  width = chordDiagramWidth, showFinger = score.showFinger)` 的子节点放进 `translate(x − 54, y)`；只画名 = 以 x 居中、基线
  `y + CHORD_METRICS.nameY`、字号写入 SVG 属性。renderer **不重新查表、不重做碰撞**；每块只有一个 `data-anchor-key`
  （chordSymbol 的 event anchor），`chordToSvg` 内部零 anchor 有回归测试。
- **横向（J4，正式设计）**：动态 `leftGutter = max(0, −system.box.origin.x…)`，每个 system `leftOffset = leftGutter +
  origin.x ≥ 0`，所有 system 的音乐 x = 0 对齐，和弦左墨迹不进入负滚动坐标（zoom 300% 也能横向滚动看全）。只要有行首和弦
  图向左伸出，排满整行的 system 会向右多出约 `leftGutter × zoom` 像素、可能出现横向滚动——**这是接受的取舍，不固定预留 54u**。
  `ResizeObserver` 观察 `min-width: 0` 的 `.score-systems` 内容宽，子内容溢出不反馈到 `availableWidth`。
- **纵向**：system 之间的 `systemGap` 只由 `.score-systems` 的 row-gap 放一次（不读 `box.origin.y`），层按 T8 的 top / height
  绝对定位。
- **fallback**：提示从 `renderScore.voices`（`!isKnownVoiceStyle`）**全量**生成，文档顺序、每声部一项——没有正文且单独成组
  （不产出 system）的 fallback 声部不再消失；system 内保留高 0 的层身份（带 voice anchor，高亮时不画 0 高描边）。
- **CSS**：Staff system SVG 及其祖先（host / 层 / system）`overflow: visible`，越界墨迹不被裁剪；overlay 叠在各层之上，只有
  和弦组接收点击；画布不再按 `max-width: 100%` 等比缩小（zoom 只走 px 换算）。
- **诊断**：`scoreLayout.diagnostics`（已含 renderScore / T1–T3 / T6 / 各声部）→ 页眉诊断，不再额外合并 `renderScore.diagnostics`；
  按 id 去重只是兜底。高亮 effect 依赖 `[selectedAnchorKey, scoreRender, renderGeneration]`，每个 Staff 切片画完都调用 `onRendered`。
- **已知风险 / 债务**：
  - **当前没有 ErrorBoundary**：结构不变量破坏时抛出的 `RangeError`（T5 / T8 / T9b 的设计是遇异常即抛、绝不回退）可能让
    `ScoreView` 整体渲染失败（白屏）。留给后续 renderer robustness 任务：增加用户可见的错误边界，**不吞异常**。
  - **T9c 封板前裁决项（不是普通 INFO）——Staff 纵向墨迹越界**：T8 给 Staff 层固定 96u 高（Staff 额外高度恒为 0），而真实可见
    墨迹（多条加线、低位延音线等）会明显越出 96u 层框。T9b 让墨迹不被裁剪后，它会**侵入相邻 system 的区域**（合成谱实测墨迹
    范围约 −118 到 233，层高 96）。M2.5 要为后续 selection / editing 提供可信的最终几何，必须在 M2.5 封板前裁决：
    **A** 接受 Staff tier 1 视觉越界，M3 继续以层 box 为交互边界；**B** 在 M2.5 封板前插入小阶段补 Staff vertical demand
    （用户当前倾向 B）。→ **已裁决 B，由 T9b.S（`17efec3`）解决**，见下方「M2.5 T9b.S 实际状态」。（后续浏览器逐元素实测表明，
    上述 −118 到 233 含 Bravura 字形文本行盒等放大，真实墨迹例如 C8 顶到 −63、C2 底到 157，越界仍然成立。）
- **守卫**：新建 `tests/unit/notation/architecture.t9b.test.ts`（自带本地 helper，`architecture.test.ts` 继续冻结）：renderer
  全体不得值导入 / 调用声部 layout 与 T4–T9a planner（`import type` 放行），`composeScoreLayout` 只有 ScoreView 值导入；
  旧路径文件与开关不存在；ScoreView 接线（screen policy、zoom 进入可用宽度、row-gap 只消费一次 systemGap、诊断公式、高亮
  依赖含 `renderGeneration`）；components 不 import vexflow；adapter 不碰 TickContext / x 覆写 / preFormat（不做 Staff tier 2）；
  SystemView 不读 `box.origin`；chordSymbol 只在 `systemSlices.ts` 判断；关键 CSS（overflow / overlay 叠放 / 高亮规则）。
  每条都带反例。
- 文件：`systemRender.ts` 152、`systemSlices.ts` 159、`SystemView.tsx` 58、`StaffSystemView.tsx` 56、`staffSystemSlice.ts` 30、
  `ScoreView.tsx` 176、`renderStaff.ts` 334 行；测试 `systemRender.test.ts` 193、`systemSlices.test.ts` 317、
  `architecture.t9b.test.ts` 252 行，全部 ≤ 350。
- 验证：typecheck；Vitest **99 files / 6927 pass**；fixture-report 105/105；corpus-test 11/11；T3–T9a baseline 401 条；
  render matrix 1215 条，全部通过。独立只读 review 无 CRITICAL / HIGH（7 条 MEDIUM、10 条 LOW 按裁决修复或记录）。独立 worktree
  mutation **47/47 杀死**（首轮唯一存活「Staff x 不做平移」是夹具 origin.x 恰为 0 的测试缺口，补用例后杀死）；主工作区 hash 零漂移。
  真实语料组装探针（11 文件 × 2 宽）所有不变量 0 违反（只作验证证据，**不做 page / system 数的永久 golden**）。
  Electron 渲染进程 smoke（合成谱面）：system DOM、systemGap 只一次、音乐起点对齐、overlay 点击命中 event anchor、chordSymbol
  不重复、多 system Staff 无重复 / 残留 SVG、空单独成组 fallback 提示存在、zoom 50 / 100 / 150 / 300（容器宽恒定无反馈循环、
  300% 横向滚动可见最左和弦）、resize 窄→宽→窄稳定、事件 / 和弦 / 诊断 / fallback 高亮、Staff 重绘后高亮恢复、Staff 越界墨迹
  不被裁剪、控制台无错误。
- 流程备注：实现阶段删除文件只用 `rm`（曾误用 `git rm --cached` 并立即 `git restore --staged` 撤回）；全程禁止 `npx` /
  `npm exec` / `pnpm dlx`，scratch 探针用 `node --import tsx`。

**M2.5 T9b.S 实际状态（2026-10-06，`17efec3`，CI run 37339645866 三平台全绿；T9b 与 T9c 之间插入的 pre-seal 阶段）**：
- **为何插入**：T8 给 Staff 层固定 96u（Staff 额外高度恒为 0），T9b 让 Staff 墨迹不被裁剪后，真实可见墨迹（高 / 低音加线、
  符干、升降号、附点、延音线）会越出层框并侵入相邻 system。M2.5 要为 selection / editing 提供可信的最终几何，用户裁决**不**
  把它记成债务后封板，而是在 T9c 前插入本阶段，让 Staff 纵向需求真实反映可见谱面。不做 Staff tier 2（横向对齐）。
- **线距真源（裁决 M1）**：`STAFF_METRICS.lineGap` 8 → **10**，是 Muse Next 五线谱线距的**唯一产品几何真源**；VexFlow 只消费它
  （`renderStaff` 显式传 `spacingBetweenLinesPx = lineGap`、`spaceAboveStaffLn = staffTopOffset / lineGap`，不再读
  `VexFlow.STAVE_LINE_DISTANCE` 定义几何）。基础层 96 = 上方余量 32 + 谱表跨度 4 × 10 = 40 + 下方余量 24。同步后的预期变化
  （不是债务）：自绘 tuplet 括号离第一线 16 → 20、腿长 4 → 5、最小跨度 8 → 10。
- **需求模型**：每个 `(voiceId, systemIndex)` 独立计算（一个声部的极端音不抬高别的声部或别的行），
  `height = 96 + topExtra + bottomExtra`；上方越界时 stave 通过 `topInset`（= 该行 `topExtra`）整体下移。音高位置
  `p = 音级 − 谱号第五线音级`（treble E4 / bass G2 / alto F3 / tenor D3），符头中心 `y = (8 − p) × lineGap / 2`（相对第一线）；
  每个音高的上 / 下包络取符头半高、升降号、附点、tie 端点包络的最大值；符干方向按「离中线最远的音决定，平局向下」，长 35，
  超八度延长到中线后再加 32 / 64 / 128 分的 flag 延长，breve / whole 无符干；`topExtra = max(0, padding − (32 + 墨迹顶))`、
  `bottomExtra = max(0, 32 + 墨迹底 + padding − 96)`。本行没有本声部 measure 的 absent 行保持 96、inset 0。全部尺寸取自
  `STAFF_METRICS.verticalInk` / `tieVerticalPadding`（按浏览器实测标定，取值 ≥ 实测）。
- **纳入 containment 的墨迹（裁决 I）**：note / chord 音高、加线（由符头包络覆盖）、符干与短时值符干延长、升降号、附点（**上下
  双向**保守包络 7，覆盖 VexFlow 在相邻音和弦里把附点下移的情形）、tie（端点保守包络 13，不复制 StaveTie 曲线：Domain
  memberIndex 能唯一定位 pitch 时只扩该音，否则整事件扩张；同一事件多条 tie 取并集；unresolved 只计源端）。**不宣称**完整复制
  VexFlow SVG bbox；谱号 / 调号 / 拍号、休止、自绘 tuplet 括号、占位文本按已验证的基础余量处理或记为债务（见下）。
- **复用而不重新解释**：`staff/staffVerticalDemand.ts` 只经 `planStaffNode`（事件语义，占位 / 休止 / 和弦符号不计音高墨迹）、
  `resolveStaffClef`（新 `staff/staffClef.ts`，谱号三态规则的唯一实现，纯、不发诊断；`layoutStaff` 按 status 发原有诊断，文本逐字
  不变）、`resolveVoiceRelations`（tie 端点）取事实；不 import 渲染器 / VexFlow / `layoutStaff` / `system/**`。没有
  renderer → notation 的反馈环，没有二次 compose，每个 voice layout 仍恰好调用一次。
- **数据流与 contracts**：`composeLayout` 以 dependency injection 把绑定 `DomainIndex` 的 `staffLayerDemands` 作为
  `StaffDemandSource` 传给 `planVoiceLayers`——这是为了遵守冻结的 `architecture.test.ts` 对 `verticalDemand.ts` 的 import 边界
  （只允许简谱 / TAB 两个 helper），用户裁决原本允许给 `planVoiceLayers` 加 `DomainIndex` 参数。`VoicePlan.heights` 仍是最终层高的
  唯一真源，Staff 另带内部 `staffTopInsets`；`StaffContext.external.topInsets` 为**必填**结构不变量：键集合必须恰为 systems、值有限
  且 ≥ 0、层高 ≥ 96 且 `topInset + 96 ≤ 层高`，任一不满足直接 `RangeError`（不 clamp、不回退 0）；`layoutStaff` 只消费不重算，
  external 路径 `StaffStaveSpec.y = 层 origin y + topInset`，切片原有的 y 平移自然得到 topInset。**`VoiceLayerLayout`、
  `system/contracts.ts`、`StaffLayout`、PageModel 均零修改**（PageModel 通过 `box.height` 自然感知更高的 system）。
- **legacy 默认路径**：`layoutStaff` 不带 external 的 M2 默认路径仍固定 96（裁决 M4），本阶段**没有**重做其动态纵向 restack；
  动态高度只存在于 M2.5 systemized external 路径。
- **renderer**：除线距显式接 `STAFF_METRICS` 外不重算纵向需求；占位 / 段末文本 tickable 的热区改为**基础 Staff box**
  （`staffBaseHitBand`：第一线上方 `staffTopOffset` 起、高 `systemHeight`，动态内缩下即层内 `[topInset, topInset + 96]`），不再用
  `lineGap × 3` 推导。
- **守卫**：新建 `tests/unit/notation/architecture.t9bs.test.ts`（`architecture.test.ts` 继续冻结）：helper 依赖边界与真正复用、
  尺寸只取 metrics、谱号缺省值 / 完整已知集合只在 `staffClef.ts`、compose 唯一调用 helper 并把 topInsets 交给 layoutStaff、
  layoutStaff 全仓只由 composeLayout 调用、topInset 不得 `?? 0` / `|| 0` / 三元回退、renderer 不引用纵向需求与音高语义、
  线距与热区写法、PageModel 无记谱依赖、无 tier 2，均带反例。已知限制：正则级源码守卫可被 `.5` 字面量、复杂解构、`includes`
  变体、别名 import / 运行时二次调用绕过，由 mutation 与 review 兜底。
- **已知债务 / 限制**：
  - **L-7（Staff renderer polish / robustness 债务）**：占位文本（TextNote，line 9）仍在基础 96 内，但当前字体下底部余量 **< 1u**；
    T9b.S **不**宣称包住任意 TextNote 字体 bbox。
  - 自绘 tuplet 括号固定在第一线上方，与高音可能视觉碰撞（不跨 system），属 polish。
  - 升降号 / 附点 / tie / 符尾延长的包络常量按浏览器实测标定，node 环境无字形度量，未做自动化字形对照（结构几何——符头 y、
    符干方向与末端、线距——有 node 下的 VexFlow 对照测试）。
  - tie 合并里「已是整事件就保持」的分支在解析器可达输入上与原实现等价（解析器总是先发成员端点、后发整事件端点），mutation
    无法区分，属等价变异。
- 文件：`staff/staffVerticalDemand.ts` 195、`staff/staffClef.ts` 51、`layoutStaff.ts` 340、`renderStaff.ts` 344、
  `verticalDemand.ts` 126、`composeLayout.ts` 199 行；测试 `staff.verticalDemand.test.ts` 245、`system.composeLayout.staff.test.ts`
  174、`architecture.t9bs.test.ts` 256、`renderer/staffVerticalParity.test.ts` 93 行，全部 ≤ 350。
- 验证（**本阶段验证记录，不是长期 golden**）：typecheck；Vitest **103 files / 7126 pass**；fixture-report 105/105；corpus-test
  11/11；T3–T9b baseline 401 条；render matrix 1215 条，全部通过。node 下 VexFlow 结构对照（符头 y、符干方向与末端、线距、热区）
  通过；浏览器逐元素实测墨迹被包络覆盖 **50/50**（含相邻音附点和弦），最大富余 3.2u。独立只读 review 无 CRITICAL / HIGH
  （3 条 MEDIUM 补测试、7 条 LOW 按裁决修复或记债）；独立 worktree mutation **46/46 杀死**（均为断言失败），主工作区 hash 零漂移。
  真实语料组装探针（11 文件 × 3 种版式）不变量 0 违反；本次观测中只有一个语料含 Staff、少数行轻微扩高、分页总数不变——这些
  数值随语料与参数变化，**不得**写成永久 golden。Electron 渲染进程 smoke（合成谱，100% / 125%）：极高 / 极低音、附点相邻音
  和弦、跨行 resolved tie（两行都扩高）、unresolved tie（只扩源端）、占位热区真实点击命中、逐层墨迹都在层框内、相邻 system
  墨迹零重叠、viewBox 高 = 层高、控制台 0 error。
- 流程备注：tie 写法与时值写法先用 scratch 探针确认解析结果再写用例（例如和弦时值需写在成员上 `[G/8c'/8]`）；VexFlow 浏览器
  实测使用 scratchpad 中的本地 VexFlow 5.0.0 副本，不发起下载；全程禁止 `npx` / `npm exec` / `pnpm dlx`。

**M2.5 T9c.P 实际状态（2026-10-06，`1e7fb1c`，CI run 37359560191 三平台全绿；T9c Stage A 中断后插入的补丁）**：
- 动因：T9c Stage A 的 final Electron smoke 在 300% + 900px 下发现，34 字符的行首歌词左端越过 `.page-stage` 滚动原点、不可达，
  Stage A 因此中断（**Stage A 的 gate / smoke 结果不得作为最终 seal 证据**）。根因有两层：已知设计债务（歌词不进
  `ScoreSystemLayout.box`），以及此前未识别的实现 bug（简谱 x 语义双轨：数字以 `text-anchor: middle` 绘制、x 即视觉中心，
  而 T8 systemized 歌词按 `node.x + glyphWidth/2 − 宽/2` 求出「左缘」后又被 CSS 当中心绘制，结果双重居中、偏左）。
- **D1 x 合同**：`JianpuNode.x` = 列 / onset anchor，**不是**统一的 bbox 左缘；对 note / rest / chord-member（middle 绘制的主
  字形）它同时是视觉中心；文本类节点以 x 为左缘按 `start` 绘制；grace 有整体偏移且不作 tie/slur 端点。
- **D2 歌词**：有目标音节 `text.x` = 目标中心、SVG 显式 `text-anchor="middle"`（systemized 中心 = `node.x`，默认路径 = 列 x，
  二者数值相同）；target-missing 音节 `text.x` = 顺排左缘、显式 `start`；删除 CSS `.jianpu-lyric` 的统一居中。tail 游标按每个
  音节**实际解析出的 center** 推进：有 center（systemized 居中歌词）→ 右缘 `x + 宽/2`；否则保持历史 `x + 宽`；再加
  `lyricSyllableGap`。没有新增 mode 参数。**取代 T8 裁决 D** 的 `node.x + glyphWidth/2 − 音节宽/2`。
- **D3 弧线端点**：`ArcEndpointX` 策略由 `layoutJianpu` 按路径显式选择、经 `relationLayout` 传入 `buildArcSegments`
  （形参 `endpointX`，必填）：systemized = `node.x`（`anchorArcEndpointX`）；legacy 默认路径保留历史 `x + glyphWidth/2`
  （`legacyArcEndpointX`）。`jianpuArcs.ts` 不依赖 system / external。续行 clamp（x1 ≤ x2、不越出本段 system box）不变。
- **legacy 默认路径**：弧线与 tail 行为全部保留，T5 default golden **945 项零漂移**（`t5-default-layout.sha256.json` 未更新）。
  生产里 `layoutJianpu` 的唯一调用方 `composeLayout.ts` 总是传 external，默认路径只在测试 / golden 中出现。注意 golden 只覆盖
  layout 字段；默认路径的 SVG 绘制有一处变化——无目标歌词由 CSS `middle` 改为显式 `start`；有目标歌词仍以列 x 居中，观感不变。
- **D4 screen 全局左留白**：`buildScoreRender` 的 J4 `leftGutter = max(0, −system.box.origin.x…, −简谱歌词左墨迹…)`
  （有目标 `x − 宽/2`、无目标 `x`，用同一个 `TextMeasurer`），`leftOffset = leftGutter + origin.x` 公式不变；只做 extent 测量，
  **不反馈 compose / layout**、不改换行。无简谱或无歌词时与 T9b 结果完全相同。**`ScoreSystemLayout.box` 与 PageModel 均未改动**
  （PageModel 消费 systemized layout；PageModel 代码及其分页输入——system box / 高度——不变；Print UI 仍未实现）。
- 新守卫 `architecture.t9cp.test.ts`：能命中歌词 `<text>` 的 CSS 规则（含 `.jianpu-lyric-*` 后缀类、`-group` 后代、简谱容器下
  的裸 `text`）不得指定 `text-anchor`；`lyricToSvg` 显式按 `aligned` 写 anchor；全仓 `glyphWidth / 2` 只剩 legacy 弧线端点一处；
  renderer 对 jianpu layout 只做 type import，组装层不回调 compose，`src/notation/**` 不依赖 renderer、不出现 `leftGutter`，
  `pageModel.ts` 不涉及歌词 / 测量。
- **不在本补丁解决**：极长 aligned 歌词与相邻歌词碰撞（renderer / engraving polish，B 类）；measure demand 因歌词扩宽；
  换行变化；PageModel 的歌词墨迹；普通数字约 5u 的左侧视觉 overhang。
- **低优先债务（已知遗留）**：
  - 三个未改动源码文件仍有「x = 数字左边界」旧注释：`layout/metrics/jianpu.ts`、`jianpu/jianpuGlyphBuilders.ts`（L: 标记）、
    `jianpu/jianpuSlotWidths.ts`；
  - tuplet 括号（`x1: first.x`、`x2: last.x + last.width`）与续行内容边界（`jianpuArcs.ts` 的 `left: node.x`）仍沿用「x 是左缘」假设（改动前已有）；
  - 跨 `w:` 行的歌词 tail 游标直接覆盖、不取 max，可能回退，属 lyric collision 范畴；
  - `jianpu.arcs.test.ts` 有测试标题仍写「两端精确等于各自的字形中心」，现应称历史端点。
- 文件：本阶段 12 文件（9 改 + 3 新测试 `architecture.t9cp` / `jianpu.lyricAnchor` / `systemRender.lyricGutter`），经用户裁决作为
  「> 10 文件先拆分」的显式例外；`jianpuSections.ts` 349 行已贴近 350 上限，下次改动须先拆。
- 验证（**本阶段验证记录，不是长期 golden**）：typecheck；Vitest **108 files / 7163 pass**；fixture-report 105/105；corpus-test
  11/11；T3–T9c baseline 483 条；render matrix 1215 条；architecture 6 files / 702 条；t5.defaultRegression 945 项零漂移。真实语料
  gutter 探针（11 文件 × 3 宽度）0 违例，观测中没有语料的留白由歌词决定。Electron 原复现场景（100 / 50 / 300%、300% + 900px、
  多 system 行首长歌词、无目标音节、窄 → 宽 → 窄）：歌词 anchor 误差 ≤ 0.06u、`scrollLeft = 0` 时无墨迹落入负坐标、和弦左墨迹
  完整、音乐 x = 0 跨 system 对齐、无反馈环、console 0 error；相邻歌词仍可能碰撞（已知，不修）。独立只读 review 无 blocker，
  应修注释与建议项已处理；独立 worktree mutation **10/10 杀死**（均为断言失败），主工作区 hash 零漂移；`/check` 无新发现。
- **T9c 状态（T9c.P 补丁阶段封板快照，非 M2.5 final seal；T9c.P sealed ≠ M2.5 sealed）**：A0 seal coverage hardening 已提交（`2c2634c`）；当时 Stage A 为 NOT COMPLETE——必须从
  新 HEAD 重新执行 final validation（gate、corpus probe、Electron smoke），不能沿用被中断的那次 Stage A 作为最终 seal 证据。
  → final validation 已于同日在 `42fb4df` 上本地重新完成，见下一节「M2.5 T9c Stage A 实际状态」。
  术语：**Stage A** = final validation + 6 文件 docs sync（README、CHANGELOG、HANDOFF、`docs/M2.5_SYSTEM_LAYOUT_PLAN.md`、
  `docs/UI_DESIGN_BRIEF.md`、`docs/VALIDATION.md`）+ CI（Stage A 的 CI 结果由 Stage B 记录，已记录：docs `9a1fd5d` / run 37452773013）；**Stage B** = 记录 Stage A commit / CI 并完成 M2.5 final seal 的独立 commit；**A0** = Stage A 之前的
  seal coverage hardening 测试加固。

**M2.5 T9c Stage A 实际状态（2026-10-06，✅ COMPLETE：validation base `42fb4df`，docs `9a1fd5d`，CI run 37452773013 三平台全绿）**：
- 范围：不开发新功能、不改 `src/**` / `tests/**`；在 T9c.P 之后的 HEAD 上**重新实际运行**全部验证，并把最终状态同步到六个文档
  （README、CHANGELOG、HANDOFF、`docs/M2.5_SYSTEM_LAYOUT_PLAN.md`、`docs/UI_DESIGN_BRIEF.md`、`docs/VALIDATION.md`）。
  被 T9c.P 打断的第一次 Stage A 不作为证据。
- 验证结果（**本次运行的快照，不是 golden**；完整记录见 `docs/VALIDATION.md`「2026-10-06 — M2.5 T9c final validation」）：
  typecheck；Vitest **108 files / 7163 pass**；fixture-report 105/105（L2 pinned known limitation 1、unexpected 0）；
  corpus-test 11/11（GB18030 encoding composition 10/10）；T3–T9c baseline 12 files / 483；render matrix 1215；architecture
  6 files / 702；T5 默认路径 golden 945/945 零漂移。全部原始退出码 0。真实语料 production-pipeline probe（11 语料 × screen 960 /
  screen 300 / page）0 违例，含 T9c.P 歌词可达性；跨进程确定性 319 项逐字段哈希差异 0；PageModel 真实语料 34 页、overflow 0，
  合成 exact-fit / 超高独占 / overflow 锚点正确；Electron 冒烟 25 项通过、console 0 error。
- **CI 与本地证据的边界**：GitHub CI（三平台）只跑 `npm ci` / `npm run typecheck` / `npm test` / `npm run jcx:fixture-report`；
  corpus-test、真实语料 probe、Electron 冒烟都是**本地** final validation 证据（真实语料被 `.gitignore` 排除），不在 CI 中运行，
  也不作为 CI fixture / golden。
- **R1 final amendment（post-freeze，取代方案 §Q7.2 的单一测试文件要求）**：方案原要求新增单一的
  `tests/unit/notation/system.matrix.test.ts`；该文件**不创建**（historical superseded requirement）。最终证据结构为：
  - synthetic contract evidence 由各阶段已有测试共同承担：`tests/unit/notation/system.*`（分组、小节对齐、时间轴、需求、
    两端对齐、组装、和弦 overlay、纵向组装、PageModel 等）、`tests/unit/renderer/*`（systemRender / systemSlices /
    lyricGutter / Staff 纵向一致性）、`architecture.*` 守卫、`render.matrix.test.ts`；
  - real corpus evidence 由 T9c production-pipeline probe 承担：11 语料 × wide / narrow / page × 确定性；真实语料被 git 忽略，
    因此不作为 GitHub CI 的 fixture 或 golden。
- **R4 final amendment（post-freeze，取代方案 §Q1.4「本期 bracket 画方括号」）**：`bracket=N` 的**分组语义已实现**——
  `Voice.bracket` → grouping evidence → `SystemGroup` → 同一 group 的声部进入同一 system → 共享 system 几何；**左侧方括号连接
  符号未在 M2.5 渲染**，推迟到 post-M2.5 renderer enhancement。不能写成「bracket 未实现」，也不能写成「bracket 已完整渲染」。
  `brace` / `staves` 仍不参与分组，继续发 `system.connector-not-modeled`。
- **P1-3 最终口径**（不扩大、不缩小）：Meter 不直接决定横向间距；Meter 可以参与按拍的刻印分组（rhythm-aware engraving
  grouping）；刻印产生的字形需求可以反向约束小节最小宽度。
- **T9c.P 合同保持不变**：`JianpuNode.x` = 列 / onset anchor；systemized 有目标歌词 `text.x = node.x`、SVG `middle`；
  target-missing 歌词 x = 左缘、SVG `start`；systemized 弧线端点 `node.x`；legacy 默认路径保留历史弧线 / tail 兼容，T5 golden
  945 项零漂移；screen renderer 的 J4 全局 gutter 同时包含 system / 和弦左墨迹与简谱歌词左墨迹；`ScoreSystemLayout.box` 与
  PageModel 均未因歌词修改；T8 旧公式 `node.x + glyphWidth/2 − 音节宽/2` 已被 T9c.P D2 取代。
- **M2.5 债务分类（统一的 active debt；已解决项已从本表移除，历史记录保留在各阶段段落）**：
  - **A. post-M2.5 enhancement**（需单独立项）：
    1. Staff tier 2：跨声部共享小节内音符 onset x（T5.S 结论 `feasible-with-cost`，no adapter merged）；
    2. Staff header demand calibration（行首调号预留偏小、Staff demand 不含 stave 内部缩进；见 M2 遗留债务总表同名行）；
    3. 小节错位锁存（desync）后的自动恢复（T2.1 本期不自动恢复）；
    4. 含 tuplet 的小节 timing 细化：tuplet 成员实际时值未建模，所在小节降级为 tier 3（voice-local）；
    5. bracket 左侧方括号连接符号（R4）；
    6. TAB 行首竖排「TAB」字样（Brief §2.7.2 目标版式）；
    7. 跨层小节线：小节线贯穿 system 内全部声部层（当前各层各画各的）；
    8. Print / Page renderer 与打印界面（Print Preview / PDF，M5）：PageModel 只是分页数据模型。
  - **B. renderer / engraving polish & robustness**：
    1. 极长有目标歌词与相邻歌词碰撞（不为歌词加宽小节）；
    2. 跨 `w:` 行的歌词 tail 游标直接覆盖、不取 max，可能回退；
    3. Staff 占位文本底部余量 < 1u；
    4. Staff 自绘 tuplet 括号与高音视觉碰撞；
    5. 没有 ErrorBoundary：结构不变量 `RangeError` 可能让 ScoreView 整体白屏（应加用户可见的错误边界，不吞异常）；
    6. 简谱跨 system 的 tuplet 不拆段，按括号 y 归属层 box，归属不唯一时 `RangeError`（`systemSlices.ts`）；
    7. 歌词墨迹不进入 `ScoreSystemLayout.box`：screen 由全局 gutter 保证可达，PageModel 与未来打印不含歌词墨迹；
    8. 简谱组外单个短时值音符仍沿用逐音减时线 `[x, x + beamLength]`（M2 旧样式，以 x 为左缘）；
    9. legacy 默认 layout 路径的兼容差异：保留历史弧线端点 `x + glyphWidth/2` 与歌词 tail `x + 宽`，只在测试与 T5 golden 中使用；
    10. T9c.P 发现的旧 x 假设：tuplet 括号（`x1: first.x`、`x2: last.x + last.width`）、续行内容边界（`jianpuArcs.ts` 的
        `left: node.x`）；
    11. 源码注释 / 测试描述债务（不是运行时 bug）：`layout/metrics/jianpu.ts`、`jianpu/jianpuGlyphBuilders.ts`、
        `jianpu/jianpuSlotWidths.ts` 中「x = 数字左边界」的旧注释；`jianpu.arcs.test.ts` 中「两端精确等于字形中心」的旧标题
        （现应称历史端点）。
  - **C. evidence gaps**（真实语料零样本或证据薄弱，不能当作已覆盖）：
    1. 多个 bracket group 并存：真实语料 0；
    2. 同名 `%%gchord` 重复（和弦名歧义）：真实语料 0；
    3. 和弦符号冲突：真实语料 0；
    4. `brace` / `staves`（connector-not-modeled）：真实语料 0；
    5. `%%barsperstaff`：只有文档证据（DOC-ONLY），未实现其语义（`barsPerStaffHint` 字段缺席）；
    6. 大谱性能：现有语料最大约 23KB / 78 小节，几百小节的大谱未测；
    7. Staff 真实语料稀少：只有 1 份语料含 Staff，真实语料中 Staff topInset > 0 为 0 样本；
    8. Staff 墨迹包络主要由合成谱与浏览器实测标定；
    9. 歌词决定全局 gutter：真实语料 0 样本（由合成单测与 Electron 冒烟覆盖）。
- 补充：M2 遗留债务总表中未划掉的行仍然有效；其中「Staff 行内不做两端对齐、密度校准」在 systemized 路径上已由 M2.5 T4 的
  小节框两端对齐部分覆盖（Staff tier 1），只剩小节内音符密度与跨声部音符对齐（tier 2，见 A.1）。
- **Stage A seal 证据（正式完成）**：T9c Stage A ✅ COMPLETE。final validation 于 2026-10-06 在 validation base `42fb4df` 上本地执行；
  六文档同步提交 docs `9a1fd5d7407b399e92946ce533f709fb9d804345`（`docs: finalize M2.5 validation`）；CI run 37452773013
  attempt 1 completed / success，macOS / Windows / Ubuntu 三个 job 均 success，且 `npm ci` / `npm run typecheck` / `npm test` /
  `npm run jcx:fixture-report` 四步都实际执行成功。注意 `42fb4df` 是 final validation base，`9a1fd5d` 是 Stage A docs / CI seal
  evidence，两者不是同一个提交。
- **M2.5 final seal 条件**：
  1. implementation complete ✅；
  2. T9c final validation ✅；
  3. T9c.P regression ✅；
  4. six-doc final sync ✅；
  5. independent docs review ✅；
  6. Stage A docs commit ✅（`9a1fd5d`）；
  7. Stage A CI 三平台 success ✅（run 37452773013）；
  8. Stage B final seal commit ✅（`30395fe`，`docs: seal M2.5 Score System Layout`）；
  9. Stage B commit CI 三平台 success ✅（run 37457437828 attempt 1，macOS / Windows / Ubuntu 均 success；由 M3.P0 冻结提交补记）。
  **M2.5 = ✅ SEALED（2026-10-06）**。
- 下一阶段：M3 planning 已完成，见下方「M3.P0 实际状态」。

**M3.P0 实际状态（2026-10-07，✅ SEALED：Editor Core 架构冻结方案 `docs/M3_EDITOR_CORE_PLAN.md` v5；`c046260`，CI run 37513609019 三平台 success）**：
- 范围：只产出架构冻结方案与 T0–T9 阶段拆分；未改 `src/**`、`tests/**`、`package.json`、`.github/**`。
- 审查：四轮独立对抗审查（第一轮 1 CRITICAL / 3 HIGH；第二轮 8 HIGH；第三轮 4 HIGH；第四轮 0 HIGH / 6 条 P0 类 MEDIUM）+ v5 多次定点复核；
  冻结时 CRITICAL = 0、HIGH = 0、P0 阻断类 MEDIUM = 0，H-1 已关闭。逐条处理记录见方案 §0.1–§0.3。
- 核心裁决（详见方案 §5、§27）：Exact Source 是编辑 / 持久化唯一权威，每个 `sourceVersion` 的 AST / Domain / DomainIndex 是该版本唯一权威的语义快照；
  可视化命令只产生最小局部 TextPatch；File Codec Boundary 在 main（解码、往返检查、保存前自解码校验、能力授权、sameFile、磁盘指纹、原子写）；
  renderer 只经 `src/formats/jcxParse.ts` parse façade 使用格式层；统一撤销重做；确定性选区保持（补丁变换 + 指纹校验，fail closed）；
  单窗口守卫（同一时刻至多一个 replacement intent，phase 状态机）。serializer / parser / notation / M2.5 既有行为零修改。
- Historical amendments（方案 §3.2，A1–A11）：本节即为 HANDOFF 侧的正式加注入口——§44 的 mutable Domain 写回（A1，Command Architecture 保留）、
  §68 反向回写链（A2，降为历史设计）、§45 永久 NodeId 作为唯一实现（A3）与 incremental update（A4，延期）由方案取代或限定；
  其余 A5–A11 涉及 `docs/TECHNICAL_PLAN.md` §8、`docs/UI_DESIGN_BRIEF.md` H7 / §10.8 / §4.5 / F6、formats 入口组织，以方案 §3.2 为准；UI Brief H6 继续有效。
- 带入 T5 的非阻塞契约事项：`SaveResult { requestId, phase, ok, clean }`，`phase` 标识具体阶段实例（intent 内递增 sequence / generation），
  用于拒绝旧 saving phase 的迟到 `SaveResult`；不阻止 P0 冻结。
- 冻结后规则：不再启动新的 M3.P0 架构审查，不再扩写方案；post-M3 / LOW / robustness debt 保留在方案 §26；
  实现阶段发现的问题按 T0–T9 各阶段 gate 处理，不重新打开 P0。
- 实施进度：T0 ✅ SEALED（见下方「M3 T0 实际状态」）；T1a ✅ SEALED（见下方「M3 T1a 实际状态」）；T1b-1 纯协议层已提交 `104b8e0`、CI run 38040120314 三平台 success（未单独封板，随 T1b 整体封板）；T1b-2a Electron Open IPC 接线已提交 `b198bb1`、CI run 38044009269 三平台 success；T1b-2a′ 原生对话框所有权定点修复已提交 `1bb9755`、CI run 38047444068 三平台 success（见下方「M3 T1b-2a′ 实际状态」）；T1b-2b-1 真实窗口 IPC smoke 代码验收通过（`158114d`，CI run 38148415852 三平台 success，已合并 main `1eb2289`，见下方「M3 T1b-2b-1 实际状态」）；**T1b：Seal candidate**（2026-10-11 docs-only seal 提交，本提交三平台 CI success 后正式 ✅ SEALED；Seal Preflight 裁决不新增 T1b-2b-2，见下方「M3 T1b 整体实际状态」）；T1c 与 T2–T9 NOT STARTED；**M3 T1 整体未封板**。（以上为 T1b 封板时的进度；2026-10-29 现状：M3 T1、T2 ✅ SEALED；T3a、T3b、T3c 实现完成并已合并 main；T3（macOS 源码编辑范围）Seal candidate，T3 跨平台完整范围未封板；T4–T9 NOT STARTED，见 §69。2026-12-24 现状：T3（macOS 源码编辑范围）✅ SEALED；T4 Seal candidate；T5 NOT AUTHORIZED，T6–T9 NOT STARTED。）

**M3 T0 实际状态（2026-10-09，✅ SEALED：`bee1224`，CI run 37944766436 attempt 1 三平台 success；npm ci / typecheck / npm test / fixture report 四步均实际执行成功）**：
- 范围：Pure Core Contracts，只新增文件（32 个），既有文件零改动；未改 renderer / main / preload / `package.json` / `.github/**`。
- 已建立的契约：TextPatch（顺序补丁、逆补丁）与 SourceRange 变换 / bias（§17.2，含 replacement 吸收）；SourceProjection
  （受保护开头 U+FEFF、CRLF / LF、孤立 CR 占位、dominant EOL、偏移映射、交换律、CR / LF 合并与 CRLF 拆分 fail closed）；
  DocumentSession 合同、派生状态与源码不变量（baseVersion、单调版本、快照身份校验）；EditorSelection 持久合同；
  最小 shared 文档契约（`src/shared/documentContracts.ts`）；renderer-safe、只接受字符串的 parse façade `src/formats/jcxParse.ts`。
- 冻结清单：`tests/unit/editor/m3FrozenManifest.json` 锁 414 个既有文件（raw 105 / norm 309），既有冻结文件 0 改动；更新清单须经用户裁决。
- 守卫：`tests/unit/editor/architecture.m3t0.test.ts`（editor 依赖与受限类型环境编译、façade 闭包、shared、renderer 白名单；
  `store.ts` 两条遗留导入在 T1 迁移后归零）与 `frozenManifest.m3t0.test.ts`。
- 验证：本地全量 gate（120 个测试文件 / 7743 个用例、fixture report 105/105、corpus 11/11）与三平台 CI 通过；两轮独立 review 已关闭；
  变异 36/36 killed。
- 规则：T1 起不得回头修改 T0 冻结契约，除非出现真实 blocker 并先经用户裁决。
- 后续：T1 preflight 已于 2026-10-10 完成并按用户裁决拆为 T1a / T1b / T1c，见下方「M3 T1a 实际状态」。

**M3 T1a 实际状态（2026-10-10，✅ 代码三平台验证通过：code `cbba29c` `feat(editor): 完成 M3 T1a 文件编解码边界与运行时验证`，CI run 38035446020 attempt 1，macOS / Ubuntu / Windows 全部 success；本节由 docs-only seal 提交记录）**：
- 用户裁决（T1 preflight 后）：D2 documentId 保持 T0 的 `number`，启动 demo = 0，main 进程级递增分配器只在 Open 成功后分配；
  D4 sameFile 不做大小写折叠（realpath 原样比较 OR POSIX meaningful dev/ino，Windows 不用 ino，无法确认 → `unknown`，T4 / T5 写盘保护 fail closed）；
  D5 原始字节上限 1,048,576；D7 新增 `read-failed`；D8 SourceInspector 在 T1–T3 暂为 readOnly（T1c 接线）。
- 范围（29 个文件，只新增 main / shared / tests / scripts 文件，另改 `package.json`、`.github/workflows/ci.yml`、HANDOFF §69）：
  main 专用 codec 入口 `src/formats/jcx/codec.ts`（只 re-export 生产 `decodeJcx` / `encodeJcx`）；Open 跨进程契约
  `src/shared/openContracts.ts`；`src/main/document/**` 纯 helper（只读 fs port、有界读取、解码失败按字节前缀分类、`byteBom`
  只取自 `hasBom`、字节往返 exact / unsafe、SHA-256 指纹、文件身份与 sameFile、documentId 分配器、pending / active 能力表纯函数、
  `openDocumentAtPath` 纯管线）；Electron runtime codec probe（`tests/electron/**` + `scripts/m3/electronCodecProbe.ts` /
  `electronCodecSummary.ts`，`npm run test:electron-codec`，CI 三平台在 `npm test` 之后执行）。
- **尚未接入应用**：`src/main/main.ts`、preload、`src/shared/ipc.ts`、renderer 均未改；界面 Open 仍走旧的 `muse:open-score`
  与旧 store（T1b / T1c 替换）；`architecture.m3t1` 守卫与 renderer bundle 无 iconv-lite 检查属 T1c。
- TOCTOU：路径 stat 与句柄 stat 必须描述同一快照（dev/ino、size、mtime、ctime、birthtime），读后复核句柄（size 等于实际读取量）
  与路径（仍解析到同一快照），不一致 → `read-failed`，不分配 documentId、不签发 token。残余边界（记录即可）：时间戳精度内的
  同尺寸原地改写、被回拨的时间戳、Windows 共享写打开的并发修改可能漏检；NFS 属性缓存 / 云盘占位文件 / xattr、chmod 变化
  可能误报为可重试的 `read-failed`；真正兜底是 T4 写盘前指纹比较（方案 §12.3）。
- 运行时编码证据（CI 三平台一致，Electron 44.3.0 / Node 24.20.0 / ICU 78.2）：`A6D9` / `FE59` / `FE61` → U+E78D / U+E81E /
  U+E826 且往返 exact；`41 80 41` → `decode-invalid-gb18030`；GB18030 开头 `84 31 95 33` → source 首字符 U+FEFF、
  `byteBom = none`、exact；UTF-16 LE / BE、BOM + 非法 UTF-8、7 种非法 GB18030 均按前缀分类。系统 Node 对前四个向量结果相反，
  vitest 不断言它们。
- 验证：本地 128 个测试文件 / 7881 个用例、fixture 105/105、匿名语料 11/11、冻结清单 414 / 105 / 309、probe 44/44；
  CI：macOS 7881 通过 + probe 44/44；Ubuntu 7880 通过 + 1 预期 skip（ext4 区分大小写，大小写别名用例）+ probe 44/44；
  Windows 7880 通过 + 1 预期 skip（Windows 不用 ino，硬链接 same 用例）+ probe 43 通过 / 1 允许 skip（`file.permission-denied`）；
  三平台 fixture 105/105。Windows 上 symlink realpath、大小写别名与真实 fs 读取一致性用例均实际执行并通过。
- 审查：独立 review（1 HIGH / 2 MEDIUM 均为 T1a 缺陷，已修复）→ 定点复审（无新 HIGH / MEDIUM，3 条 LOW 已补）→ `/check`
  （0 hard stop）；修复后新增的一致性复核与 probe 摘要校验逐条变异均被杀死。
- 带入 T1b 的前置条件（T1b preflight 必须先冻结）：能力激活协议 candidate → renderer accepted → activation ack → old revoked；
  每窗口请求代次（requestSeq）——实测旧请求晚激活时 `activate` 会把新文档能力列为 `superseded`，照单吊销会误伤；
  renderer 拒绝 / 超时 / reload / 窗口销毁时清理 pending；IPC 层拒绝相对路径并校验 sender 为主 frame。
- 带入 T4 的前置条件：Save As 目标尚不存在时 `resolveFile` 为 unresolved → sameFile `unknown`；T4 preflight 须规定
  不存在目标的规范化方式（如 `realpath(dirname) + basename`），不得自动当作 `different`。
- 后续：T1a docs seal `2cd118a`（CI run 38037437600 三平台 success）后 T1a ✅ SEALED；T1b preflight 已完成，见下方「M3 T1b-1 实际状态」。

**M3 T1b-1 实际状态（2026-10-10，纯协议层：实现完成，本地 gate / 独立 review / `/check` 通过；远端三平台 CI 尚未验证，未封板）**：
- 用户裁决（T1b preflight 后）：方案 C——T1b 建立新 IPC 但产品 UI 暂不切换，旧 `muse:open-score` 在 T1c 一次性删除，绝不伪造
  renderer acceptance；`OpenDocumentReply` 增加 `rejected: busy | superseded`；新通道 `muse:activate-document` /
  `muse:reject-document`（复用 `capability-invalid` / `document-mismatch`）；pending TTL 120 s；requestSeq 严格最新；
  非法 sender 同步拒绝、零状态修改、精确页面身份；T1b 拆为 T1b-1（纯协议层）/ T1b-2（Electron 接线与 smoke）。
- 范围（9 个新增文件，既有文件零改动；未改 main.ts / preload / `src/shared/ipc.ts` / renderer / CI / package.json）：
  `src/shared/activationContracts.ts`；`src/main/open/openCoordinator.ts`、`coordinatorInvariants.ts`、`ipcValidation.ts`；
  `tests/unit/main/openCoordinator.test.ts`、`openCoordinator.activation.test.ts`、`ipcValidation.test.ts`、`coordinatorFixtures.ts`；
  `tests/unit/editor/architecture.m3t1b.test.ts`。
- 核心合同：能力事实只在 T1a 的 `CapabilityTable`，协调器只存 generation / latestRequestSeq / dialogOpen / inFlightSeq 与候选的
  requestSeq / generation / expiresAt，六条不变量（`coordinatorInvariantViolations`）防分叉；`beginOpen` 接受新请求时 seq + 1 并作废
  该窗口全部 pending，`busy` 不占代次；**OpenTicket 只能完成一次**（`inFlightSeq` 消费，重复完成 → superseded）；只有当前
  generation 的最新请求能登记与激活，过期请求不能恢复旧 active、不能吊销较新 active；TTL 120 s 从 pending 登记时计时，
  注入单调时钟，`now >= expiresAt` 即过期，任何调用都不续期；激活成功只吊销同窗口被取代的旧 active，只表示 main 已 active、
  不表示 renderer 已提交；重复激活幂等（结果不确定时的确定性重试）；已激活后 reject 只吊销该能力、不恢复旧能力；
  reload / 渲染进程退出 → generation + 1 并清空该窗口能力，窗口销毁 → 移除 owner；sender 校验只消费同步段构造的可信快照，
  页面身份按解析后的 URL 组成部分精确匹配（无前缀判定），payload 键全集与类型严格校验、取值异常不外传。
- 验证：本地 132 个测试文件 / 7986 个用例、fixture 105/105、匿名语料 11/11、Electron codec probe 44/44、冻结清单 414 / 105 / 309；
  独立 review（8 万步随机操作模糊测试、30 个变异、URL 对抗输入）1 条 MEDIUM 缺陷（票据可重复完成）已修复；
  修复后关键变异全部被杀死。T1b-1 **没有** Electron IPC smoke——T1a 的 codec probe 不是 IPC smoke 的证据。
- **T1b-2 前置条件**：handler 必须基于最新状态迁移，并在 `finally` 中对最新状态调用 `endDialog`；Windows 页面身份校验
  （盘符大小写、空格 / 非 ASCII 路径编码）必须实测；**页面 URL 身份必须基于 main 配置的可信入口构造，不得仅以动态读取的
  `webContents.getURL()` 自身作为可信基准**；异常、reload、窗口销毁的故障注入进入真实窗口 smoke；handler 外层统一 try/catch
  只返回通用错误；`resetOwner` / `disposeOwner` 的事件挂点与 `unknown-owner` 的回复映射在 T1b-2 preflight 冻结。
- **T1c 前置条件**：必须裁决激活结果不确定（或重试得到 `capability-invalid`、旧 token 已失效）而旧会话仍 dirty 时的恢复行为
  （例如强制 Save As 或新增查询通道）；不在 T1b-1 扩大。
- **Next**（已完成）：T1b-1 `104b8e0` 的 CI run 38040120314 attempt 1 三平台 success；T1b-2 preflight 后拆为 T1b-2a / T1b-2b。

**M3 T1b-2a 实际状态（2026-10-10，Electron Open IPC 接线：实现完成，本地 gate / 独立 review / `/check` 通过；远端三平台 CI 尚未验证，未封板）**：
- 用户裁决（T1b-2 preflight 后）：T1b-2 拆为 T1b-2a（main / preload 接线 + fake harness 测试）/ T1b-2b（真实窗口 smoke + CI）；
  reload 释放逻辑锁；生产页面改用 `loadURL(pathToFileURL(abs).href)`，同一字符串作为可信页面身份；Windows 只规范盘符；
  接线依赖全部注入；非法调用只返回通用错误；产品 UI 暂不切换，旧 `muse:open-score` 保留到 T1c。
- 范围（修改 3 个：`src/main/main.ts`、`src/preload/preload.ts`、`src/shared/ipc.ts`；新增 8 个：`src/main/ipc/registerOpenIpc.ts`、
  `pageIdentity.ts`，`tests/unit/main/openIpcHarness.ts`、`pageIdentity.test.ts`、`registerOpenIpc.test.ts`、
  `registerOpenIpc.reload.test.ts`、`registerOpenIpc.dialogLimit.test.ts`，`tests/unit/editor/architecture.m3t1b2.test.ts`）；
  T1a / T1b-1 已提交文件、renderer、`package.json`、CI 零改动。
- 新通道 `muse:open-document` / `muse:activate-document` / `muse:reject-document`；sender 校验在第一个 `await` 前同步完成，
  页面身份来自 main 配置的可信入口（不以 `webContents.getURL()` 自身为基准）；preload 只转发 `{ intent: 'dialog' }` 与票据两字段。
- **HIGH-1 导航竞态已修复**：旧文档在导航开始与提交之间发出的 Open 会拿到新代次并锁住新页面；现在 `did-start-navigation`
  与 `did-navigate` 两处都作废该窗口（有回归测试）。
- **物理对话框上限 = 2**（`MAX_PENDING_NATIVE_DIALOGS`；**已由 T1b-2a′ 的每窗口实例所有权取代，常量已删除**）：进程级计数，与 T1b-1 的 `dialogOpen` 独立；达到上限回复 `rejected: busy`，
  不调用 `beginOpen`、不占代次、不作废 pending；**只在 `chooseOpenPath` resolve / reject 时释放**，reload、renderer 退出、窗口销毁、
  逻辑 `endDialog` 都不释放，没有定时强制释放；AST 守卫钉死计数恰好两处写入。
- 验证：本地 typecheck、137 个测试文件 / 8067 个用例、fixture 105/105、匿名语料 11/11、Electron codec probe 44/44、冻结清单
  414 / 105 / 309、`git diff --check`；独立 review 与复审（含 sandbox:true 下的 Electron 实测，未使用 `--no-sandbox`），
  计数相关 17 个变异全部被杀死。T1b-2a **没有**真实窗口 IPC smoke——codec probe 不是新 IPC 的证据。
- **可用性风险（T1b 整体封板前必须解决或重新裁决，不是已关闭的 LOW）**：macOS 实测（Electron 44.3 / macOS 15）reload 或
  `destroy()` 后 native dialog Promise 可能长时间不 settle；带着对话框销毁窗口两次即可耗尽进程的两个名额，此后所有 Open 都 busy。
- **T1b-2b 前置条件（须先只读 preflight）**：native dialog 在 reload / destroy 后的生命周期与名额永久占用的可恢复性；
  手动取消旧对话框后 Promise 是否 settle（三平台人工冒烟）；三平台真实 Electron 窗口 smoke（`isSameDocument` 转发、`destroyed`
  回调）；Windows URL / UNC 路径身份实测；Ubuntu 先用 `xvfb-run` + 真实 sandbox，不使用 `--no-sandbox`；新页面早期 IPC 与
  `did-navigate` 的时序（复审实测 210/210 `did-navigate` 先到，但只是实现细节，须固定成 smoke 用例）。
- **T1c 前置条件**：仍须裁决 activation 结果不确定与 dirty session 的恢复方案；逻辑 busy 与上限 busy 共用 `reason: 'busy'`，
  UI 需要区分提示；首次 Open 收到 `superseded` 可重试一次。
- **Next**（已完成）：T1b-2a `b198bb1` 的 CI run 38044009269 attempt 1 三平台 success；T1b-2b 只读 preflight 已完成，见下方「M3 T1b-2a′ 实际状态」。

**M3 T1b-2a′ 实际状态（2026-10-10，原生对话框所有权定点修复：已提交 `1bb9755`，CI run 38047444068 attempt 1 三平台 success）**：
- preflight 实测（macOS，Electron 44.3）修正了 T1b-2a 的风险描述：reload / 渲染进程崩溃后 sheet 仍挂在原窗口上，用户取消后 settle
  （可恢复）；`win.close()` 会先 `endSheet` 再关窗，选择器 settle 为 `canceled:false, filePaths:[]`；`win.destroy()`（`CloseImmediately`
  不调 `endSheet`）后面板离屏存活、永不 settle；**同一窗口已有 sheet 时再弹对话框，新面板成为离屏孤儿、永不 settle**——T1b-2a 的
  「reload 释放逻辑锁 + 进程级上限 2」允许这种叠加，两次即可耗尽整个进程。`showOpenDialog` 没有公开取消 API（electron#37256）。
- 用户裁决 Q1 / Q2（T1b-2b preflight 后）：方案 C——每个登记的窗口实例最多一个尚未 settle 的 `chooseOpenPath`；移除进程级上限 2；
  进程级总数只做诊断；新增 orphaned 诊断；只在选择器 resolve / reject 时释放；所有权区分窗口实例；产品 main 与 smoke 共用一份接线。
- 范围（8 个文件）：修改 `src/main/ipc/registerOpenIpc.ts`（`dialogByWindow` 按窗口实例对象登记 + `unsettledDialogs`，同窗口未 settle
  → 鉴权后、`beginOpen` 前回 `busy`；`releaseNativeDialog` 只删本次操作自己的记录；`orphanedNativeDialogs()`；发起请求的
  窗口实例已不再登记时迟到结果直接 `superseded`、不进协调器，逻辑锁只在票据仍是该窗口进行中票据时才释放）、`src/main/main.ts`
  （改用共享接线与选择器）、`tests/unit/main/registerOpenIpc.dialogLimit.test.ts`（重写）、`registerOpenIpc.reload.test.ts`
  （HIGH-1 等用例保留，断言改为「旧选择器 settle 前同窗口 busy、之后恢复」）、`tests/unit/editor/architecture.m3t1b2.test.ts`
  （所有权 AST 守卫；main 不自己登记窗口事件；Open 路径 `src/main/ipc/**` 不调用 `.destroy(`，不是全仓规则）、`HANDOFF.md`；
  新增 `src/main/ipc/wireOpenIpcWindow.ts`（`wireOpenIpcWindow` + `createOpenPathChooser`，不 import electron）与其单测。
  T1a / T1b-1、冻结文件、renderer、`package.json`、CI、`docs/M3_EDITOR_CORE_PLAN.md` 零改动。
- 验证：typecheck、138 个测试文件 / 8086 个用例、fixture 105/105、匿名语料 11/11、Electron codec probe 44/44、冻结清单
  414 / 105 / 309、`git diff --check`；独立 Deep Review 无 HIGH / MEDIUM，4 条 LOW 已处理（其中「销毁后同 ownerId 重新登记，
  旧选择器迟到 settle 污染新请求的逻辑锁 / 票据」按实现约束「迟到 Promise 不得影响新的逻辑请求」修复并加回归测试；守卫改为
  报告集合标识符的别名 / 下标引用；窗口数与对话框选项断言加强）；定点变异 28 个，26 个被行为测试杀死，2 个为等价变异
  （接线中登记与监听的先后；`releaseDialog` 内已冗余的票据归属判断）。仍然**没有**真实窗口 IPC smoke（截至 T1b-2a′；T1b-2b-1 已补，见下方）。
- 残余风险：窗口带着未 settle 的对话框被 `destroy()` 时，该操作永久计为 orphaned（面板离屏、不可见），但不再影响其它窗口；
  reload 后旧 sheet 仍可见，用户取消或选择（结果被作废）前该窗口 Open 为 busy。Windows / Linux 行为未实测（截至 T1b-2a′；T1b-2b-1 已在 CI
  观测，见下方）。
- **T5 冲突（未解决，原版 T5 合同仍冻结）**：方案规定 renderer 无响应时强制关闭走 `win.destroy()`，而 macOS 上 destroy 会留下
  永不 settle 的 sheet。用户裁决不在本批改写该规则（`close()` 可能仍被 beforeunload 或窗口生命周期阻塞，不能证明能完成强制关闭）。
  T5 preflight 必须专项验证「unresponsive renderer + native sheet + close / destroy」；候选方案是先经正常 close 结束 sheet、确认
  选择器 settle，再评估强制关闭；未经验证不得宣称此冲突已解决。
- T1b-2b 保留裁决（Q4–Q7）：Windows / Linux 真实原生对话框首轮可只做完整观测，不得省略执行或虚报 PASS；Windows UNC 环境不可访问
  时可标为未验证，本地路径身份与纯 UNC URL 单测仍必过；Ubuntu 先用 Xvfb + 默认真实 sandbox，不预先批准 SUID / sysctl，禁止
  `--no-sandbox`；`nav.early-ipc` 允许可恢复的 superseded，但不得泄漏能力、错误授权或悬挂状态，重试必须成功。
- **Next**（已完成）：T1b-2a′ 已提交 `1bb9755`（CI run 38047444068 三平台 success）；T1b-2b-1 见下方「M3 T1b-2b-1 实际状态」。

**M3 T1b-2b-1 实际状态（2026-10-11，真实 Electron 窗口 IPC smoke + 三平台 CI：✅ 代码验收通过——code `158114d`，CI run 38148415852 attempt 1，macOS / Windows / Ubuntu 全部 success；docs `1eb2289` 以 `--ff-only` 合并 main，main CI run 38149886220 三平台 success）**：
- 范围：只新增 / 修改测试与 CI 层文件；**产品生产源码零改动**（`src/**`、preload、产品 renderer 未改），T1a / T1b-1 / T1b-2a / T1b-2a′ 已提交文件、冻结文件、`docs/M3_EDITOR_CORE_PLAN.md` 零改动。
  新增 `tests/electron/ipcSmoke/**`（smoke main 入口、harness、窗口工厂、用例分组、`crashObservation.ts`、`linuxExitExperiments.ts`、
  `linuxProcessDiagnostics.ts`、测试页）、`scripts/m3/electronIpcSmoke.ts`（runner）与 `electronIpcSmokeSummary.ts`（判定器）、
  `tsconfig.electron-ipc.json`；单测 `tests/unit/scripts/electronIpcSmokeSummary.test.ts`、`ipcSmokeLinuxDiagnostics.test.ts`；守卫
  `tests/unit/editor/architecture.m3t1b2b.test.ts` 与 `architecture.m3t1b2b.exit.test.ts`；`package.json` 新增 `test:electron-ipc` /
  `typecheck:electron-ipc`；CI 新增 runner 类型检查 step、Linux 专用 AppArmor step、smoke step，matrix `fail-fast: false`。
- 开发分支提交：`b701faa`（smoke 主体）→ `8be8bb1`（AppArmor profile + fail-fast）→ `5fceee2`（AppArmor 进程标签自检、守卫 CRLF 兼容）→
  `cc8692a`（BigInt 断言、崩溃事件诊断）→ `c0c0d0c`（Linux `/proc` 与信号诊断）→ `158114d`（Linux 退出硬门与风险观测分离）。
- 运行方式：runner 用 vite 把 smoke main 入口与生产 `src/preload/preload.ts` 源码各打成 CJS（不是 Forge 构建产物），产物 / 页面 / fixture /
  userData 在 mkdtemp 临时目录；以**完整 Electron** 启动（不设 `ELECTRON_RUN_AS_NODE`，不追加 Chromium 开关），窗口 `sandbox: true` /
  `contextIsolation: true` / `nodeIntegration: false` + 生产 preload，经生产 `wireOpenIpcWindow` 登记；协议只来自生产 `registerOpenIpc`
  （main 注入受控选择器 / 可暂停只读 fs / 测试时钟 / token 故障注入）；页面经 `window.museDesktop` 主动 Open / activate / reject。
  `matrix` 子进程跑自动化用例；`real.*`、`identity.win-unc`、`risk.linux-force-crash-stall` 各占独立子进程。判定器要求带 nonce 的单行结果、
  用例 id 集合恰为本平台清单（固定清单共 48 个 Case ID，含 3 个平台专属：`identity.win-drive`、`identity.win-unc`、
  `risk.linux-force-crash-stall`；每个平台取子集：macOS 45 / Windows 47 / Linux 46），`pass` 必须 passed、`observe` 必须 observed 且有事实、仅 UNC 可 unverified、
  禁止 skipped，并校验 runtime 与 sandbox 证据。
- **CI run 38148415852（code `158114d`）三平台结果**：
  - npm test：142 个测试文件；macOS 8171 passed；Windows / Ubuntu 8170 passed + 1 项既有 skip（T1a 平台条件用例）。
  - Electron codec probe：macOS / Ubuntu 44/44；Windows 43 passed + 1 项既有 skip。fixture 三平台 105/105。runner 类型检查三平台通过。
  - Electron real-window IPC smoke：**macOS 45 cases（44 passed + 1 observed）；Windows 47（42 passed + 5 observed）；Ubuntu 46（40 passed +
    6 observed）**；三平台 failed / skipped / unverified 均为 0。observed 不计入 passed：三平台 `risk.subframe-parent-bridge`；Windows / Ubuntu
    另有 4 个 `real.*`；Ubuntu 另有 `risk.linux-force-crash-stall`。
- 关键事实：
  - **HIGH-1 在真实窗口复现并确认已防住**（`nav.race-start-commit`）：旧文档在「导航已开始、未提交」期间的 Open 能 opened 并激活，commit
    后全部作废；跨 commit 的旧请求不登记候选、不释放新请求的逻辑锁。驱动旧文档须用 `WebFrameMain.executeJavaScript`。
  - **Windows 路径身份**：空格 / 中文 / 字面 `%41` / `#` 路径与盘符规范化（小写传入）与 Chromium 实际 frame URL 一致；**UNC 实际通过**
    （`file://127.0.0.1/C$/…` 加载、身份匹配、Open 成功；`\\localhost\C$` 会被 WHATWG URL 规范为空主机，不可用）。
  - **sandbox 证据**：三平台配置为 sandbox / contextIsolation 开、nodeIntegration 关，无关闭沙箱开关，页面主世界无 require / process；
    macOS `app.getAppMetrics().sandboxed=true`；Windows `sandboxed=true`、`integrityLevel=untrusted`；Ubuntu renderer `Seccomp=2 NoNewPrivs=1`
    ——**只证明 seccomp-bpf 层，Linux namespace 层没有独立取证**。
  - **Ubuntu 专用 AppArmor profile**：ubuntu-24.04（内核 6.17）`kernel.apparmor_restrict_unprivileged_userns=1` 使默认 sandbox 初始化 FATAL
    （CI run 38135665466）。用户裁决方案 C：CI 只为本次 npm 安装的 Electron 可执行文件加载 `muse-next-electron-ci`（unconfined + `userns`），
    并以同一可执行文件读取自身 `/proc/self/attr/apparmor/current` 自检（标签 `muse-next-electron-ci (unconfined)`）；不改 sysctl、不设 SUID、
    不关 AppArmor；smoke 本身仍不设 RunAsNode。
  - **Linux `crash.renderer-gone` = `trigger=os-sigkill` 硬门**（用户裁决）：对新鲜、正常运行的 renderer（S / `futex_do_wait`）经严格身份校验
    （启动时刻、`--type=renderer`、可执行文件、祖先链、webContents PID、非共享、非僵尸）后发送一次 SIGKILL；CI 实测 webContents / app
    事件发送后 4 ms 到达（killed / 9）、20 ms 完成吊销，generation 3→4、能力 1→0、旧 token 失效、不变量成立，之后 reload 恢复。
    **这只证明「renderer 进程真实退出 ⇒ 吊销」，不代表 `forcefullyCrashRenderer()` 在 Linux 上正常**。macOS / Windows 仍用 forceCrash
    （本次 CI：macOS 事件 7 ms 到达、23 ms 吊销；Windows 5 ms / 21 ms；均 category ok）。
  - **`risk.linux-force-crash-stall`（Linux 独立子进程，observed）**：`forcefullyCrashRenderer()` 后 renderer 输出 FATAL 但停在 `do_exit`
    （State `I`），20 s 内 render-process-gone 不到达，**旧能力一直有效**；无崩溃处理辅助进程；经身份校验的 postKill SIGKILL 后事件
    7 ms 到达、20 ms 吊销。带 `/proc` 证据的半退出在 run 38145428397、38148415852 中复现（后者在 `risk.linux-force-crash-stall` 与
    `real.crash-keeps-dialog` 两个用例中各出现一次），run 38143813025 也观测到 forceCrash 后事件不到达；**仍是 Linux 残余风险，未修复**。
  - **原生对话框观测**：macOS（gate）`close()` 后 settle；reload / 崩溃后 sheet 仍挂窗口、同窗口 Open busy；`destroy()` 留孤儿但不影响其它窗口。
    **Windows / Linux（observed）关窗后 5 s 内对话框不 settle**（`real.close-settles` 结束时 orphaned = 1；`real.destroy-isolated` 结束时
    orphaned = 2）。
  - `risk.subframe-parent-bridge`（三平台 observed）：生产配置下同源子 frame 无桥，但可经 `parent.museDesktop.openDocument()` 发起 Open，main
    看到主 frame sender 并接受；`reject.subframe` 使用测试专属 `nodeIntegrationInSubFrames`，只证明 main 侧 mainFrame 校验生效。
- 审查与变异：多轮独立只读 Review（首轮 Deep Review 2 条 MEDIUM、CI 修复轮 1 条 HIGH、崩溃诊断轮 2 条 MEDIUM、最终轮 1 条 MEDIUM）均已修复并复核，
  `/check` 无阻断。定点变异：首轮 28 个在 Review 修复前的代码上执行（25 杀死；1 个等价、1 个构造无效已改写后杀死、1 个暴露覆盖缺口补用例后杀死），
  修复后定点补跑 4 个全部杀死；**未在最终代码上整套重跑**。「旧实例迟到结果影响新实例」只能由单测杀死（真实 Electron 不复用 webContents id）。
- **非阻断改进项（L8）**：forceCrash 后「事件未到但进程已消失 / 僵尸」目前因 `killRefusals` 拒绝而判 failed，理由显示为 postKill 未发送；
  结论偏保守，可在后续把它单独归类。
- **带入后续的前置问题**：
  - **T5**：「renderer 无响应时强制关闭走 `win.destroy()`」与 macOS sheet 冲突仍未解决，原合同仍冻结；本轮新增事实：Windows / Linux 关窗后原生
    对话框 5 s 内不 settle，T5 关闭策略不能只按 macOS 设计。
  - **T1c**：同源 iframe / opener 可经 `parent.museDesktop` / `opener.museDesktop` 访问桥（CSP `frame-src 'none'`、`setWindowOpenHandler`
    拒绝、子 frame 导航限制须在 T1c 前审查）；激活结果不确定、renderer 崩溃后的会话恢复仍待裁决；UI 需区分逻辑 busy 与对话框 busy。
  - Linux forceCrash 半退出：旧能力保留到下一次 reload / 导航或关窗；真实 Linux 桌面行为未验证。
  - 打包：Ubuntu 24.04 上正式安装的 Linux 包同样需要 SUID 或 AppArmor profile，属于打包 / 分发阶段。
- **Next**（已完成）：docs `1eb2289`（CI run 38149681300 三平台 success）以 `--ff-only` 快进合并 main，main CI run 38149886220 三平台 success，
  开发分支已删除；Seal Preflight 裁决不新增 T1b-2b-2，T1b 封板见下方「M3 T1b 整体实际状态」。

**M3 T1b 整体实际状态（2026-10-11，Seal candidate——docs-only seal 提交；本提交 macOS / Windows / Ubuntu CI 全部 success 后正式 ✅ SEALED，seal 提交自身的 CI run 号在下一次文档同步补记；M3 T1 整体未封板）**：
- 范围（T1b preflight 用户裁决方案 C）：main 侧 Open 能力激活协议、Electron IPC 接线与真实窗口验证；**产品 UI 不切换**（旧 `muse:open-score`
  保留，T1c 一次性删除）。Seal Preflight（2026-10-11，只读）核对了源码、测试、守卫与三平台 CI。
- 子阶段与证据：
  - T1b-1 纯协议层（OpenCoordinator、能力表一致性不变量、sender / payload 校验）：`104b8e0`，CI run 38040120314 三平台 success；
  - T1b-2a main / preload 接线（三个新通道、可信页面身份、HIGH-1 双重导航失效）：`b198bb1`，CI run 38044009269 三平台 success；
  - T1b-2a′ 每个窗口实例最多一个未 settle 的原生选择器、迟到结果隔离：`1bb9755`，CI run 38047444068 三平台 success；
  - T1b-2b-1 真实 Electron 窗口 IPC smoke + 三平台 CI：code `158114d`，CI run 38148415852 三平台 success；docs `1eb2289`（CI run 38149681300）
    以 `--ff-only` 合并 main，main CI run 38149886220 三平台 success。
- 已关闭的合同（证据见上方各子阶段小节）：pending / active 激活合同；requestSeq / generation / TTL / busy / superseded；sender / mainFrame /
  payload / 页面身份校验；open / activate / reject IPC 与 preload 白名单；生产窗口生命周期接线；HIGH-1；每窗口实例对话框所有权与迟到结果
  隔离（「同 ownerId 新实例」只由单测覆盖——真实 Electron 不复用 webContents id）；真实 main → preload → renderer → IPC 链路；
  Windows URL / UNC；Ubuntu 默认 sandbox 能在 CI 中初始化并运行（CI 专用 AppArmor profile；仅 seccomp 层取证，见下一条）；macOS 真实对话框生命周期 gate；三平台 Case 矩阵与判定器防假阳性；
  冻结清单 414 / 105 / 309 与既有功能无回退。
- T1b-2a 小节中「T1b 整体封板前必须解决或重新裁决」的可用性风险已闭环：进程级上限耗尽由 T1b-2a′ 的每窗口实例所有权解决；
  macOS `destroy()` 留永久孤儿经 T1b-2a′ 裁决带入 T5（见下方）。
- 证据边界（如实）：Windows / Linux 真实原生对话框只有 observed 记录，不计入 passed；Linux sandbox 证据为 AppArmor 进程标签自检与 renderer
  `Seccomp=2 NoNewPrivs=1`，只证明 seccomp-bpf 层，**namespace 层未独立取证**，CI 证据也不等于真实 Linux 桌面；Linux `crash.renderer-gone`
  的 `os-sigkill` 硬门只证明「renderer 进程真实退出 ⇒ 旧能力被吊销」，不代表 `forcefullyCrashRenderer()` 在 Linux 上正常。
- **Seal Preflight 正式裁决（2026-10-11）**：
  1. **人工冒烟延期至 T1c**：三平台人工取消、选择文件与 Promise settlement 尚未全部验证（macOS 只有 T1b-2a′ preflight 的文字记录，
     Windows / Linux 没有人工证据；`real.*` 自动化观测不能替代人工操作）。T1b 按方案 C 不接入产品 UI，允许在缺少这组人工证据的情况下
     单独封板；但它是 **M3 T1 整体 Seal 的必过硬门**。T1c 接入产品 UI 后必须在真实交互环境中验证：
     1. macOS / Windows / Linux 各自的原生文件选择与取消；
     2. 取消后 Promise settlement 与原有能力保持；
     3. 文件选择后的 decoded source 与 activation；
     4. 选择后重复 Open；
     5. reload 后旧对话框被取消或结束时的恢复；
     6. 对话框未 settle 时同窗口返回 busy；
     7. UI 不错误丢失未保存文档；
     8. Windows / Linux 已知不 settle 情形有明确人工记录。

     人工记录须包含平台、Electron 版本、操作步骤、预期、实际结果与结论；缺少证据时不能将 T1 整体标为 SEALED。
  2. **Windows / Linux 对话框孤儿延期 T5**（正式接受为 T1b 阶段性残余风险，**未解决**）：现有证据——`close()` 后 5 s 内 selector 未 settle；
     `destroy()` 后可能存在孤儿；每窗口物理所有权阻止其它窗口被旧 selector 全局阻塞；尚未证明底层资源完全回收。T5 preflight 必须验证：
     1. 原生对话框是否仍然可见、可交互；
     2. 关闭窗口后用户是否还能操作它；
     3. Promise 最终能否 settle；
     4. 多次关窗对资源占用及 orphaned 数量的影响；
     5. unresponsive renderer + native dialog 的 close / destroy 行为；
     6. quit、强制退出与长时间运行的资源安全性。
  3. **Linux forceCrash 半退出**（正式接受为 T1b 残余风险，**未修复**）：SIGKILL 硬门只证明 renderer 进程真实退出后能力会被吊销；
     `forcefullyCrashRenderer()` 在 Ubuntu CI 中半退出（停在 `do_exit`），旧能力继续保留的风险仍然存在。无响应 / 半退出进程的强制关闭策略
     带入 T5 preflight 专项研究；完整崩溃恢复属于 post-M3，不改变冻结计划。`risk.linux-force-crash-stall` 自动观测持续保留，不删除、
     不降级、不伪造修复结论。
  4. **不需要 T1b-2b-2**：T1b 批准范围内的代码与三平台自动化硬门均已关闭；不新增 T1b-2b-2、不增加人工测试 harness、不修改生产逻辑。
     下一开发阶段为 T1c，须由用户单独批准 T1c 只读 preflight。
- 同样带入 T5 preflight：macOS `destroy()` 留永久孤儿（T1b-2a′ 裁决）；T5「renderer 无响应时强制关闭走 `win.destroy()`」与原生 sheet 的冲突
  （原合同仍冻结，T1b 未修改）。
- **T1c 前置硬门**（T1c 只读 preflight 起逐项裁决 / 验证）：
  - 同源 iframe / opener 可经 `parent.museDesktop` / `opener.museDesktop` 访问 bridge：CSP、`setWindowOpenHandler`、子 frame 导航约束
    必须在新 IPC 接入产品之前审查；
  - activation 结果不确定与 dirty session 恢复；UI 区分逻辑 busy 与原生对话框 busy；
  - store 迁移到 renderer-safe parse façade（`src/renderer/app/store.ts` 目前仍从 `formats/jcx` 导入 `loadJcx`）与 `architecture.m3t1` 守卫；
    renderer 生产构建产物不得包含 iconv-lite；
  - 删除旧 `openScore`（main handler、preload、`MuseDesktopApi`、renderer）；SourceInspector 接线（D8）；
  - 三平台实际用户 Open 操作的人工冒烟（裁决 1，M3 T1 整体 Seal 的必过硬门）。
- 其它延期：Linux 正式安装包的 AppArmor / SUID（打包阶段 / package smoke）；L8 诊断分类（非阻断改进项）。
- **Next**：等待用户单独批准 M3 T1c 只读 preflight；不自动开始 T1c、T2 或 T5。
- **补记（2026-10-12，验收范围修订）**：上面裁决 1 的「三平台人工冒烟是 M3 T1 整体 Seal 的必过硬门」已由用户 2026-10-12 批准的修订取代：
  Windows / Linux 真实 GUI 人工验收延期为对应平台产品发布前的强制硬门，详见「M3 T1c-3 实际状态」中的「验收范围修订」；原文保持不改。
- **补记（2026-10-12）**：seal 提交 `bb9231d` 的 CI run 38151844787 attempt 1 三平台 success，T1b ✅ SEALED。T1c 只读 Preflight 已完成并裁决，T1c-1 见下节。

**M3 T1c-1 实际状态（2026-10-12，窗口安全加固代码验收通过；不封板——T1c 整体在 T1c-3 封板；M3 T1 整体未封板）**：
- 前置：T1c 只读 Preflight（r0 → r1 → r2，经外部复核后由用户裁决）。Q1 保守 R1（激活超时 5 s、最多 3 次；首次 `capability-invalid`
  也降级为 `unverified`；发出 reject 不视为 main 已完成清理）；Q2 SourceInspector 只读、Reparse 隐藏；Q3 main 的 `busy` 用不归因的
  通用提示；Q4 四层窗口安全；Q5 不新增 IPC；Q6 三阶段 B′（T1c-1 安全加固 → T1c-2 会话迁移 + UI 切换 + 旧 IPC 原子删除 →
  T1c-3 三平台人工 Open 冒烟与封板）；Q7 人工可操作项与自动化故障注入严格区分，dirty 会话恢复是 T4 的硬门；Q8 保留
  `score / index / diagnostics` 派生字段并做一致性正反测试。T1c-1 只实现 Q4（Q5 同样遵守）；Q1–Q3、Q7、Q8 属 T1c-2 / T1c-3 / T4。
- 代码：`b79172e`（`feat(editor): 完成 M3 T1c-1 窗口安全加固与生产渲染验证`），CI run 38215803880 attempt 1，macOS / Windows / Ubuntu
  全部 completed / success。16 个文件（+1233 −36）：新增 `src/main/security/windowSecurity.ts`（`wireWindowSecurity`：弹窗一律 deny；
  页面发起的主 frame 导航只放行可信页面身份；子 frame 导航一律拦截；webview 一律拦截；不 import electron）与 `vite.renderer.csp.ts`；
  `main.ts` 在 `createWindow` 顶层、加载页面之前无条件调用，产品没有开关；`vite.renderer.config.ts` 按 vite command 注入 CSP meta
  （build 用生产策略：script / style `'self'`、`font-src 'self' data:`（VexFlow 内嵌字体实测需要）、object / base / form / frame / child
  `'none'`；serve 只追加 React 刷新与开发样式的 `'unsafe-inline'` 和本机 HMR WebSocket）；smoke 与守卫改动见下。T0 / T1a / T1b 协议
  文件零改动，冻结清单 414 / 105 / 309 不变；`architecture.m3t1b2b` 只在 smoke 文件名单加 `casesSecurity.ts`（用户批准的第 17 个文件）。
- CI 三平台结果：npm test 145 个测试文件，macOS 8217 passed、Windows / Ubuntu 8216 passed + 1 项既有 skip；typecheck 与
  typecheck:electron-ipc 通过；codec macOS / Ubuntu 44/44、Windows 43 + 1 项既有 skip；fixture 105/105；真实窗口 IPC smoke
  **macOS 51（51 passed）、Windows 53（49 passed + 4 observed）、Ubuntu 52（47 passed + 5 observed）**，failed / skipped / unverified 均为 0；
  observed 只剩已裁决的 4 个 `real.*`（Windows / Linux）与 `risk.linux-force-crash-stall`（Linux）。判定规则零改动（守卫钉住判定器
  除用例清单外的内容哈希），T1b 用例全部保留且期望不降级。
- smoke 迁移（三平台均 PASSED）：窗口默认挂生产安全接线（与产品同一份实现）；`reject.subframe` 以测试专用 `off-for-sender-check`
  只关 `wireWindowSecurity`（`wireOpenIpcWindow` 与 main 的 mainFrame 鉴权照常），原断言不变；`risk.subframe-parent-bridge` 保留 ID，
  由 observe 收紧为 pass 硬门（同源子 frame 被 `will-frame-navigate` 拦下，无法经 parent 调用 Open，主 frame IPC 正常）；新增威胁对照
  `security.subframe-control`（`off-for-control`：不加固时子 frame 确实能经 `parent.museDesktop` 调到 main 的选择器）；新增 5 个独立
  子进程用例，在 runner 构建的**真实生产 renderer**（生产 CSP + 生产安全接线，放在含空格 / 中文 / `%41` / `#`（POSIX 另含 `?`）的路径）
  上运行：`prod.renderer-loads`（CSP 为生产策略且位于 head 最前、demo 渲染、启动期零控制台消息，带正向探针证明记录器有效）、
  `prod.popup-denied`、`prod.subframe-blocked`、`prod.inline-script-blocked`（CSP 证据只看 DOM 插入的内容是否执行，不依赖
  `executeJavaScript`）、`prod.navigation-blocked`。
- 本地验证（macOS）：上述全部 gate 与 smoke 51/51 PASS；安全变异 28 个静态 + 2 个真实 Electron（smoke 不挂安全接线、生产构建不注入
  CSP）全部被杀死（独立 worktree，主工作区零漂移）；独立 Deep Review 无 CRITICAL / HIGH（M1 与 LOW 项已修，M2「开发态 meta 位置」经
  Vite 开发服务器实测推翻），/check 无阻断。
- 人工辅助验收（2026-10-12，**由 Claude 经 Computer Use 操作、CDP 读取页面状态**，不是用户本人的人工冒烟，不计入 T1c-3 三平台人工
  Open 冒烟）：
  - 开发模式 HMR（`electron-forge start`）PASS：开发策略 CSP 位于 head 最前；HMR WebSocket 已连接且无 CSP 拒绝；修改 Toolbar 文案后
    `[vite] hot updated` 原地更新、页面未整页刷新、非默认缩放（125%）保持；旧 Open 取消后文档不变；Toolbar 已从备份恢复，`git diff` 为空。
  - 生产 CSP + Staff / VexFlow **PASS（限未打包生产构建）**：以 Forge 生产模式构建的 main（含安全接线、`devServerUrl` 为 undefined）
    与生产 renderer 在真实 Electron 44.3.0 中运行（`electron .`，file:// 页面）；CSP 为生产策略（不含 `'unsafe-inline'` 与 `ws:`）；
    经旧 Open 打开自建 Staff fixture，VexFlow 真实渲染（14 个 stavenote、三连音、连音线、Bravura 字体已加载）；DevTools 无 issue，
    CDP 复核除正向探针外无任何控制台消息或 CSP 拒绝。**这不是 packaged application smoke**：asar、Fuses 与正式安装包资源加载未验证。
- **正式打包未验证**：`npm run package`（sandbox 内外均试过）未产生 `out/` 应用，退出码 0；`DEBUG=electron-packager` 日志显示进程在
  electron-packager 解压 Electron zip（`electron-v44.3.0-darwin-arm64.zip`）之后、Finalizing 阶段直接退出，系统临时目录只留下未完成的
  模板。根因 **UNVERIFIED**（运行环境为 Node 24.16，是否与 Node 版本相关未确证）；属打包 / 分发阶段问题，T1c-1 未扩大范围处理。
- **已接受的残余风险**：
  1. 页面发起的导航被拦截时，Electron 先发 `did-start-navigation`，T1b 冻结的生命周期接线已执行 `resetOwner`：页面存活、URL 不变，但
     该窗口全部能力被**提前吊销**且页面收不到信号（用户裁决 A，不改 T1b）。三平台实测一致：被策略拦截的 file / http 目标均为
     `did-start-navigation` 先于 `will-frame-navigate` 拦截，generation + 1、active 清零、旧 token 失效，旁观窗口不受影响；Chromium 自己
     拒绝的顶层 `data:` 导航不触发 reset。`prod.navigation-blocked` 精确断言该模式并标记 ACCEPTED RISK。后续约束：T1c-2 的保守 R1
     不变——页面未观察到吊销信号不代表 main 授权仍有效；T4 普通 Save 必须由 main 重新验证授权，收到 `capability-invalid` 即降级为
     `unverified`；该风险列入 T1c-2 的会话恢复回归检查。若出现权限绕过、错误文件授权、跨窗口影响或不符合上述时序的新行为，立即 STOP。
  2. file:// 页面下 CSP `'self'` 在 Chromium 中匹配任意 file: URL，`script-src 'self'` 拦不住注入的 `<script src=file:///…>`；file://
     固有边界，以后可用自定义协议解决（未登记为本阶段任务）。
  3. srcdoc / about:blank 子 frame 的防护只依赖 CSP 继承：`will-frame-navigate` 不拦 srcdoc（实测）；去掉 CSP 的变异中 srcdoc 脚本确实
     经 parent 桥调到了选择器。
  4. 已在页面主世界执行的脚本（应用 bundle、依赖、`executeJavaScript`）仍能直接调用 `window.museDesktop`；CSP 与 frame / popup 拦截只
     阻止新脚本进入主世界和权限经 frame / opener 扩散，依靠「renderer 无 HTML 注入面」与依赖治理控制。
  5. 旧 `muse:open-score` 仍在（不鉴权、返回绝对路径与全文、有损解码）；完整 Open 安全闭环以 T1c-2 原子完成 UI 切换与旧 IPC 删除
     为准。**T1c-1 与 T1c-2 之间不得发布产品、打 tag 或分发安装包。**
- 带入 T1c-2 的事实：当前 renderer 生产产物确实包含 iconv-lite（构建产物中可见；开发模式控制台有「Module "stream" has been
  externalized」警告），即 Preflight P5，由 T1c-2 的 store 迁移与产物检查解决；Staff / VexFlow 在生产 CSP 下的渲染须在 T1c-2 补为自动化
  生产 UI E2E 硬门；T1c-2 必须同时完成 UI 切换与旧 IPC 删除。
- **Next**：等待用户批准 M3 T1c-2；不自动开始 T1c-2、T1c-3、T2、T4 或 T5。
- **补记（2026-10-12）**：T1c-2 已完成（见下节）：残余风险 5（旧 `muse:open-score`）已随 UI 切换原子删除；「带入 T1c-2 的事实」
  三项（iconv-lite 进入 renderer 产物、Staff / VexFlow 生产 UI E2E、UI 切换与旧 IPC 同时完成）均已兑现；风险 1（导航提前吊销）不变。

**M3 T1c-2 实际状态（2026-10-12，会话迁移与新 Open IPC 切换代码验收通过；不封板——T1c 整体在 T1c-3 封板；M3 T1 整体未封板）**：
- 代码：`d8cb04e`（`feat(editor): 完成 M3 T1c-2 会话迁移与新 Open IPC 切换`），基线 `0c82c75`，CI run 38220816649 attempt 1，macOS / Windows /
  Ubuntu 全部 completed / success。36 个文件（20 修改 + 16 新增）。T0 / T1a / T1b 协议文件零改动，冻结清单 414 / 105 / 309 不变；
  不新增 IPC、不改载荷语义；CSP、sandbox、contextIsolation 与窗口安全接线零放宽。
- Store 迁移（Q8）：`src/renderer/app/store.ts` 以 T0 `DocumentSession` 为唯一真源，另持 `capabilityTrust`（`none | trusted | unverified`）、
  派生 `score / index / diagnostics`、Open 视图与 zoom；写入会话的 `setState` 只在 `commitSession`（单次 set，派生字段同次重算），
  `downgradeCapabilityTrust` 只把 trusted 降为 unverified；`storeConsistencyProblems` 做派生字段一致性正反测试。renderer 只经 parse façade
  `formats/jcxParse` 进入格式层。新增 `src/renderer/app/editor/sessionFactory.ts`（纯逻辑）：demo 会话 documentId 0；`prepareCandidate`
  校验 main 的文档事实与票据后 `createDocumentSession → loadJcx(source, { sourceEncoding: writeEncoding }) → acceptParsedSnapshot`；
  exact source 不 trim、不剥 FEFF，byteBom 只取自 main，displayPath 只用于 `title`。
- UI 切换（Q1–Q3，保守 R1 不变）：新增纯状态机 `openTransaction.ts`（单飞；`openDocument` 不设超时；`activateDocument` 每次 5 s、最多 3 次
  （含首次）同票重试；只有当前尝试的失败推进预算，任何尝试的明确应答都终结事务；**只有 activate ok 才提交**；superseded / open 抛错 /
  `capability-invalid`（含首次）/ `document-mismatch` / 预算耗尽降级为 unverified，耗尽时尽力 reject 且不视为 main 已清理；canceled /
  failed / busy 不降级）与 `openController.ts`（模块级，不依赖组件生命周期；畸形应答 fail closed；renderer 中只有它访问 `museDesktop`）。
  Toolbar：Open 按钮按相位禁用与改文案，文件状态显示 displayName / 编码 / BOM / 往返安全 / 授权未确认，中文提示（busy 不归因、错误
  文案不含路径）；SourceInspector 只读，Reparse 隐藏（Q2）。
- 旧通道原子删除：`muse:open-score` handler、旧 decoder、main 的 fs / iconv 导入、preload / shared 中的旧方法与类型全部删除；桥恰为
  `openDocument / activateDocument / rejectDocument`；main 不再直接 `ipcMain.handle`。守卫：src 与 `tests/electron` 中旧标识零出现。
- Renderer 生产产物检查（新 CI 步骤，三平台在 npm test 之后运行）：`npm run check:renderer-bundle`（`scripts/m3/rendererBundleCheck.ts`）
  在系统 Node 子进程中做真实生产构建，按 Rollup moduleIds 与产物文本拒绝 iconv-lite / safer-buffer / 浏览器外置 Node builtin / 格式层总入口 /
  serializer / codec / main / preload，要求关键模块存在（防空构建）、生产 HTML 带 CSP 且无开发放宽。三平台结果一致：modules=260、
  formats=51、assets=1、problems=0。`Module "stream" has been externalized` 根因：旧 store → `formats/jcx/index.ts` 再导出 `serializeJcx`
  → `serialize/encodeJcx.ts` 导入 iconv-lite（流式 API 依赖 stream）；迁移到 façade 后开发模式（CDP）实测不再出现，CI 日志 0 次。
- 测试：新增 `tests/unit/app/**`（sessionFactory、openTransaction 完整转换表、store、openController、协议级交错 (a)–(j) 使用真实
  `registerOpenIpc`，含物理 / 逻辑两类 busy）、`architecture.m3t1c`（façade 白名单、旧标识零出现、桥 3 个方法、main 无 fs / iconv /
  `ipcMain.handle`、`museDesktop` 唯一访问点、会话写入唯一入口、纯模块依赖与全局使用、SourceInspector 只读、无 Reparse / Save）、
  `rendererBundleCheck`（含 Windows 盘符 / 反斜杠）、`ipcFaults`（透明性：交给生产 `registerOpenIpc` 恰好 3 个通道、open / reject 未包装；
  使用范围）。真实窗口 smoke 新增 8 个生产 UI 用例（DOM 点击产品按钮）：`ui.open-commit`、`ui.cancel-keeps`、`ui.decode-failure-keeps`、
  `ui.reload-isolation`、`ui.staff-render`（生产 CSP 下 VexFlow 14 个 stavenote + Bravura）、`ui.activation-held-retry`、
  `ui.activation-unresolved`、`ui.win-unc`（仅 Windows）。激活应答扣留只在 smoke harness（`tests/electron/ipcSmoke/ipcFaults.ts`）：生产
  handler 照常执行，只扣住应答。T1b / T1c-1 守卫迁移只收紧，T1b 用例全部保留且期望不降级，判定规则零改动。
- CI 三平台结果：npm test 154 个测试文件，macOS 8357 passed、Windows / Ubuntu 8356 passed + 1 项既有 skip；typecheck 与
  typecheck:electron-ipc 通过；renderer bundle check PASS；codec macOS / Ubuntu 44/44、Windows 43 + 1 项既有 skip；fixture 105/105；
  真实窗口 IPC smoke **macOS 58（58 passed）、Windows 61（57 passed + 4 observed）、Ubuntu 59（54 passed + 5 observed）**，failed /
  skipped / unverified 均为 0；observed 只剩已裁决的 4 个 `real.*`（Windows / Linux）与 `risk.linux-force-crash-stall`（Linux）；
  `ui.*` 全部 PASSED，Windows `ui.win-unc` 实际通过（未落到 unverified）。
- 本地验证（macOS）：上述 gate 与 smoke 58/58 PASS；变异 36 个，35 个被杀死、1 个等价（S02：`candidate === null` 守卫由 S03 被杀死证明有效；
  另 D09 同时被产物检查抓住，X02 补强后被杀死）；独立 Deep Review 无 CRITICAL / HIGH：M1（`ui.reload-isolation` 旧请求「未留下能力」只靠
  固定等待，可能假通过）改为先等 main 中旧选择器 settle、重开后断言全部能力（含 pending）恰好 1 条 active；M2（ipcFaults 透明性守卫
  不足）补真实 `registerOpenIpc` 测试并经变异验证；LOW 中错误码文案表改为对 `OpenDocumentErrorCode` 穷尽、UI 等待在初始读取失败时
  不再退化为恒真；/check 删除控制器未使用的 `prepare` 注入，无阻断。
- 已知 LOW（未修，记录在此）：
  1. `openController` 的副作用若同步抛错，视图不发布（按钮可能停在非 idle 相位）；当前副作用只有 store setState，路径不可达。
  2. 事务被更早尝试的迟到 ok 终结后，当前尝试的 5 s 定时器不取消（触发时被状态机忽略，无害）。
  3. Toolbar 订阅整个 `session`：T1c-2 只在提交时变化；T3 源码编辑落地后应改为细粒度选择器，避免每次按键重渲染 Toolbar。
  4. 「1 MiB」文案与 main 的 `MAX_DOCUMENT_BYTES` 重复（renderer 不得导入 main）。
  5. `commitSession(session, trust)` 不阻止 demo + trusted 的组合（唯一调用方是控制器，只以 trusted 提交 Open 的会话）。
  6. smoke `ui.activation-unresolved` 结尾的固定 300 ms 等待只可能让用例偶发失败，不会假通过。
- 残余风险：T1c-1 的风险 1–4 不变（导航提前吊销为 ACCEPTED RISK，T1c-2 回归检查确认保守 R1 的处理：页面未观察到吊销不代表授权有效，
  首次 `capability-invalid` 也降级）；打包问题（`npm run package` 不产出应用，根因 UNVERIFIED）未处理，**T1c-2 结果不是 packaged
  application smoke**；T5 对话框孤儿、Linux forceCrash、AppArmor / SUID、dirty 会话恢复（T4 硬门）均不在本阶段。
- T1c-3 前置：三平台（macOS / Windows / Ubuntu）**用户本人**在真实桌面中经产品 UI 做人工 Open 冒烟（Q7：人工可操作项与自动化故障注入严格
  区分，激活扣留 / 预算耗尽只由自动化覆盖），至少覆盖：正常打开 UTF-8 / GB18030 / 带 BOM 文件并核对显示名、编码与谱面；取消对话框文档不变；
  解码失败提示且文档不变；连续打开两份文件；对话框打开时刷新页面后再 Open 得到 busy 提示；Staff / VexFlow 在生产构建下渲染；Windows UNC
  路径（如环境允许）。README / CHANGELOG 在 T1c-3 Seal 时同步。
- **Next**：等待用户批准 M3 T1c-3；不自动开始 T1c-3、T2、T4 或 T5，不宣布 T1c 或 M3 T1 SEALED。
- **补记（2026-10-12）**：上面的「T1c-3 前置」是当时的要求，保持原文；T1c-3 实际按用户批准的修订标准执行，见下节「验收范围修订」。

**M3 T1c-3 实际状态（2026-10-12，人工验收按修订后的阶段 Seal Gate 完成；T1c 与 M3 T1 整体 Seal candidate——该 docs-only seal 提交的三平台 CI success 后正式 ✅ SEALED）**：
- 授权：2026-10-12 用户批准 T1c-3（只覆盖验收准备与执行）；同日先后裁决阶段 A（基线、fixture、流程准备）/ B（macOS 实测）的结果与验收范围修订（见下）。
  清单按 Preflight r2 §16.4 的 M1–M9（Preflight 报告未入库，要点见上文「M3 T1c-1 实际状态」）：M1 打开 UTF-8 与 GB18030 中文文件；M2 打开对话框后取消；
  M3 选择文件后 Promise settle、按钮恢复；M4 打开 A → Open 取消 → A 正常 → 打开 B；M5 UTF-16 / 非法 GB18030 / 超 1 MiB 各自提示且文档不变；
  M6 无权限文件（macOS / Linux）；M7 对话框打开时尝试 Reload 或关闭父窗口；M8 对话框打开时重复 Open 只有一个对话框；M9 UNC 路径（Windows）。
- 验收工作目录在仓库外、不提交：`~/muse-acceptance/m3-t1c3/`（MATRIX、REPORT-macos、AUTOMATION-MAP、FIXTURES、FINDINGS、RUNBOOK-windows / ubuntu、
  传输包、evidence），供后续平台补测使用。11 个自建 fixture（UTF-8 / GB18030 中文、UTF-8 BOM、Staff、UTF-16、非法 GB18030、1,048,577 字节超限、
  连续打开 A / B、`chmod 000`、UNC），SHA-256 见 FIXTURES.md；失败类 fixture 经生产 `openDocumentAtPath` 确认实际错误分支，不按文件名判断。
- **macOS 真实 GUI 人工辅助验收**（执行者：Claude 经 Computer Use 操作真实 Electron 窗口与原生 NSOpenPanel，页面状态与控制台由只读 CDP 读取，
  不用 CDP 点击、调 IPC 或伪造对话框；用户 2026-10-12 接受为人工辅助验收证据）。环境：macOS 15.3.2 arm64，Electron 44.3.0，基线 `1cb10dc`，
  **未打包生产构建**（`npm run package` 的 Forge 生产构建产物 + 人工把 renderer 复制到 main 加载路径，逐文件 SHA-256 一致，见 F1；生产 CSP，
  无开发服务器）。结果：
  - M1 PASS：UTF-8 与 GB18030 中文标题 / 歌词正确，状态栏文件名与编码正确，只读源码面板与投影视图逐字一致；BOM 文件显示「utf-8 · BOM」；
    Staff：14 个音符、三连音与连音线、Bravura 已加载。M2 PASS（取消后会话、授权、源码不变，再次 Open 正常）。M3 PASS（以 DOM 状态判定收束，
    不以固定等待为成功判据）。M4 PASS（A 在取消后不变，随后切换到 B）。M5 PASS（UTF-16 / 非法 GB18030 / 超 1 MiB 三条提示正确、不含路径，
    会话与谱面不变，失败不消耗 documentId，之后重新打开有效文件成功）。M6 PASS（`chmod 000` 文件可在对话框中选中，提示权限不足，会话不变）。
  - M7 **N/A（系统模态阻止操作，有证据）**：sheet 期间菜单 Reload 与 Cmd+R 不重载页面，关闭按钮禁用，File → Close Window 无效，Cmd+W 被对话框
    当作取消；之后 Open 正常。M8 PASS：重复点击 Open 与 Cmd+O 后始终只有一个对话框。M9 不适用（仅 Windows）。
  - 控制台全程零错误、零异常、零 CSP 拒绝（正向探针证明记录器有效）。
  - **人工观察与自动化断言分开**：GUI 无法直接观察的内部事实（DocumentSession、main capability、main active documentId 与 renderer 一致、
    会话内 exact source 的开头 U+FEFF）只以真实 Electron E2E（`ui.open-commit`、`ui.activation-held-retry`、`ui.reload-isolation` 等）与单测补充
    证明，不写成人工结论。
- **验收范围修订（2026-10-12，用户正式批准；优先于此前要求三平台真实桌面人工验收的指令）**：
  - 原要求：Preflight r2 §16.2「T1c-3：人工验收与封板」第 1 条（三平台人工清单每项有环境、步骤、预期、结果、证据和结论，由用户签字）与 §16.4
    三平台人工清单；上文「M3 T1b 整体实际状态」Seal Preflight 裁决 1（人工冒烟延期至 T1c，是 M3 T1 整体 Seal 的必过硬门，子项 1–8，
    且「缺少证据时不能将 T1 整体标为 SEALED」）；本文 T1c-2 小节「T1c-3 前置」（执行者为**用户本人**）。这些原文保持不改，作为历史记录。
  - 调整原因：没有可用的 Windows x64 / Ubuntu x64 真实桌面；用户明确拒绝安装虚拟机，并决定不使用 Ubuntu VPS 完成本次验收（本机 Apple Silicon
    虚拟机只能是 ARM64，与 x64 CI 也不一致）。
  - 新标准（M3 T1 阶段 Seal Gate）：macOS 以上述真实 GUI 人工辅助验收为依据，**执行者由「用户本人」改为「Claude 经 Computer Use 操作、
    用户接受为人工辅助验收证据」**（「M3 T1c-1 实际状态」中「不是用户本人的人工冒烟，不计入 T1c-3」指的是 T1c-1 那次验收，不受影响）；Windows / Ubuntu 以 T1c-2 三平台 CI 为阶段验收依据——代码 run
    38220816649、文档 run 38221319092，真实窗口 smoke macOS 58 passed、Windows 57 passed + 4 个已裁决 observed、Ubuntu 54 passed + 5 个已裁决
    observed（failed / skipped / unverified 均为 0）。**Windows / Ubuntu 真实 GUI 人工验收没有执行，不是 PASS**，状态记为「未执行（以 CI 为阶段依据）」。
    T1b 裁决 1 子项的去向：1–4 由 macOS 人工辅助验收（M1–M5）覆盖；5（reload 后旧对话框的恢复）在 macOS 被 sheet 模态阻止（M7 N/A），
    由 `real.reload-keeps-dialog`、`ui.reload-isolation` 自动化覆盖；6（对话框未 settle 时同窗口返回 busy）在 macOS 上 sheet 模态与按钮禁用使第二次
    请求根本发不出（M8 只观察到「始终一个对话框」，没有人工观察到 busy 应答），busy 由 `dialog.logical-busy`、`ui.reload-isolation` 自动化覆盖；7（不丢失未保存文档）在 T1c 尚无编辑能力，属 T4 硬门；8（Windows / Linux
    已知不 settle 情形的人工记录）与 Windows / Linux 部分一并延期到发布前硬门（CI 中仅有 `real.*` observed 记录）。
    裁决 1 中「缺少证据时不能将 T1 整体标为 SEALED」一句，由本修订（用户 2026-10-12 批准）取代为上述阶段 Seal Gate。
  - 延期约束：Windows / Linux 真实桌面 GUI 人工验收调整为**对应平台产品发布前的强制硬门**，必须在真实打包应用上执行，CI 不得永久替代；
    验收目录中的 RUNBOOK-windows / RUNBOOK-ubuntu 与传输包保留供届时使用。
- **构建 / 打包待解决问题（两个独立问题，本轮不修复，不宣称根因）**：
  - **F1**：Forge 生产构建把 renderer 输出到 `src/renderer/.vite/renderer/main_window/`，生产 main（`package.json` main = `.vite/build/main.js`）
    加载 `.vite/build/../renderer/main_window/index.html`（`src/main/main.ts:15`），两者错位；未打包运行依赖人工复制，**这不是产品的运行方式**。
    推测与 `vite.renderer.config.ts` 的 `root: 'src/renderer'` 有关（UNVERIFIED）。
  - **F2**：`npm run package` 退出码 0，但没有产出 `out/` 应用（打包器在 Finalizing 阶段退出；T1c-1 起持续复现）。根因 UNVERIFIED，不归因于 Node 24。
  - asar、Fuses、签名、打包应用启动均**未验证**；`production build GUI PASS ≠ packaged application PASS`。
  - 约束：F1 / F2 必须在 **M3 整体 package smoke 与 M3 Seal 之前**调查并完成必要修复，不得推迟到 M6；修复改动构建配置，需单独 preflight 与用户批准；
    各平台产品发布前还必须通过真实打包应用的启动与 GUI 验收。
- 修订后 Seal Gate 核对：M1–M9 macOS 已完成或有 N/A 证据 ✓；Windows / Ubuntu 按修订标准以三平台 CI 为阶段依据 ✓（真实 GUI 未执行，已列为发布前硬门）；
  三平台 CI 无回归 ✓（38220816649、38221319092）；T1c-1 / T1c-2 已验收事实不变 ✓；旧 `muse:open-score` 在 src、smoke 与生产产物中零残留 ✓；
  无阻断性缺陷 ✓；已接受风险与发布约束已记录 ✓；README / CHANGELOG / HANDOFF 同步（本提交）✓；最终独立 review 与 /check 在本提交前完成 ✓。
- 阶段状态：T1c-1 已验收；T1c-2 已验收；T1c-3 按修订标准完成；**T1c 与 M3 T1 整体 Seal candidate**（本 docs-only seal 提交的三平台 CI success 后正式
  ✅ SEALED）；M3 T2–T9 NOT STARTED；**整个 M3 未封板**；**产品正式发布未批准**（不发布、不打 tag、不分发安装包）。
- 残余风险与后续硬门（不变或新增登记）：导航被拦截时能力提前吊销（裁决 A，ACCEPTED RISK）；T1c-1 风险 2–4 不变（file:// 下 CSP `'self'`
  匹配任意 file: URL；srcdoc / about:blank 子 frame 的防护只依赖 CSP 继承；已在主世界执行的脚本仍能直接调用 `window.museDesktop`）；T4 普通 Save 必须由 main 重新验证授权；旧 dirty 会话在
  激活不确定下的安全恢复是 T4 preflight 与 T4 DoD 的硬门；T5 原生对话框孤儿 / 关窗后不 settle（Windows / Linux `real.*` observed）与 macOS sheet
  和 `destroy()` 的冲突；Linux forceCrash 半退出；Linux 安装包 AppArmor / SUID；真实 Windows ACL 拒绝只有单测；T1c-2 的 6 条 LOW；F1 / F2；
  Windows / Linux 真实 GUI 人工验收（发布前硬门）。
- **Next**：本 seal 提交三平台 CI 全绿后，T1c 与 M3 T1 正式 ✅ SEALED；之后 Next = **M3 T2 History 核心（撤销 / 重做）**，须由用户单独授权，
  不自动开始 T2–T9。
- **补记（2026-10-14）**：seal 提交 `05359f0` 的 CI run 38233013156 attempt 1 三平台 success，T1c 与 M3 T1 ✅ SEALED。T2 见下节。

**M3 T2 实际状态（2026-10-14，History Core 代码验收通过；Seal candidate——本 docs-only seal 提交的三平台 CI success 后正式 ✅ SEALED；整个 M3 未封板）**：
- 过程：只读 Preflight r0 → r3（两轮独立审查；用户裁决 Q1–Q7、C1–C2，并提出 r3 修订 R3-H1 守卫未来兼容性、R3-H2 无变化事务的选中处理）→
  正式实现授权 → 本地门禁、变异、独立审查、/check → 代码提交 → 三平台 CI。Preflight 报告保存在会话 scratchpad（未入库），关键裁决记录在本节。
- 代码：`1b2a1cf`（`feat(editor): 完成 M3 T2 Unified History 核心`），CI run 38559027099 attempt 1，macOS / Windows / Ubuntu 全部
  completed / success。17 个文件（+2105 −1）：新增 `src/editor/history/{types,stack,selection,coalesce,history}.ts`（525 行）、
  `tests/unit/editor/history.{stack,coalesce,selection,checkpoint,bytes,failure,noop,property,scale}.test.ts`、`architecture.m3t2.test.ts` 与测试辅助
  `historyKit.ts`；修改 `architecture.m3t0.test.ts` 的一个目录断言（Q1）。T0 / T1 合同（类型、reducer、`transformSourceRange`、源码不变量、
  选中合同）、冻结清单 414 / 105 / 309、renderer / main / preload / shared / `package.json` / CI 均未改动；不新增 IPC。
- **尚未接入**：T2 只是纯 History Core，renderer、store、SourceInspector、菜单与快捷键都没有接入（T3 范围）；**产品界面中的撤销 / 重做目前不可用**，
  源码面板仍为只读。
- 能力：
  - HistoryState 与 DocumentSession 并列，由 `documentId`、`headVersion`、`headSource` 绑定；绕过 History 的写入（含同版本不同文本的分叉配对）一律拒绝。
  - 所有 source 变化都经 T0 `applySourceTransaction`：新事务校验 baseVersion；undo / redo 用当前 sourceVersion，版本严格递增，源码不变量照常由
    reducer 重新校验（已证明逆补丁对四条不变量封闭）；不新建补丁引擎、不存 dirty、不读写 saved。
  - 栈为持久化单链表：压栈、出栈、替换栈顶 O(1)，旧状态结构共享、可作不可变快照（每次编辑整体仍为 T0 reducer 的 O(n)）。
  - 合并：连续插入、向后删除、向前删除三类单补丁代数合成（组内恒为 1 个补丁，严格互逆）；要求同类、单补丁、折叠 source 光标、位置相邻、
    窗口内（D3 约 1 s，严格小于；时间戳由调用方注入）、选中连续；插入或删除换行结束合并组（C1）；可视化命令永不合并、`coalesceKey` 只存储（Q6）；
    Save、blur、光标跳转、IME 开始由调用方调用 `endCoalescing`。
  - 选中：`selectionBefore` 校验 basisVersion 后按字段拷贝入栈；提交时由 T2 计算候选 `selectionAfter`（Q2：语义目标被纯删除覆盖即清空，source /
    document 折叠；Q7：源码输入替换单个完整非折叠 source 选区时为补丁结束位置的折叠光标）；undo / redo 恢复存储选中，不做第二套映射；候选仍须由
    T6 / T7 做 §17.4 校验。
  - 无变化事务（Q4 / R3-H2）：先经 T0 全部校验再判断文本是否变化；不入栈、不清 redo、版本不变；选中可按 Q7 更新，选中变化时结束合并组。
  - 失败时不返回任何新的 session / history / selection。
- 裁决摘要：Q1 只把 m3t0 的「恰好四个目录」改为「四个 T0 目录都存在」，m3t2 不设目录白名单（R3-H1），只精确拒绝 `histroy` 等错误拼写；Q2 候选由
  T2 计算；Q3 三类单补丁代数合成、不设补丁上限；Q4 无变化事务返回成功；Q5 暂不设历史深度上限；Q6 可视化命令不合并；Q7 见上；C1 换行双向截断合并；
  C2 V8 子串内存风险接受。
- CI 三平台结果（run 38559027099）：npm test 164 个测试文件，macOS 8489 passed、Windows / Ubuntu 8488 passed + 1 项既有 skip（`nodeFileSystem.test.ts`）；
  其中 T2 history 测试 107 个、`architecture.m3t2` 15 个、`architecture.m3t0` 82 个（扫描新增 history 文件 +10）、冻结清单 423 个均在三平台执行通过；
  typecheck 与 typecheck:electron-ipc 通过；renderer bundle check PASS（modules = 260 不变）；codec macOS / Ubuntu 44/44、Windows 43 + 1 项既有 skip；
  fixture 105/105；真实窗口 IPC smoke macOS 58 passed、Windows 57 passed + 4 个已裁决 observed、Ubuntu 54 passed + 5 个已裁决 observed（与 T1 一致）。
  （代码提交说明中写的「132 个用例」有误，以实测为准：history 9 个文件 107 个 + `architecture.m3t2` 15 个 = 122 个。）
- 本地验证（macOS）：上述门禁全部通过；变异测试在独立 worktree 执行，代码变异 43/43 杀死，守卫变异全部按预期（合法的 `locator` 目录不被拒）；
  随机性质测试 3 个种子 × 800 步（设防空跑下限）；独立对抗审查无 CRITICAL / HIGH，2 个 MEDIUM（测试缺口）已补；/check 无阻断。
- 残余风险与后续：
  1. C2（已接受）：V8 可能让较长子串保留整份旧版本 source，真实内存可能高于「只记补丁」；不使用引擎相关的复制技巧。
  2. Q5（已接受）：不设历史深度上限，长会话内存随编辑总量增长；若需要上限另行裁决（归属 History，需更换栈结构）。
  3. T3 preflight 须确认：`document` 类选区不触发 Q7（全选应以何种选区表示）；Q7 只对非折叠选区生效，caret bias 为 `before` 的折叠光标插入后
     停在插入文本之前（走 T0 insert-at-caret 规则）。
  4. m3t0 不再拒绝意料之外的 editor 目录（R3-H1 有意取消）：新目录仍受 m3t0 依赖 / 运行时 / 平台类型守卫约束，目录命名由各阶段 preflight 管理。
  5. 不变：Windows / Linux 真实 GUI 人工验收是对应平台发布前的强制硬门；F1 / F2 构建打包问题须在 M3 整体 package smoke 与 Seal 前解决。
- **Next**：本 docs-only seal 提交三平台 CI 全绿后，T2 正式 ✅ SEALED；之后 Next = **M3 T3**（源码输入 + 解析调度，§22）只读 preflight，
  须由用户单独授权，不自动开始 T3–T9。
- **补记（2026-10-21）**：seal 提交 `5363d38` 的 CI run 38562968395 三平台 success，**T2 ✅ SEALED**。上面残余风险第 3 条已在 T3 Preflight r3 中处理：
  T3 的选中只有 `none` / `source` 两种（全选以 `source` 选区表示，由 `architecture.m3t3` 守卫钉住），不产生 `document` 类选区。T3 见下节。

**M3 T3a 实际状态（2026-10-21，编辑状态、历史接线与解析调度：实现与 CI Gate PASS，已合并 main；T3b / T3c NOT STARTED，T3 整体未封板）**：
- 过程：T3 只读 Preflight r0 → r3（多轮内部独立审查 + 两轮外部审查（GPT）；增设「原版研究证据与 T3 设计对照」，研究资料只读、clean-room，不入库）→
  实施 Gate 附录 v2（GPT：Conditional Ready；T3 拆为 T3a 状态 / 调度 / 安全 → T3b 菜单 / 桥 / 状态栏 → T3c 可编辑 / IME / GUI，各子阶段不单独封板）→
  T3a 正式实施授权（Gate v2 §7：26 个文件 + 1 个可选拆分）→ SP-HMR-P → 实现 → 本地门禁、变异、独立审查、/check → 外部复核（GPT 第一轮
  1 HIGH / 2 MEDIUM / 1 LOW，定点修复 r3b；r3b 最终复核 PASS，0 CRITICAL / 0 HIGH / 0 MEDIUM）→ 提交与三平台 CI → PR 合并。Preflight、Gate 附录、
  spike 证据与复核材料保存在会话 scratchpad 与外部复核包（未入库），关键结论记录在本节。
- 用户裁决（T3 Preflight r3 / Gate v2）：Q1–Q7 已裁决（Q2 撤销派发方案 B 以 SP-KEY 实测为条件，Q3 以 SP-UNLOAD 实测为条件）；**Q8（IME 尾随事件规则）
  未最终裁决**；**Q9（macOS 优先及限定范围 Seal）待最终裁决**。用户没有 Windows / Linux 真实桌面：开放编辑按 G4-macOS / G4-Windows / G4-Linux
  分平台门控，不得以 Windows CI、虚拟机或 VPS 代替真实 GUI 验收；CI 合成键盘 / CDP IME 只称自动化测试，不称实机验收。
- 提交：功能提交 `ffd37c9`（`feat(editor): 完成 M3 T3a 编辑状态、历史接线与解析调度`，父 `5363d38`），CI run 39581666437；PR #1 以 rebase 合并
  （PR CI run 39585211059）为 main `087dc36`（代码树与 `ffd37c9` 完全相同），main CI run 39585682584；三次均 macOS / Windows / Ubuntu 全部 success。
  25 个文件（+3181 −61）：修改 `src/renderer/app/store.ts`、`src/renderer/app/editor/{openTransaction,openController}.ts`、`src/renderer/main.tsx`、
  `vite.renderer.config.ts`；新增 `src/renderer/app/editor/{editorTransitions,parseSchedule,parseController,editorController,unloadBlocker}.ts`、
  `src/renderer/app/fatalError.ts`、`vite.renderer.reload.ts`；测试 / 守卫 13 个（新增 `architecture.m3t3`；历史守卫只按授权修改
  `architecture.m3t1c.test.ts:139-140` 与 `store.test.ts:78`）。`src/editor/**`、T0 / T2 合同、main / preload / shared、SourceInspector / Toolbar / App、
  global.css、smoke 与 scripts、冻结清单均未改动；不新增依赖、不新增 IPC。
- **源码面板在所有平台仍为只读**：T3a 不开放编辑，`imeView()` 恒为 `idle`，Q8 的 settled 规则与 Q9 的平台门控都未实现；界面中的撤销 / 重做入口
  （菜单、快捷键、状态栏）属 T3b。T3a 完成不代表编辑功能已开放。
- 能力：
  - Store / History / Selection 接线：会话、History、选中成对存放，只经原子写入函数在同一次 `set()` 中替换（`commitSession` / `applyEditorStep` /
    `publishParsedSession` / `setEditorSelection`）；`applyEditorStep(core, base)` 对计算基线的 session / history / selection 做同一性 CAS，
    旧分支的结果即使版本恰好 +1 也拒绝（`base-changed`）；只有 History 调用 `applySourceTransaction`（m3t2 守卫不变）。
  - 版本化解析：stale 快照合法（谱面保留最后一份快照），来自未来版本的快照是一致性错误；500 ms debounce 解析调度，显式 Reparse 强制解析（同版本换快照），
    组字期间不解析，文档替换时取消定时器，undo / redo 写入成功后立即解析；发布解析结果只替换 `parsed` 与派生字段。
  - 编辑命令唯一入口 `editorController`：undo / redo / Reparse 记录派发来源；Open 进行中（`replacementPending` 同步标志）或组字中时忽略并提示；
    写入被拒或写入后的解析异常归入编辑器错误（开发期经微任务异步重抛，生产只记录）。
  - Open 安全防线：dirty 或组字时拒绝 Open；`opened` 时已 dirty 只丢弃 pending 候选；激活成功、提交前先结束组字再读 dirty，dirty 则不提交、reject 已激活候选
    并降级授权；全部回调与 `open()` 经统一异常边界按事务阶段 fail closed（`controller-failed` / `commit-failed`）——只有 store 写入失败才撤回新能力并降级
    旧能力，会话已提交之后的异常只报告。
  - beforeunload 与根错误：模块级 beforeunload 阻止器在 `createRoot` 之前安装，dirty 或组字时阻止；React 根错误回调只记录与致命处理；根卸载后在 React 之外
    显示致命提示（插入 body 最前并经 CSSOM 固定在视口顶部，随 dirty 更新文案，不放宽 CSP，不写「先保存」）。
  - Vite 8 开发期整页刷新：`hotUpdate` 插件（`apply: 'serve'`；Vite 8 中 `decline()` 是空操作）把 renderer 模块更新改为整页刷新，避免同一页面出现第二个
    store 实例；dirty 时由 beforeunload 拦下；生产构建不受影响。
- CI 三平台结果（run 39581666437；PR CI 39585211059 与 main CI 39585682584 结果相同）：npm test 172 个测试文件、8662 个用例——macOS 8662 passed，
  Windows / Ubuntu 8661 passed + 1 项既有 skip（`nodeFileSystem.test.ts`，与 T2 seal CI 38562968395 相同）；其中 `architecture.m3t3` 14 个、
  `architecture.m3t1c` 46 个、冻结清单 423 个在三平台通过；typecheck 与 typecheck:electron-ipc 通过；renderer bundle check PASS（modules = 275，
  原 260，增加的是 T3a 新模块）；codec macOS / Ubuntu 44/44、Windows 43 + 1 项既有 skip；fixture 105/105；真实窗口 IPC smoke macOS 58 passed、
  Windows 57 passed + 4 个已裁决 observed、Ubuntu 54 passed + 5 个已裁决 observed（与 T1 / T2 一致）。以上均为自动化 CI，不是真实 GUI 验收。
- 本地验证（macOS，Claude 执行）：上述门禁全部通过；SP-HMR-P（平台可行性）与 SP-HMR-I（产品集成，真实 Forge 7.11.2 + Vite 8.3.0 + Electron 44.3.0）：
  clean 时整页刷新，dirty 时整页刷新被阻止且 store 不重建，局部热替换 0 次（dirty 由隔离夹具注入，不是可编辑 UI 的端到端验证）；独立 worktree 变异测试；
  独立审查与 /check；生产构建中根卸载后致命提示位于首屏、CSP 违规 0 次。
- 遗留技术债与后续 Gate：
  1. CAS 真实基线：后续源码输入接线（T3c）必须以当次计算所依据的真实 base 调用 `applyEditorStep(core, base)`，不得从最新 store 临时拼凑；
     `setEditorSelection` 目前只检查会话身份，接入 DOM 选区异步事件前须验证选区事件交错，避免覆盖较新的 Selection / History。
  2. Open 提交身份：控制器的 `committed` 判据按 documentId，依赖每次 Open 的文档 id 唯一；扩展重载、恢复或保存协议时复核。报告器、判定器或替换标志
     setter 持续抛错等二级故障不保证全部恢复，不得表述为形式化证明。
  3. Windows / Linux 真实 GUI 与 IME 未验收（G4-Windows / G4-Linux 硬门）。
  4. beforeunload 依赖页面已有用户激活（Chromium 实测）：对没有用户激活的页面与主进程强制退出不提供数据保护；关窗 / 退出路径待 T3c 的 SP-UNLOAD 实测。
  5. 测试维护：`tests/unit/app/openController.test.ts` 544 行（超过约 350 行的约定），拆分属可维护性债务，需单独授权。
  6. 不变：F1 / F2 构建打包问题须在 M3 整体 package smoke 与 Seal 前解决；T3–T5 只允许开发构建，不批准正式发布。
- 阶段边界：T0–T2 ✅ SEALED；T3a 实现与 CI Gate PASS、已合并 main；**T3b / T3c NOT STARTED，T3 整体未封板（NOT SEALED）**；Q8 / Q9 待裁决；
  SP-KEY-P 尚未执行；Windows / Linux 真实 GUI 待验收；F1 / F2 未解决。
- （以上为 T3a 合并时的状态；SP-KEY-P 与 T3b 已于 2026-10-23 完成，见下节。）当时的 Next：从 T3b 前置验证 **SP-KEY-P（macOS）** 开始：仓库外独立 Electron 44.3.0 脚本、真实物理键盘，
  验证 `before-input-event` 对 Cmd+Z / Shift+Cmd+Z 的触发顺序与唯一派发、`preventDefault` 后原生编辑与菜单加速键不触发、`triggeredByAccelerator`、
  DevTools 焦点、keyDown / keyUp 与 auto-repeat、一种非 QWERTY 布局，以及合成按键是否走同一事件链（只决定 CI 覆盖面）；出现 0 次或 2 次派发、
  菜单焦点误判等无法解释的问题即 STOP，重新裁决 Q2。T3b 正式编码需另行授权；不自动开始 T3b / T3c。

**M3 T3b 实际状态（2026-10-23，菜单命令桥、快捷键与编辑状态栏：实现与三平台 CI 通过，已合并 main；T3c NOT STARTED，T3 整体未封板）**：
- 过程：SP-KEY-P（macOS 平台可行性 spike，仓库外一次性 Electron 44.3.0 脚本）→ T3b 只读实施方案（GPT 复核 Conditional Ready，裁决 Q-B1～Q-B4、
  修订 R1～R3）→ 编码 → 本地 8 条验收 → SP-KEY-I（产品集成实机复验）→ 独立变异 → 独立代码审查与 `/check` → GPT 复核 Conditional PASS →
  功能提交 `6bf8faf`（父 `269cd38`）与三平台 CI → PR #2 rebase 合并为 `dfd3fcf`（文件树与 `6bf8faf` 完全相同）。
- 用户裁决：
  - Q-B1：renderer 内部 `HistoryDispatchSource` 增加 `'status-bar'`（只用于状态栏「重新解析」），跨进程 `MenuCommandSource` 仍为三值。
  - Q-B2：方案 §2 文件范围（含 `editorStatus.ts`、smoke `windows.ts` / `context.ts`、`editorController.ts` 类型）。
  - Q-B3（修订）：DevTools 有焦点时 Undo / Redo / Reparse / Open 的**菜单加速键**一律不派发，显式点击可以派发。
  - Q-B4：T3b smoke 断言恰一次派发、command / source、renderer 收到、sourceVersion 不变、无 History 时的提示；真实编辑的版本 +1 / 选区 / 解析联动属 T3c G4。
  - R1 状态栏三行布局；R2 smoke 显式 `MenuItem.click(event, window, webContents)` 并如实说明不是原生交互；R3 Cmd/Ctrl+R = Reparse、reload 键不刷新。
  - 实施中两次 STOP 后追加授权的最小修改：`tests/electron/ipcSmoke/{casesEnvironment,casesSecurity,casesUi}.ts` 的桥方法清单（3 → 4），
    `tests/unit/scripts/electronIpcSmokeSummary.test.ts` 的用例数（[58,61,59] → [63,66,64]）与 `ui.*` 清单。
- 提交：33 个文件（+2098 −24）。源码：新增 `src/main/menu/{appMenu,wireEditorWindow}.ts`、`src/shared/menuContracts.ts`、
  `src/renderer/app/editor/{menuBridge,editorStatus}.ts`、`src/renderer/components/EditorStatusBar.tsx`；修改 `src/main/main.ts`、`src/shared/ipc.ts`、
  `src/preload/preload.ts`、`src/renderer/{main.tsx,app/App.tsx,components/Toolbar.tsx,styles/global.css}`、`editorController.ts`（仅类型）。
  守卫按 Preflight r3 §10.1 最小修改 G1、G2、G5–G9、G11（G12 判定器哈希未改，G9 未放宽），`architecture.m3t3` 新增 T3b 守卫 20 条；
  smoke 新增 `ui.menu-template` / `ui.menu-click-dispatch` / `ui.menu-routing` / `ui.key-intercept` / `ui.reload-keys-blocked`。
  `src/editor/**`、414 冻结文件、store、Open 控制器 / 状态机、SourceInspector、parseController、Vite 配置、依赖均未改动。
- **源码面板在所有平台仍为只读**；界面撤销 / 重做入口已接通，但 T3b 中文档恒为 clean，撤销 / 重做只会提示「没有可撤销 / 可重做的操作」。
- 能力：
  - 菜单（`installAppMenu`，main 与 smoke 各安装一次）：File → Open；Edit → Undo / Redo（无 role）与剪贴板 role；Score → Reparse（Cmd/Ctrl+R）；
    View 只在开发构建；macOS Window 菜单显式含 Close（Cmd+W；`windowMenu` 默认不含 Close）；无 Reload / Force Reload、无文档命令。
  - 唯一派发（Q2 方案 B）：main `before-input-event` 按 `input.key` + 修饰键匹配（macOS Cmd、其它平台 Ctrl，非 macOS 另有 Ctrl+Y），只对 keyDown
    派发（含 auto-repeat），keyUp 只阻止；菜单显式点击 `menu-click`；加速键在本轮已拦截时丢弃，否则 `menu-accelerator` 兜底；DevTools 焦点规则见 Q-B3。
    命令只发给所属窗口；无目标窗口、未登记、renderer 已崩溃或已销毁时安全丢弃。reload 键（F5 / Shift+F5 / Ctrl+F5 / Shift+Cmd/Ctrl+R）只阻止。
  - 命令桥：`IPC.menuCommand`（main 唯一发送点）→ preload `onMenuCommand`（白名单校验与归一化，不暴露 IPC event）→ renderer 模块级幂等
    `menuBridge`（`createRoot` 之前安装，根卸载后仍有效）→ 编辑控制器 / Open 控制器。
  - 状态栏：F3 三态（源码已修改 / 待解析 / 保存中）、版本、编辑器提示与「重新解析」按钮；dirty 时 Toolbar 禁用 Open。
- 证据等级（不得混用）：
  - SP-KEY-P（macOS）：除长按外由 Claude 经 Computer Use 注入系统级按键（经 NSApp / 菜单 key equivalent 原生链路，**不是物理按键**），用户 2026-10-23
    接受该等级；长按 auto-repeat 由用户物理键盘补测；Dvorak 布局。结论：一次按键恰一次派发；`preventDefault` 后菜单加速键与页面 keydown 都不触发；
    菜单展开时 `before-input-event` 不触发，只有 `menu-accelerator` 兜底；DevTools 非编辑区焦点下按键冒泡到菜单，需要守卫；按字符口径匹配。
    合成按键（`sendInputEvent` / CDP `rawKeyDown`）走 `before-input-event` 但不触发 macOS 原生菜单加速键；CDP `type:'keyDown'` 带 `commands` 会绕过拦截
    直接原生撤销（smoke 不得用）。
  - SP-KEY-I（macOS 产品开发构建）：Claude 经 Computer Use 操作 15 步，与 SP-KEY-P 一致，无 0 次 / 2 次派发。
  - 三平台 CI（自动化）：smoke 的菜单用例调用菜单项回调与生产路由（`triggeredByAccelerator` 由测试给出），按键用例为合成按键——**都不是原生交互**。
    H1（`ui.menu-routing` 的 DevTools 焦点前提）在 macOS / Windows / Ubuntu 严格断言均通过：`isDevToolsFocused()` 成立，四个加速键调用无派发，
    其后显式点击恰一次 `menu-click`（macOS 需先 `app.focus({ steal: true })`）。
  - 变异：清单 36 个变异全部杀死（18c「redo 来源写死」首次存活，补「来源逐条透传」用例后在最终代码上复验杀死）；审查修复后另 2 个变异杀死。
  - 独立代码审查：0 CRITICAL / 1 HIGH（H1，已由三平台 CI 解除）/ 2 MEDIUM（smoke 空断言、macOS 缺 Close，均已修）/ 9 LOW（6 条已修）。
  - 原始证据（SP-KEY 脚本与日志、三平台 CI 原始日志与摘要、本地验收日志、变异报告、审查包、T3 Preflight r3 与 Gate v2 原件）保存在仓库外的验收目录
    `~/muse-acceptance/m3-t3b/`（附 SHA256SUMS），不入库。
- CI 三平台结果（run 39924238908；合并后 main CI 39928586564 的各项计数与之完全相同；PR CI 39925209353 为同一代码树，三平台 success）：npm test 176 个测试文件、8782 个用例（macOS 8782 passed，
  Windows / Ubuntu 8781 passed + 1 项既有 skip）；typecheck × 2；renderer bundle PASS（modules = 279，T3a 为 275）；codec macOS / Ubuntu 44/44、
  Windows 43 + 1 项既有 skip；fixture 105/105；IPC smoke macOS 63/63、Windows 62 + 4 个已裁决 observed、Ubuntu 59 + 5 个已裁决 observed。
  Ubuntu 上合成的 Ctrl+R 触发了 1 次 Reparse 加速键（断言允许至多 1 次，页面未重载）。
- 遗留风险与后续 Gate：
  1. Windows / Linux 真实 GUI、真实键盘与 IME 未验收（G4-Windows / G4-Linux 硬门）；Win / Linux 非拉丁布局下 Ctrl+Z 可能零派发（按 `input.key` 口径，
     Undo / Redo 不注册加速键），列为 G4 观察项。
  2. macOS 实机 Close / Cmd+W 未完整验证（smoke 只证明菜单项存在）；dirty / 组字时关窗阻止属 T3c SP-UNLOAD。
  3. DevTools 自身的 Cmd+R 会重载被检查页面、Cmd+O 打开 DevTools 文件面板（不经产品菜单）；重载只靠阶段性 beforeunload 保护（Preflight r3 §7.3）。
  4. `openController.ts` 头注释「renderer 中只有本模块调用 `window.museDesktop`」已过时（menuBridge 也订阅；守卫已更新），下次获准修改该文件时更正。
  5. `tests/electron/ipcSmoke/casesEditing.ts` 364 行，超过约 350 行的约定；T3c 追加编辑用例时拆分，并同步 G8 / G11。
  6. 不变：T3c 的 CAS 真实基线（`applyEditorStep(core, base)` 用当次计算基线）、`setEditorSelection` 的选区事件交错、IME（Q8）、版本增量 Gate 未开始；
     F1 / F2 构建打包问题须在 M3 package smoke 与 Seal 前解决；T3–T5 只允许开发构建。
- 阶段边界：T0–T2 ✅ SEALED；T3a、T3b 实现与三平台 CI 通过并已合并 main；**T3c NOT STARTED，T3 整体未封板（NOT SEALED）**；Q8 / Q9 待裁决。
- （以上为 T3b 合并时的状态；T3c 已于 2026-10-26 完成并合并 main，见下节。）当时的 Next：项目暂停，用户明确授权后才开始 T3c 只读 preflight；不自动开始 T3c 编码，不放宽 G9。

**M3 T3c 实际状态 / T3 macOS Scope Seal Candidate（2026-10-26 实现合并 main；2026-10-29 Gate C docs-only seal candidate——本 docs-only seal 提交的三平台 CI success 后，T3 的 macOS 源码编辑范围正式 ✅ SEALED；T3 跨平台完整范围与整个 M3 未封板）**：
- 过程：T3c 只读 Preflight r0 → r1 → r1.1 → r1.1 勘误（三轮外部复核（GPT）与内部独立审查，形成统一裁决方案）→ Gate B1 编码授权（38 个文件）→ 本地门禁、
  变异、独立代码审查、/check → B1 第 ④ 步实机验收（Claude 经 Computer Use 操作 + 用户物理操作）→ 两轮独立复核（只读子代理、GPT）与程序化入口补测 →
  B1 裁决 → 功能提交与 PR #3 三平台 CI、独立 PR 审查（B2）→ rebase 合并与本地 main 同步（B3）→ 本 Gate C。Preflight、实机证据、CI 原始日志与复核材料保存在
  仓库外验收目录 `~/muse-acceptance/m3-t3c-preflight/`、`~/muse-acceptance/m3-t3c-b1/`、`~/muse-acceptance/m3-t3c-b2/`（各附 SHA256SUMS），不入库。
- 用户裁决（T3c 统一裁决方案）：
  - Q8-B′（只适用于 macOS）：组字提交后的 settled 窗口**只诊断、不吸收任何输入**（谓词 D1–D3，每个诊断窗口最多记录 3 条 `ime-trailing-suspect`）；
    观测到同一提交的真实重复写入即 STOP、重议 Q8。
  - Q8-b(i)：组字中失焦（点击别处 / 切窗）以拼音原文提交为一个可一步撤销的事务。
  - Q9-A：平台判定 UA-CH 优先、`navigator.platform` 兜底；冻结开关表 `{ macos: true, windows: false, linux: false, unknown: false }`，只开放 macOS。
  - Q9-S1：T3 可按「macOS 源码编辑范围」单独 Seal；Windows / Linux 源码编辑未开放，待 G4-Windows / G4-Linux；HANDOFF 与 §30 不写跨平台 T3 ✅。
    Q9-S1 不改变 M3 整体封板条件（方案 §28 要求源码编辑可用，M3 Seal 时须再决定平台范围）。
  - Q-C1(a)：`setEditorSelection(core, base)` 改为 session / history / selection 三对象 CAS；Q-C2：删除保持字素簇语义；Q-C3：38 个文件（另有
    `windows.ts`、`global.css` 两个条件文件，未使用）；Q-C4：两个新 smoke 文件；接受 r1 §6.1 unload 合同（beforeunload 时 dirty 或组字即阻止；输入法
    取消且 clean 时允许关闭）；Q-C5：G4-macOS 实机为当前办公室 Mac（macOS 15.3.2 / 24D81）。
  - 追加授权：`tests/electron/ipcSmoke/casesEditing.ts` 中 T3b 旧断言「源码面板保持只读」与 T3c 冲突（STOP 后用户授权方案 (a)），只把期望改为
    `process.platform !== 'darwin'` 并更新文件头注释；GPT 复核要求的 M-8 / U-5 程序化入口补测只在 `casesEditingInput.ts` 内增加断言。
- 提交：基线 `8e360fa`；功能提交 `d18dcb6`（`feat(editor): 完成 M3 T3c 源码编辑、输入法与写回（仅 macOS 开放）`，父 `8e360fa`），push CI run 40307200670、
  PR CI run 40307209387；PR #3 以 rebase 合并为 main `ac21ffd`（父 `8e360fa`，代码树 `a6d2800` 与 `d18dcb6` 完全相同），main CI run 40308679683；
  三次均 macOS / Windows / Ubuntu 全部 success。38 个文件（修改 17、新增 21，+4562 −34）：
  - 产品：新增 `src/renderer/app/editor/{inputPlan,graphemes,imeMachine,imeSession,editingPlatform,editorWriteBack,selectionSync,sourceEditorBinding}.ts`；
    修改 `src/renderer/app/store.ts`、`src/renderer/app/editor/{editorController,editorStatus,editorTransitions}.ts`、`src/renderer/components/SourceInspector.tsx`、
    `scripts/m3/electronIpcSmokeSummary.ts`。
  - smoke：新增 `tests/electron/ipcSmoke/{casesEditingInput,casesEditingGate}.ts`；修改 `casesEditing.ts`（见上）、`smokeMain.entry.ts`。
  - 单测 / 守卫：新增 `tests/unit/app/{graphemes,inputPlan,editingPlatform,imeMachine,imeSession,editorWriteBack,selectionSync,sourceEditorBinding,
    sourceEditorBinding.ime,sourceEditorBinding.lifecycle,imeCommit.integration}.test.ts`；修改 `tests/unit/app/{store,editorStatus,editorController,unloadBlocker}.test.ts`、
    `tests/unit/editor/architecture.{m3t1b2b,m3t1c,m3t1c1,m3t3}.test.ts`、`tests/unit/scripts/electronIpcSmokeSummary.test.ts`。守卫改动：`architecture.m3t1c`
    第 6 条（T1c「SourceInspector 只读」）按 T3c 方案（G4，已授权的 38 个文件之一）把「`readOnly` + `value={view}`」与「订阅 `projection.view`」两条只读断言
    改写为非受控守卫（不传 `value` / `defaultValue`、只经 `bindSourceEditor` ref 绑定），原有输入事件禁止项全部保留并追加 `onBeforeInput` / `onCut` /
    `onComposition*`；`m3t1b2b`、`m3t1c1` 只追加；`m3t3` 新增 T3c 守卫；均附反例。
  - `src/editor/**`、T0 / T2 合同、main / preload / shared、414 冻结文件、依赖与锁文件、Vite / Forge 配置均未改动；不新增 IPC；G9 / G12 未放宽。
- 能力：
  - 非受控 textarea：`SourceInspector` 只经 `bindSourceEditor` ref 绑定（无 `value` / `defaultValue`），`readOnly` 随平台门控；beforeinput 同步段先
    `preventDefault`，经 `inputPlan` 生成补丁，再以同一次 `deps.read()` 取得的 base 调用 `applyEditorStep(core, base)`——兑现 T3a 遗留第 1 条（CAS 真实基线）。
  - 输入：CRLF / 孤立 CR / 受保护开头 U+FEFF 按 SourceProjection 映射；粘贴的换行按文档 dominant EOL 规范；删除以字素簇为单位（`Intl.Segmenter`）；删词、删行、
    Ctrl+K / Ctrl+Y / Ctrl+T 等不支持的类型 fail closed（`input-unsupported`），孤立 CR 后紧接回车等被拒（`input-rejected`）。
  - IME：状态机 idle / composing / committing / discarded / settled；提交授权一次性（token、documentId、授权版本、期望 view，结果在授权时确定）；组字期间不解析、
    不入历史；取消不建事务；Q8-B′ / Q8-b(i) 见上。
  - DOM 写回：store 订阅驱动，文本与选区分开判定；模式 A 用 `setRangeText` 做局部替换，模式 B 在 DOM 已与新 view 一致时不写；写回失败进入 broken 并
    fail closed，按基线有界恢复。
  - 选区同步：DOM 选区 → store 三对象 CAS，两次即时尝试 + 一次延迟尝试，最后以 store 为准收束（T3a 遗留第 1 条中的选区事件交错已处理）。
  - 平台门控：UI `readOnly` 与绑定层拒绝双重门控；Windows / Linux / unknown 只读，组字开始不进入状态机。
  - 解析与卸载保护：组字中 Open 被拒（`open-refused-composing`）、Reparse 被忽略（`reparse-ignored-composing`）；beforeunload 按「dirty 优先、其次组字」阻止
    关窗与重载（`unload-blocked-dirty` / `unload-blocked-composing`）；新增 7 种编辑提示（`input-unsupported`、`input-rejected`、`input-reverted`、`edit-conflict`、
    `edit-out-of-sync`、`ime-not-applied`、`source-readonly-platform`）。
- 本地 Gate B1（macOS 15.3.2，Claude 执行）：typecheck × 2；npm test 187 个测试文件 / 9005 个用例；renderer bundle PASS（modules = 290，T3b 为 279）；
  codec 44/44；fixture 105/105；真实窗口 IPC smoke 67/67（程序化入口补测后连续两次完整运行 PASS）；必杀变异 36/36 KILLED（首轮 32/36，补强 4 处测试）；
  独立代码审查 0 CRITICAL / 1 HIGH（T3b 旧 smoke 只读断言，经用户授权最小修改）/ 1 MEDIUM（卡死出口与 detach 未结束解析调度的组字状态，已修）/
  4 LOW（均已修复或补强；其中 L4a 不同意并记录理由，L3 中 CAS 基线检查为文本匹配一项保留为已知局限）；/check 无阻断。
  - 完整 smoke 的非确定性历史（如实保留）：修改 `casesEditing.ts` 后第 2 次完整运行 65/67（`ui.edit-path-input` / `ui.edit-path-ime` 失败，日志中出现
    macOS `TSM AdjustCapsLockLEDForKeyTransitionHandling`，**推断**为 smoke 窗口抢焦点期间机器上有物理按键；该推断**未证实**，且后来一次通过的运行中也出现过该
    日志行），第 3 次 66/67（与 T3c 无关的 T1 用例 `real.destroy-isolated` 失败）；两类用例隔离重复运行均通过，此后的完整运行全部 67/67。未修改任何断言；
    失败日志原样保留在 `~/muse-acceptance/m3-t3c-b1/local-gate/flaky-runs/`；根因未确认。
- Gate B1 实机验收（G4-macOS）：
  - 环境：macOS 15.3.2（24D81）、Electron 44.3.0 / Chromium 152.0.7977.78；被测代码为候选改动的开发构建（仓库外临时 worktree，只加 `[T3CI]` 取证日志，
    证据归档后已清理）；输入源 ABC、微信输入法 WeType 3.0.0（拼音）、Apple 简体拼音。
  - 证据等级（不得混用）：SP-INPUT-I 的 I-1～I-10、SP-IME-I 的 M-1～M-5 与 M-8、SP-UNLOAD-I 的 U-1（Cmd+W / Cmd+Q / 菜单关闭）、U-2、U-3、U-5、U-7、U-8
    由 Claude 经 Computer Use 注入系统级输入（**不是物理按键**）；I-11（Fn+Delete）、M-6（两种输入法下提交后经「表情与符号」插入 emoji、长按选重音）、
    M-7（两种输入法组字中 Cmd+Z / Cmd+W，并补测 Cmd+O / Cmd+R）、U-1 关闭按钮、U-4、U-6 由用户物理键盘 / 鼠标操作，按「CU 准备 → 单次物理操作 →
    收集证据 → 判定 → 用户确认」逐项执行。
  - 结果：FAIL 0。四类真实文件（CRLF、孤立 CR、UTF-8 BOM、混合换行且末尾无换行）按原始字节、加载后 exact source、编辑后内存状态、投影映射四个层级核对；
    T3 没有 Save，不做保存后文件字节验收；全程零写盘（夹具 SHA-256 不变）。U-4 实际走路径 A（点击标题栏关闭按钮不结束组字，clean 时由组字条件阻止）。
  - Q8-B′：物理阶段窗口的 DevTools console 直接读数 `ime-trailing-suspect` 0 条（有正向对照）；Computer Use 阶段的窗口已关闭，**没有直接计数**，只有事件日志的
    间接证据（每个非空提交恰好一次版本 +1，没有内容重复的递增）。未观测到同一提交的重复写入，未触发 STOP。（独立复核发现取证日志不转发 `[muse]` 诊断后，
    原「记录数 0」的表述已撤回改写。）
  - 干扰与作废：用户误触、工具抢焦点与来源未确认的点击都按时间记录；受影响的尝试作废重做，不据此推断产品缺陷。
  - **Gate B1 裁决：PASS WITH DOCUMENTED EXCEPTIONS**（用户确认；GPT 对第 6 版报告与 171 项证据包独立复核）。适用范围**仅限**上述 macOS 15.3.2 /
    Electron 44.3.0 / 三种输入源，不外推到 Windows / Linux 或其它输入方式。接受的有限例外（**不得改写为 PASS**）：
    1. M-8（组字中 Open / Reparse）：物理快捷键路径 **INCONCLUSIVE**——两种输入法在组字中都拦下 Cmd+O / Cmd+R（WeType 吞掉，Apple 拼音并入组字），
       点击菜单栏或工具栏会先以原文提交组字；真实产品菜单回调的**程序化入口测试 PASS**（`open-refused-composing`、`reparse-ignored-composing`，文件选择器未调用，
       session / 版本 / History / DOM 不变）。
    2. U-5（clean + 组字中的主进程 reload）：物理入口 **INCONCLUSIVE**（产品没有可在组字中触发主进程 reload 的入口）；真实主进程 `webContents.reload()` 路径的
       **程序化入口测试 PASS**（`unload-blocked-composing`，页面未重载）。
    3. 系统听写：**N/A**（未启用、未实测）。
    4. Voice Control：**N/A**（可选项，未启用、未实测）。
- Gate B2（三平台 CI 与独立审查）：
  - CI 三平台结果（PR CI 40307209387、push CI 40307200670、main CI 40308679683 各项计数相同）：npm test 187 个测试文件、9005 个用例（macOS 9005 passed，
    Windows / Ubuntu 9004 passed + 1 项既有 skip），其中 `architecture.m3t3` 48 个；typecheck × 2；renderer bundle PASS（modules = 290）；codec macOS / Ubuntu
    44/44、Windows 43 + 1 项既有 skip；fixture 105/105；真实窗口 IPC smoke macOS 67/67、Windows 70 = 66 passed + 4 个已裁决 observed、Ubuntu 68 = 63 passed +
    5 个已裁决 observed（observed 均为 T1 既有的 `real.*` 与 `risk.linux-force-crash-stall`）。以上均为自动化 CI，不是真实 GUI 验收。
  - 平台边界：`ui.edit-gate-platform` 在 macOS 为 `editable:true`，在 Windows / Ubuntu 为 `editable:false`（真实只读门控）；`ui.edit-path-*` 在 Windows / Ubuntu
    经 CDP `Emulation.setUserAgentOverride` 运行（`emulated:true`），**只证明编辑代码路径可执行，不是该平台的输入法、菜单、键盘或窗口验收，不构成
    G4-Windows / G4-Linux**。
  - 独立 PR 审查（只读子代理，审查 `d18dcb6` 全部 38 个文件与 PR CI 日志）：0 CRITICAL / 0 HIGH / 0 MEDIUM / 2 LOW（见下方遗留第 1、2 条）。B2 PASS。
- Gate B3：合并前 origin/main 未移动，PR head 锁定 `d18dcb6`；rebase 合并为 `ac21ffd`，代码树与审查对象一致；main CI 三平台 success；本地 main 快进到 `ac21ffd`，
  工作区干净，本地复验 typecheck、187 / 9005、IPC smoke 67/67、renderer bundle、codec 44/44、fixture 105/105 通过；开发分支保留。B3 PASS。
- 遗留风险与技术债（非阻塞）：
  1. B2 LOW L-1：`casesEditingInput.ts` 的「page has user activation before reload」前提恒为真（smoke 的 `window.call` 经 `executeJavaScript(code, true)` 授予
     用户激活），只说明测试条件下有激活；U-5 程序化入口测试的结论不受影响。
  2. B2 LOW L-2：两条「组字中」断言紧接 CDP 调用读取，单独不能证明组字已生效；后续的提示与版本断言间接覆盖，不会假通过。
  3. 可维护性：超过约 350 行约定的文件——`sourceEditorBinding.ts` 511 行、`editorWriteBack.ts` 376 行、`architecture.m3t3.test.ts` 634 行、
     `sourceEditorBinding.test.ts` 415 行、`editorWriteBack.test.ts` 404 行、`store.test.ts` 365 行、`imeCommit.integration.test.ts` 354 行、`casesEditing.ts` 366 行
     （T3b 遗留的拆分未在 T3c 执行，编辑用例改为新增文件）；用户确认为非阻塞维护债，拆分需单独授权。T3b 遗留的 `openController.ts` 头注释过时问题仍在。
  4. 守卫已知局限：CAS 基线检查是文本匹配（解构 `deps` 的写法不会被识别），由代码审查兜底。
  5. beforeunload 依赖页面已有用户激活：对没有用户激活的页面与主进程强制退出仍不提供数据保护（T3a 遗留第 4 条的残余部分；macOS 关窗 / 退出路径已由
     SP-UNLOAD-I 实测）。
  6. Windows / Linux：源码编辑保持只读；真实 GUI、真实键盘与 IME（G4-Windows / G4-Linux）未验收，是开放这两个平台源码编辑与对应平台产品发布前的硬门；
     T3b 记录的 Win / Linux 非拉丁布局 Ctrl+Z 观察项不变。
  7. 构建 / 打包 F1（renderer 生产输出路径与 main 加载路径错位）与 F2（`npm run package` 退出码 0 却没有产出应用）仍未解决，须在 M3 整体 package smoke 与
     M3 Seal 前解决；本 Gate C 不修改 Vite / Forge / main 加载路径，不启动打包修复。
  8. 不变：T3–T5 只允许开发构建，不发布、不打 tag、不分发安装包；Save / Save As 属 T4，尚未实现（源码编辑后的修改目前不能写回磁盘）。
- 阶段边界：T0–T2 ✅ SEALED；T3a / T3b / T3c 实现完成并已合并 main；Gate B1（PASS WITH DOCUMENTED EXCEPTIONS）/ B2 / B3 完成；**T3（macOS 源码编辑范围）：
  Seal candidate**——本 docs-only seal 提交的三平台 CI success 后为 ✅ SEALED（仅 macOS 范围）；**T3 跨平台完整范围 NOT SEALED**（Windows / Linux 源码编辑未开放）；
  **整个 M3 NOT SEALED**；T4–T9 NOT STARTED；产品正式发布 NOT APPROVED。
- **Next**：本 docs-only seal 提交的三平台 CI 全绿后，T3（macOS 源码编辑范围）正式 ✅ SEALED（该次 CI 的 run 号在下一次文档同步补记）；之后 Next =
  **M3 T4（Save / Save As + 守卫核心，方案 §22）只读 preflight**，须由用户单独授权，不自动开始 T4。Windows / Linux 的 G4 与 F1 / F2 按各自硬门另行安排。
- （2026-11-02 补记）本 docs-only seal 提交为 `e414ba3`（main），CI run 40838859596：attempt 1 macOS / Ubuntu success，Windows 因
  `[matrix] sandbox evidence missing` 判 FAIL（cases=70，failed=0，属 smoke 证据采集而非用例失败）；attempt 2 三平台 success。**T3（macOS 源码编辑范围）✅ SEALED**；
  T3 跨平台完整范围仍 NOT SEALED。上方「Seal candidate」「T4–T9 NOT STARTED」为 2026-10-29 当时的快照，保留不改。

**M3 T4 实际状态 / T4 Seal Candidate（2026-12-24 更新；Gate A / B1 / B2 / B3 / B4 / B5 PASS，B4 含两项例外：组字中 Cmd+S、R12 拖放未完成；PR #5、PR #8 已合并 main；本 docs-only seal 提交合并后的 main CI 三平台 success 后为 ✅ SEALED）**：

- 分支与提交：分支 `feat/m3-t4-save`（基于 main `e414ba3`；2026-10-30 签署时未 push，2026-11-02 起已 push，见下方「远端交付」；2026-12-23 合并后本地与远端分支均已删除）。提交链：Gate B1 保存核心 `aa64ed4`（本地检查点，
  未接线）→ Gate B2 `ab4bb75` … `ba70b57`（能力表与锚点链、保存协调器、保存 IPC 接线、保存 Electron smoke、独立审查处置）→ Gate B3 `b345cd8`
  （B3a-1 准入租约与 R20 reject 账本）、`44f8529`（B3a-2 保存流程）、`e9fd08c`（B3b 替换守卫与 UI 入口）、`07f6052`（B3 收口：P0 §10 追溯补测）。
- Gate：
  - **Gate A** PASS（只读 preflight 与裁决）；
  - **Gate B1** PASS（main 保存管线：原子写、提交点与三态结果）；
  - **Gate B2** PASS（main 能力表、锚点 / 墓碑、两阶段 Save As IPC、R19）；
  - **Gate B3** PASS（2026-10-30 签署；renderer 侧：Open / Save / Save As 共用准入租约、R20 未确认 reject 账本与送达门、保存控制器与两阶段
    Save As、R5 有界 IME 等待、菜单 Save / Save As、保存诊断、beforeunload 覆盖完整保存租约、DocumentReplacementGuard（保存 / 不保存 / 取消）、
    独立 SaveEntry 入口）。B3 分批签署：**B3a-1 PASS**（`b345cd8`）、**B3a-2 PASS**（`44f8529`）、**B3b CONDITIONAL PASS**（`e9fd08c`，唯一待关闭项
    P0 §10 追溯）→ B3 收口补测 `07f6052` 后 **Gate B3 整体 PASS**。
- Gate B3 签署基线（HEAD `07f6052`，tree `82c9f19`）：全量单测 9582 / 9582、M3 架构守卫 831 / 831、Electron codec 59 / 59、macOS IPC smoke 94 / 94、
  必杀变异 155 / 155、P0 §10 事务矩阵逐行追溯全部覆盖；最终独立审查 PASS-WITH-NOTES。验收证据与签署记录在仓库外 `~/muse-acceptance/m3-t4-*`
  （B3 签署记录 `m3-t4-b3/M3-T4-B3-SIGNOFF.md`），不入仓。
- 远端交付（2026-11-02，B3 完成后的受控例外，**不代表 B5 已启动或通过**）：
  - docs 提交 `4942029`（本 HANDOFF 登记 Gate B3 PASS）；`git push -u origin feat/m3-t4-save`（无 force）；建 **Draft PR #5**（base `main`），
    当时不转 Ready、不 Merge、未启用 Auto-merge（后于 2026-12-23 合并，见下方「合并 main」）。
  - PR 首轮 CI（head `4942029`，run 41388302552 / 41388378889）：macOS success；Ubuntu `ui.save-menu-once` 失败（Linux 上 `sendInputEvent` 合成的
    Ctrl+S 会触发原生菜单加速键，测试再手动兜底造成二次派发）；Windows `save.committed-unconfirmed` 失败（win32 跳过目录 fsync，`syncDirectory` 闸门不触发）。
    两处都是测试合同问题，产品行为正确。
  - 经授权的测试层定点修复 `a8c6059`（7 个文件，`src/` 零改动）：`ui.save-menu-once` 按平台钉死（Linux `native-accelerator`、macOS / Windows
    `test-fallback`），加写盘恰 1 次断言；原 `save.committed-unconfirmed` 限 macOS / Linux，新增三平台 `save.committed-unconfirmed-sync-reset`
    （`GatedWriteFileSystem.afterNextRename` 在底层 rename 成功后同步调用 A4，属同步故障注入，不是 Windows 真实导航竞态复现）；
    `architecture.m3t1b2b` 增加唯一一处精确例外及反例。本地门禁全过（单测 9583、M3 守卫 832、codec 59、macOS smoke 95 / 95）；必杀变异 18 / 21
    KILLED（W3a 由单测杀死；W3b——`saveIpc` 结算时 `stillCurrent` 单点删除——经用户裁决登记为推理等价）；独立审查两轮，最终 PASS。
  - 修复后 PR CI（head `a8c6059`，run 41401310945 push / 41401315294 pull_request）三平台全部 success；smoke 实跑计数 macOS 95 / Windows 96 /
    Linux 96，Linux `ui.save-menu-once` 走 `native-accelerator`，Windows sync-reset 用例通过。证据在仓库外 `~/muse-acceptance/m3-t4-b3/pr5-ci-fix/`、
    `pr5-ci-remote/`。CI 全绿只说明当前提交的自动化门禁通过，不构成 B4 / B5 / T4 PASS。
- 合并 main（2026-12-23，**不代表 B5 已启动或通过**）：PR #5 由用户以 rebase 方式合并，main HEAD `3ae2f31`，main CI run 51308936140 attempt 1 三平台 success。
  rebase 改写了提交号：本节引用的 `aa64ed4` … `e6f1af4` 是 PR 分支上的原提交，不在 main 历史中，需要时用 `git fetch origin refs/pull/5/head` 取回。
- **Gate B4（macOS 真实 GUI / 实机）：PASS，含两项例外**（2026-12-22 执行，2026-12-23 用户裁决；第二项 2026-12-24 追加接受）：
  - **接受的例外（不得改写为 PASS）**：微信输入法组字中按 Cmd+S 无反应，INCONCLUSIVE，按 T3 M-8 先例接受（见下方证据等级第 3 条）；R12（把文件拖进窗口）物理验收未完成，转入 T5（见下方 R12 条）。
  - 适用范围仅限下述 macOS 环境与微信输入法，不外推到 Windows / Linux 或其它输入法。
  - 提交：`98e539f`（守卫改为非模态面板、保存入口布局）、`f727edd`（Open 通知条不再遮挡保存入口）、`d3fa283`（保存提示失效规则）、`e6f1af4`（真实窗口冒烟）。
    前两个提交按 B4 方案 r0.2 与首批验收裁决实施；该方案与首批验收记录不在仓库，
    保存在执行首批验收的那台 Mac 的 `~/muse-acceptance/m3-t4-b4/`（方案 `M3-T4-B4-PLAN-r0.2.md`，首批结果与提请裁决 `B4-1-GM-RULING-REQUEST.md`）。
  - **验收标准变更**：守卫由原定的「真模态」改为**非模态面板**（`role="alertdialog"`，无 `aria-modal`、无遮罩、不困住 Tab），以 `98e539f` 为准。
  - 环境：macOS 27.2.1、Electron 44.3.0、开发构建（`npm start`，不是打包应用；F1 / F2 未解决）；与 T3 Gate B1 的 macOS 15.3.2 不同，结论不互相外推。
  - 证据等级（不得混用）：
    1. **React 根卸载 + 致命提示出口**：自动化真实窗口冒烟（`ui.root-unmount-dirty` / `ui.root-unmount-guard`，测试侧注入提交阶段抛错；不覆盖渲染阶段抛错）。
       修改不丢；关窗仍被阻止；外部改动时拒绝覆盖；Save As 写出全部内容；守卫询问中卸载 → 询问取消、不弹对话框、不写盘，随后可正常保存。
    2. **真实保存对话框与守卫三分支**：Claude 经 Computer Use 操作开发版，逐步核对磁盘。守卫取消 / Esc、保存、不保存（其后对话框取消 / 选文件）、询问中点「保存」
       被拒并提示；另存为新建 / 覆盖 / 取消；GB18030 文件经菜单保存编码不变——均符合预期。**未验证**：GB18030「另存为 UTF-8」的真实对话框提交（工具限制，已取消；旧版本证据见下）。
    3. **物理输入法**：用户用物理键盘 / 鼠标操作，微信输入法 WeType 2.0.0（拼音）。组字中点菜单 File → Save、点界面「保存」：输入法先以原文上屏，
       再保存，磁盘与编辑区一致、无丢失或重复，点一次「保存」恰写盘一次。组字中 **Cmd+S：INCONCLUSIVE**——无反应、内容未丢；与 T3 M-8（WeType 组字中
       吞掉 Cmd+O / Cmd+R）现象一致，推断为输入法吞键，未直接取证。**未验证**：Apple 拼音。
    4. **程序化 `blur()` 是否派发 `compositionend`：是**（`ui.save-composing`，CDP 合成组字 + 真实菜单回调，属程序化入口测试，不是物理输入法验收）：
       `compositionend` 在产品 `blur()` 之内同步派发，文字恰一次进入会话并写盘。Windows / Linux 上同样通过，但编辑经 UA 覆盖开放，不构成这两个平台的输入法验收。
  - 验收中发现并修复（`d3fa283`）：换文档后仍显示上一份文档的保存提示、再编辑后不标「上次保存时」（违反方案 §19.1）；诊断区与致命提示现在共用同一规则。
  - 独立审查（只读子代理，审查对象为 `d3fa283` + `e6f1af4` 提交前的改动，不含 `98e539f` / `f727edd`）：0 CRITICAL / 0 HIGH / 1 MEDIUM / 5 LOW。MEDIUM（致命提示未标「上次保存时」）与测试缺口、注释、
    焦点记录共 4 条已修；审查后的修复由变异与全量门禁验证，未再做第二轮独立审查。变异合计 23 / 23 KILLED（根卸载 6、保存提示 7、组字保存 4、审查修复 6）。
  - 本地门禁（`e6f1af4` 内容，macOS）：typecheck × 2、`git diff --check` 通过；单测 9616 / 9616；codec 59 / 59；IPC smoke 99 / 99。项目没有配置 linter。
  - CI（head `e6f1af4`）：PR run 51092988014 三平台 success——单测 macOS 9616 passed、Windows 9604 + 12 既有 skip、Ubuntu 9615 + 1 既有 skip；codec 59 / 58 + 1 skip / 59；
    smoke macOS 99 / 99、Windows 100 = 96 + 4 observed、Ubuntu 100 = 95 + 5 observed（observed 均为既有用例）。push run 51092960304：Windows / Ubuntu success；
    macOS attempt 1 / attempt 2 均排队 15 分钟未分配到 runner 被 GitHub 取消（容量不足，未执行任何步骤），该 run 因此为 failure，macOS 当时待补跑（已由合并后的 main CI run 51308936140 三平台 success 覆盖）。
  - 遗留（均不丢数据）：
    1. 根卸载后菜单 Open 被静默拒绝、没有提示（`openController.ts` 的 `hasHost` 分支），方案 §15.7 要求提示「请先保存，再重新加载窗口」；用户 2026-12-24 裁决：豁免「提示」部分，留 T5 处理，不阻塞 T4。
    2. 保存提示 `role="status"` 在再编辑时文案变化，读屏可能重读整条；属推测，须 VoiceOver 实测。
    3. 刚覆盖写入的文件在下一次打开对话框中显示为灰色（仍可选中并打开，重开后恢复；出现两次，原因未查）。
  - 证据：本次的截图与日志只在会话临时目录，**未归档**；可复核的依据是上述提交、CI run 与本段记录。
  - **旧版本证据**（2026-11-03，提交 `f727edd`，Electron 44.3.0；用户 2026-12-24 同意补记）：不算最终版本已验收，最终版本**未复验**。该提交到 `5b8a18d`，`src/` 只改了 5 个
    renderer 文件（保存提示的版本与显示规则）。
    1. GB18030「另存为 UTF-8」真实对话框提交：PASS（Claude 经 Computer Use 操作；报告未记 macOS 版本）。
    2. 原编码无法无损写回时普通 Save 被拒（`unsafe-overwrite-refused`）：PASS，原文件不变、无临时文件（Claude 经 Computer Use 操作；报告未记 macOS 版本）。
    3. 组字中 Cmd+S：微信输入法 3.0.0 与 Apple 简体拼音都吞掉按键，均 INCONCLUSIVE（用户物理操作，macOS 15.8.2）。
  - **R12（把文件拖进窗口）物理验收：未完成**。用户 2026-12-24 裁决接受为例外，转入 T5 的拖放验收，为它准备的 R12 / A1 校准线停止；**不得写成 PASS**。`f727edd` 上已有的观测：
    1. 用户物理拖放多次（文档有修改）：页面只收到拖入，没有收到放下，没有导航，修改保留，随后保存成功。
    2. Claude 经 Computer Use 拖放两次（插桩构建，文档无修改）：一次没有形成拖拽；一次放到编辑区，触发的新窗口请求被安全设置拦下，会话与磁盘不变。
    3. **没有测到**：有未保存修改时把文件真正放到页面上。
- **Gate B5（跨平台 W-DISK / 三平台定稿）：PASS**（2026-12-24 用户裁决；同日授权启动并确认方案 r2，方案经两轮独立审查）：
  - 判定方式：以三平台 CI 中的 Electron IPC smoke 判定，不要求 Windows / Linux 实机；两平台真实保存对话框、键盘与输入法的人工验收（W-GUI）不在 B5 内，
    与 G4 一并另行安排，不阻塞 T4 Seal，但在这两个平台开放编辑或正式发布前必须完成。
  - 已有证据（main `35decda`，run 51487813973 的 Windows / Ubuntu 任务，均 success）：覆盖已有文件、`link` 发布与抢先创建、外部修改拒绝。该 run 整体为 failure：
    macOS 排队 15 分钟未分配到 runner 被 GitHub 取消，未执行任何步骤；上一个 main run 51478908758（`4012cf1`，产品与测试代码相同）三平台 success。
  - 本次新增（测试层，`src/` 零改动，`casesSaveRefusals.ts`）：`save.readonly-refused`（三平台，目标只读）与 `save.target-busy`（仅 Windows，PowerShell 进程以
    `FileShare.Read` 占住目标，并记录 rename 的实际 errno）。两者都断言拒绝写入、原文件不变、无残留临时文件，障碍解除后可再次保存。
  - 本地（macOS）：typecheck × 2、`git diff --check` 通过；单测 9616 / 9616；IPC smoke 100 / 100；去掉只读检查的变异使 `save.readonly-refused` 失败（KILLED）。
    `save.target-busy` 在 macOS 上不能运行，本地只用替身程序验证过占用进程的启动、超时与释放。
  - PR #8 CI（代码提交 `f667b8c`，run 51515856778）：Windows、Ubuntu success。**Windows `save.target-busy` PASS，占用时 rename 的实际 errno 为 `EPERM`**，
    与现有映射（→ `target-busy`）一致；`save.readonly-refused` 两平台 PASS。smoke 计数实跑定稿：Windows 102 = 98 + 4 observed、Ubuntu 101 = 96 + 5 observed
    （observed 均为既有用例）；macOS 100 当时为本地实跑，后由下方两次 CI 确认。单测 Windows 9604 + 12 既有 skip、Ubuntu 9615 + 1 既有 skip。
  - PR #8 最终 head `4005918`：run 51520591656 attempt 1 三平台 success。2026-12-24 普通 merge 为 `5b8a18d`，**main CI run 51525955775 attempt 1 三平台 success**：
    smoke macOS 100 / 100、Windows 102 = 98 + 4 observed、Ubuntu 101 = 96 + 5 observed；codec 59 / 58 + 1 skip / 59；单测 9616 / 9604 + 12 既有 skip / 9615 + 1 既有 skip；
    三次 CI 中 Windows 占用时的 errno 均为 `EPERM`。
  - PR #8 独立审查（只读子代理，对象为 `f667b8c` 与本段文档改动）：0 CRITICAL / 0 HIGH / 0 MEDIUM / 1 LOW（下方「连读取都不允许」限制的措辞），已修。
  - 退出条件（已全部满足）：PR 最终 head 三平台 success、本 PR 独立审查 0 CRITICAL / 0 HIGH → 用户合并 → main CI 三平台 success → 用户裁决。macOS 排队被取消时补跑，不当作失败，也不当作通过。
  - 用户已接受（2026-12-24）：不对整个 PR #5 补做一次独立审查（各批已分别审查；豁免不含本次 PR）；Windows `link` 遇 `EPERM` / `EACCES` 维持拒绝写入并登记为未实测
    （豁免 GATE-PLAN「按实测冻结」）；合并方式接受普通 merge commit。
  - 已知限制：Windows 只认路径，识别不到硬链接、UNC / 映射盘别名（R19）；Linux vfat / exFAT 上 `link` 的 `EPERM` 未实测（L-7）；目标被**连读取都不允许**的程序占用时，
    普通 Save 不写入（安全），但提示会是「文件已被修改」或「没有权限」而不是「被占用」——按代码推断，未实测；Windows / Linux 未开放编辑，普通 Save 在产品中是无操作，相应用例验证的是 main 的保存能力。
  - 方案、审查后的定稿与 macOS 日志在仓库外 `~/muse-acceptance/m3-t4-b5/`，不入仓。
- **Gate C（docs-only T4 Seal，2026-12-24 用户确认方案并授权）**：只改 `HANDOFF.md` / `README.md` / `CHANGELOG.md`，并在 `docs/M3_EDITOR_CORE_PLAN.md` §13.2 加一句 D4 注（R14）；
  代码、测试、守卫、依赖、CI 与版本号均未改。本提交合并后的 main CI 三平台 success 后 T4 为 ✅ SEALED，seal 提交号与 CI run 号在下一次文档同步补记；macOS 排队被取消时只补跑，不当失败，也不当通过。
  - **封板范围**：Save / Save As + 替换守卫。能力：原子替换与独占新建、写前自解码核验、外部修改与同一文件检查、保留原编码（UTF-8 / GB18030）、无法无损写回时只能另存为 UTF-8、
    两阶段 Save As、有未保存修改时打开其它文件先询问（保存 / 不保存 / 取消）、保存中阻止关窗。
  - **验收等级**：
    - macOS：自动化 + 真实界面验收。真实界面验收仅限 macOS 27.2.1 / Electron 44.3.0 / 开发构建（对话框与守卫由 Claude 经 Computer Use 操作；输入法由用户物理操作，仅微信输入法 2.0.0，
      Apple 拼音在最终版本未测）；打包应用未验收。
    - Windows / Linux：**磁盘写入经 CI 自动化验证，真实 GUI 未验收**；源码面板仍只读，普通 Save 为无操作，Save As 已启用但真实对话框未验收。
  - **遗留 A：用户会遇到的限制**
    1. macOS 上，exFAT / FAT 卷（常见 U 盘、存储卡）不能另存为**新**文件，提示「此位置不支持安全地新建文件」；覆盖已有文件不受影响（`f727edd` 的 exFAT 镜像实测，旧版本证据）。
    2. 编辑后超过 1 MiB 的文档，Save 与 Save As 都会被拒绝。
    3. 原文件被外部删除后不能存回原路径，只能另存到别处。
    4. 关窗 / 退出时没有「保存 / 不保存」询问：有修改时只阻止关闭，须先保存或撤销（询问属 T5）。
    5. 组字中按 Cmd+S 无反应（INCONCLUSIVE，内容不丢）：先结束组字，或点菜单 / 界面的「保存」。
    6. 主动「另存为 UTF-8」时，即使原编码可以无损写回，提示仍说「原编码无法无损写回」。
  - **遗留 B：平台与环境**
    1. W-GUI：Windows / Linux 真实保存对话框、键盘、输入法未验收，与 G4 一并安排；开放编辑或对应平台发布前必须完成。
    2. 未实测：Windows `link` 遇 `EPERM` / `EACCES`；Windows / Linux 在 FAT / exFAT 卷上另存为新文件（按代码会拒绝写入，Linux 上提示可能是「没有权限」）；连读取都不允许的占用；
       Windows 悬空符号链接（B2 已豁免）。
    3. Windows 只认路径，识别不到硬链接与 UNC / 映射盘别名（R19）；网络卷可能「已生效却报错」（Q-3）。
    4. 打包问题 F1 / F2。
    5. R12 拖放物理验收未完成，转入 T5（见 Gate B4）。
  - **遗留 C：仅供维护者**
    1. main 持续不响应时，所有文件操作都会被拒，未保存内容只留在内存（r1.2 勘误要求登记）。
    2. 多个窗口同时保存同一文件时没有跨窗口锁。
    3. Gate B4 登记的三条小问题；B4 最终版本的截图与日志未归档。
    4. 超过约 350 行约定：`saveController.ts` 483、`openController.ts` 460、`saveIpc.ts` 354。
  - `docs/UI_DESIGN_BRIEF.md` 第 95 行「不能保存」已过时，不在 Gate C 文件范围，未改。方案与审查定稿在仓库外 `~/muse-acceptance/m3-t4-c/`，不入仓。
- 阶段边界：**T4 Seal candidate（见 Gate C）**；**T5 NOT AUTHORIZED**，T6–T9 NOT STARTED；**整个 M3 NOT SEALED**；产品正式发布 NOT APPROVED；构建 / 打包 F1 / F2 仍未解决。
- **Next**：本 seal 提交合并 → main CI 三平台 success → 宣布 T4 ✅ SEALED；之后 T5 只读 preflight，须用户单独授权。

**M2 seal 与 M3 前置（T9 之后，恢复时从这里继续）**：**2026-09-22 追加裁决：M2 与 UI 目标版式确认之后、M3 之前先做 M2.5 Score System Layout（见 §30 路线表与 `docs/UI_DESIGN_BRIEF.md` §2.7.6、§10.17/10.18）；M2.5 的 System 模型 = overlay layers（chord diagrams）+ ordered voice layers（TAB/Jianpu/Staff 接受外部 system/measure 几何）+ attached layers（lyrics），chord 不是第四种声部 layout，system 高度由内容决定、分页只在 system 边界，`bracket` 只证明视觉分组、需定义 cross-voice measure mismatch policy。**原文：T0–T9 已全部完成并推送，
下一步不是继续写渲染代码，而是：

1. **M2 seal**：push 后确认三平台（macOS/Windows/Ubuntu）CI 全绿，再由一次独立
   的 seal commit 把 §30 里程碑表的 M2 行标 ✅ 并写入该次 CI 的 run 号（不得提前
   标、不得由本轮 T9 commit 代劳）。
2. **M3 前的 UI 设计**：seal 之后，下一步**不是** M3 编码，而是先产出「功能清单
   + 设计要求」，由用户拿去 Claude Design 做视觉设计，设计稿确认后再回来规划
   M3 Editor Core 的实现任务序。
3. 后续 Agent 接手时，先读本节上方的「M2 遗留债务总表」，视觉 polish 与架构/
   测试债务分别在 UI 设计阶段与 M3 早期任务中择机排入。

**工作流约束**（M2 全程，M3 起沿用）：每轮改动 → typecheck / vitest / corpus →
只读 `/check` 审查 → 修复复审 → 提交；里程碑 ✅ 只在 push 后三平台 CI 全绿后由
seal commit 补上；真实语料只以 `corpus#NN` 引用。

---

# 31. 下一步：M1.3 `docs/JCX_SPEC.md`

> 历史记录：本节是 M1.2 阶段写下的任务说明，M1.3 已完成
> （`docs/JCX_SPEC.md` 现已存在）。保留本节是因为 §32–§39 的结构建议/评级规则/
> 测试策略仍是后续里程碑参照的设计依据；当前实际的下一步见 §69。

这是接手 Agent 应该立即执行的任务。

创建：

```text
docs/JCX_SPEC.md
```

不要立刻先写 Lexer。

先把当前 evidence 固化成正式格式规格。

---

# 32. JCX_SPEC 推荐结构

```text
# JCX Format Specification

1. Scope
2. Status / Evidence Levels
3. Compatibility Model
4. Encoding
5. Lexical Conventions
6. Document Structure
7. Magic Header
8. Information Fields
   8.1 X
   8.2 T
   8.3 C
   8.4 M
   8.5 L
   8.6 Q
   8.7 K
   8.8 I
   8.9 V
   8.10 w
9. Inline Fields
   9.1 [V:n]
10. Muse Directives
   10.1 %%gchord
   10.2 %%showfinger
   10.3 %%begintext
   10.4 %%endtext
   10.5 %%skip
   10.6 %%indent
11. Text Blocks
12. Voice Model
   12.1 staff
   12.2 jianpu
   12.3 tab
13. Musical Body Grammar
14. Note
15. Rest
16. Duration
17. Accidental
18. Barline
19. Repeat
20. Tuplet
21. Grace Notes
22. Tie / Slur
23. Decorations
24. Lyrics
25. Guitar Chords
26. Guitar TAB
27. Encoding / Serialization
28. Compatibility Behavior
29. Unknown / Unverified Behavior
30. Test Matrix
```

---

# 33. Evidence Level

规格中的每项都必须标：

```text
CONFIRMED
INFERRED
UNVERIFIED
```

定义：

## CONFIRMED

真实 legacy corpus 或静态逆向直接证明。

例如：

```text
[V:1]
[V: 1]
```

存在。

## INFERRED

根据：

- ABC convention
- legacy string
- help documentation
- 多个样本

合理推断，但尚未完全验证。

例如：

```text
%%gchord name=1;...
```

中 `1` 的精确含义。

## UNVERIFIED

尚无足够证据。

必须明确写：

```text
UNVERIFIED
```

而不是为了规格完整性自行补全。

---

# 34. M1.4 Lexer 设计建议

写完规格之后再进入 Lexer。

推荐：

```text
src/formats/jcx/lexer/
├── token.ts
├── lexJcx.ts
├── lexBody.ts
└── sourceSpan.ts
```

---

## 34.1 不建议一次 Lexer 整个文件

JCX 是明显的 line-oriented + body-token 两层格式。

推荐：

```text
Source
 ↓
Document line scanner
 ↓
Header / Directive / TextBlock / Body Line
 ↓
Body Lexer
 ↓
Music Tokens
```

也就是：

```text
top-level lexer
+
music body lexer
```

而不是用一个超大 regex lexer 解决一切。

---

# 35. Token 必须包含 Source Span

为了：

- 报错
- 编辑器定位
- source ↔ visual sync
- round-trip
- diagnostics

Token 最好包含：

```ts
interface SourcePosition {
  offset: number;
  line: number;
  column: number;
}

interface SourceSpan {
  start: SourcePosition;
  end: SourcePosition;
}
```

Token：

```ts
interface JcxToken {
  kind: JcxTokenKind;
  raw: string;
  span: SourceSpan;
}
```

不要只保存：

```ts
{ kind, value }
```

否则以后编辑器会重新返工。

---

# 36. Parser 必须追求 Lossless

项目目标不是只“读懂音乐”，而是：

> 打开 legacy `.jcx` → 编辑 → 保存 → 最大限度不破坏原文件信息。

因此推荐：

```text
Lossless AST
+
Normalized Domain Model
```

两个层级。

---

## 36.1 Lossless AST

负责：

- 原字段顺序
- 重复字段
- whitespace
- comments
- raw directive
- unknown future extension
- source span
- legacy aliases

例如：

```ts
interface JcxFieldNode {
  type: 'field';
  key: string;
  value: string;
  raw: string;
  span: SourceSpan;
}
```

---

## 36.2 Domain Model

负责：

- Music semantics
- UI
- Playback
- Rendering
- Editing commands

例如：

```ts
interface Score {
  title?: string;
  meter?: Meter;
  key?: KeySignature;
  voices: Voice[];
}
```

不要让 UI 直接操作 raw AST。

---

# 37. Serializer 应支持两种模式

建议：

```ts
serializeJcx(document, {
  mode: 'preserve'
})
```

和：

```ts
serializeJcx(document, {
  mode: 'canonical'
})
```

## preserve

目标：

- 尽量保留源文件结构
- 保留原 encoding
- 保留 field order
- 保留 alias
- 保留 comments/layout text
- 适合 legacy 文件编辑

## canonical

目标：

- 输出 Muse Next 标准格式
- 默认 UTF-8
- 统一字段格式
- 适合新文件

---

# 38. Round-trip 定义

M1.8 不应只测试：

```text
parse succeeds
```

至少分三级。

## Level 1 — Parse

```text
legacy source
→ parse
```

不报错。

## Level 2 — Semantic Round-trip

```text
source
→ parse
→ serialize
→ parse
```

两个 AST/Domain 语义一致。

## Level 3 — Preserve Round-trip

未编辑文档：

```text
source
→ parse
→ serialize(preserve)
```

目标尽可能：

```text
same text
```

如果 encoding 也 preserve，则进一步：

```text
same bytes
```

这将是高价值 compatibility 指标。

---

# 39. Test Strategy

## 39.1 不提交真实歌曲

公开测试不能复制 legacy song corpus。

## 39.2 自建 Fixture

目录：

```text
tests/fixtures/jcx/
```

使用自己编写的最小案例：

```text
minimal.jcx
voice.jcx
inline-voice.jcx
text-block.jcx
gchord.jcx
lyrics.jcx
tuplet.jcx
grace.jcx
tab.jcx
jianpu.jcx
```

每个 fixture 只验证一个 grammar feature。

## 39.3 Local Corpus Regression

真实 11 文件仍然应该参与本地测试。

例如后续增加：

```bash
npm run jcx:corpus-test
```

它可以：

```text
scan
parse
serialize
reparse
validate
```

但 corpus 本身保持 git ignored。

---

# 40. M2：Notation Rendering

> 本节是早期规划，**M2 T0–T9 已全部完成并于 2026-09-22 封板**，实际状态与债务见
> §30.1「M2 进行中状态」。

完成 JCX format layer 后进入渲染。

推荐优先级：

```text
1. Chord Diagram
2. Jianpu
3. TAB
4. Staff
```

理由：

- Chord 已经有可借鉴 SVG 实现；
- Jianpu 是 Muse 的核心差异能力；
- TAB 也是重要功能；
- Staff 可以评估 VexFlow 作为 adapter。

---

# 41. VexFlow 原则

可以用：

```text
VexFlow
```

帮助渲染五线谱。

但一定坚持：

```text
Muse Domain Model
        ↓
VexFlow Adapter
        ↓
VexFlow
```

不要：

```text
JCX Parser
    ↓
VexFlow objects
```

否则：

- Jianpu 难实现；
- TAB/Chord 被框架绑死；
- Playback/Editor 依赖 renderer；
- 文件格式和渲染耦合。

---

# 42. Jianpu

简谱很可能需要：

```text
Custom SVG renderer
```

不要指望通用西方乐谱库直接解决。

建议：

```text
Domain Note
 ↓
Jianpu Layout
 ↓
Jianpu Glyph/Layout Model
 ↓
SVG
```

后续应独立建立：

```text
src/notation/jianpu/
```

---

# 43. TAB

TAB 也建议先有自己的 semantic model。

例如：

```ts
interface TabNote {
  string: number;
  fret: number;
  duration: Duration;
  techniques?: TabTechnique[];
}
```

不要用 ASCII 文本作为 Domain Model。

---

# 44. M3 Editor Core

> **M3.P0 amendment (2026-10-07):**
> 本节的 Command Architecture 继续有效，但「Command 直接修改 mutable Domain」的写回模型已被 M3.P0 supersede。
> 现行编辑链为 Command → minimal TextPatch → Exact Source → loadJcx() → versioned semantic snapshot。见 `docs/M3_EDITOR_CORE_PLAN.md` §3.2 / D1。

编辑层建议采用 Command Architecture。

例如：

```text
InsertNoteCommand
DeleteSelectionCommand
ChangeDurationCommand
SetChordCommand
ChangeVoiceCommand
```

核心：

```text
Command
 ↓
Domain Model
 ↓
Undo / Redo
```

不要直接让 React component 任意 mutation。

---

# 45. Source ↔ Visual Sync

> **M3.P0 amendment (2026-10-07):**
> 本节的跨 Source / Domain / Render 可定位目标继续有效；永久 stable NodeId 不再是唯一实现要求，增量更新也不属于 M3 Core 首版。
> 现行 identity / reconciliation 规则见 `docs/M3_EDITOR_CORE_PLAN.md`。

这是长期关键能力。

推荐所有 Domain/AST node 都有稳定 identity：

```ts
type NodeId = string;
```

建立：

```text
Source span
↕
AST node id
↕
Domain node id
↕
Rendered element
```

这样后续才能：

- 点谱面 → 光标跳 source
- 点 source → 高亮谱面
- diagnostics
- incremental update

---

# 46. M4 Playback

建议分：

```text
Transport
Timeline Builder
Playback Events
Audio/MIDI Adapter
```

即：

```text
Score
 ↓
Timeline
 ↓
PlaybackEvent[]
 ↓
MIDI / WebAudio
```

不要 Renderer 驱动 Playback。

---

# 47. MIDI

原 Muse 是 Windows MIDI API。

Muse Next 不需要照搬。

可选：

- Web MIDI（环境允许时）
- Electron/native bridge
- Tone.js / WebAudio
- SoundFont
- MIDI file writer

关键：

> Playback Core 使用平台无关事件模型。

---

# 48. Import / Export

后续规划：

## Import

- `.jcx`
- ABC
- MIDI
- ASCII Guitar TAB

## Export

- `.jcx`
- ABC
- MIDI
- PDF
- Print

EPS/PostScript 不属于早期目标。

---

# 49. Print / PDF

Electron 可以提供：

```text
print
printToPDF
```

但谱面本身应先生成：

```text
page layout model
```

而不是直接对 UI 截图打印。

未来结构：

```text
Score
 ↓
Layout Engine
 ↓
Pages
 ↓
SVG / DOM
 ↓
Print / PDF
```

---

# 50. Legacy Custom Ornament

原系统：

```text
AdvanceNote.exe
default.dec
```

说明 Muse 支持自定义 ornament / graphic symbols。

历史理解包括：

- line
- circle
- bezier
- polygon
- fill

该能力优先级较低。

规划在：

```text
M5 / M6
```

之后再逆向。

不要阻塞 JCX Core。

---

# 51. 版权 / Clean-room 边界

非常重要。

## 不应发布

- 原 `Muse.exe`
- 原 installer
- 原歌曲 corpus
- 原 `MAESTRO.TTF`（授权不明确）
- 原 help 文档的大段复制
- 原二进制资源直接嵌入

## 可以做

- 根据文件格式行为写新 Parser
- 自己定义 AST
- 自己实现 renderer
- 自己绘制 chord diagram
- 使用 MIT 项目中许可允许的代码/思路
- 自己编写测试 fixture
- 描述兼容行为
- 提供格式迁移工具

---

# 52. 不要做的架构选择

### 1. 不要直接翻译 MFC class

错误：

```text
CMuseDoc → MuseDoc class
CMuseView → MuseView class
```

新架构不需要复制 2000 年代 MFC Document/View。

### 2. 不要以 VexFlow 为 Domain

已经解释。

### 3. 不要用 regex 拼一个巨大 parser

JCX 已经确认有：

- header
- inline field
- text block
- nested syntax
- chord
- grace
- tuplets
- decorations
- aliases

应正式 Lexer/Parser。

### 4. 不要过早 Canonicalize

例如：

```text
ins → instrument
vol → volume
```

可以在 Domain normalize。

但 Lossless AST 必须知道原始写法。

### 5. 不要把 Scanner 演变为 Parser

Scanner v0.2 已完成使命。

---

# 53. 当前最重要的设计原则

后续 Agent 请始终保持：

```text
RAW SOURCE
    ↓
LOSSLESS AST
    ↓
NORMALIZED DOMAIN
    ↓
APPLICATION
```

而不是：

```text
RAW SOURCE
    ↓
NORMALIZED JS OBJECT
```

因为后者会丢：

- 原字段顺序
- comments
- alias
- spacing
- source location
- future extension

最终破坏 legacy round-trip。

---

# 54. 下一位 Agent 开工顺序

建议严格按以下顺序：

## Step 1

先确认 repo 状态：

```bash
git status
git log --oneline -5
```

## Step 2

确认当前文件：

```bash
find src scripts docs tests -maxdepth 4 -type f | sort
```

## Step 3

执行：

```bash
npm run typecheck
npm run jcx:scan
```

预期：

```text
Unknown lines:    0
Unknown patterns: 0
```

## Step 4

阅读：

```text
docs/generated/jcx-corpus-report.md
scripts/jcx/*
src/formats/jcx/*
```

## Step 5

创建：

```text
docs/JCX_SPEC.md
```

## Step 6

不要立即改 parser。

先提交 spec：

```bash
git add docs/JCX_SPEC.md
git commit -m "docs(jcx): add initial JCX format specification"
```

## Step 7

再开始 M1.4 Lexer。

---

# 55. M1.3 Definition of Done

`JCX_SPEC.md v0.1` 完成标准（**全部完成**；逐条证据同步维护在
`docs/JCX_SPEC.md` 的 Appendix C，本节不重复誊写，只给指针）：

- [x] Encoding —— JCX_SPEC §4
- [x] `%MUSE2` —— JCX_SPEC §7
- [x] 10 Headers —— JCX_SPEC §8.1–§8.11
- [x] `[V:...]` —— JCX_SPEC §9.1–§9.5
- [x] 6 Directives —— JCX_SPEC §10.1–§10.6
- [x] text block —— JCX_SPEC §11
- [x] Voice attributes —— JCX_SPEC §12.2
- [x] attribute alias —— JCX_SPEC §12.3
- [x] Voice style —— JCX_SPEC §12.6
- [x] body feature inventory —— JCX_SPEC §13–§26
- [x] gchord syntax —— JCX_SPEC §10.1
- [x] evidence level —— JCX_SPEC §2.1 + 全文标注
- [x] known unknowns —— JCX_SPEC Appendix A
- [x] serialization constraints —— JCX_SPEC §5.11 / §27 / §29.5
- [x] test matrix —— JCX_SPEC §30

不要为了“完整”虚构没见过的语法。

---

# 56. M1.4 Definition of Done

Lexer 应做到（**全部完成**；命令见 §30.1）：

- [x] 不依赖 Electron —— `src/formats/jcx/{encoding,lexer}/` 下无 `electron` import
- [x] pure TypeScript —— 同上，纯函数 + 类型，无 Node 专有 API 依赖
- [x] source spans —— `lexer/sourceSpan.ts`，每个 token 带 `span`
- [x] raw lexeme —— `token.raw`，`flattenTokens`/`rawOf`（`lexer/token.ts`）
- [x] top-level line grammar —— `lexer/lexLineKinds.ts` + `lexDocument.ts`
- [x] body tokens —— `lexer/lexBody.ts` / `lexBodyPitch.ts` / `lexBodyTab.ts`
- [x] no uncaught error on 11-file corpus —— `npm run jcx:corpus-test`，11/11 OK（§30.1）
- [x] clear diagnostics —— `lexer/diagnostics.ts`，`npm run jcx:corpus-test` 输出的
      err/warn/info 分级统计（§30.1：0 error / 1 warning / 29 info）
- [x] self-authored fixtures —— `tests/fixtures/jcx/*.jcx`，全部自构、不含语料原文
- [x] strict TypeScript passes —— `npm run typecheck`

---

# 57. M1.5 Definition of Done

AST（**全部完成**；命令见 §30.1）：

- [x] lossless —— `printAst(buildAst(lexJcx(bytes))) === decodeJcx(bytes).text`，
      `tests/unit/jcx/ast/lossless.test.ts` 断言①，全部 fixture 通过
- [x] comments preserved —— `commentLine` 节点（`ast/nodes.ts`），
      `tests/fixtures/jcx/comment-lines.jcx` / `inline-percent.jcx`
- [x] text blocks preserved —— `JcxTextBlockNode`（begin/lines/end），
      `tests/fixtures/jcx/text-block.jcx`
- [x] directive raw value preserved —— `directiveLine.children` 保留整段
      `directiveValue` token，`tests/fixtures/jcx/unknown-directive.jcx`
- [x] duplicate fields preserved —— `tests/fixtures/jcx/duplicate-fields.jcx` +
      `tests/unit/jcx/ast/preservation.test.ts`（T5 新增）
- [x] order preserved —— AST 行顺序即原文行顺序（`buildLines.ts` 单趟顺序处理）
- [x] inline fields preserved —— `JcxInlineFieldLineNode`，
      `tests/fixtures/jcx/inline-voice.jcx` / `inline-voice-spaced.jcx` /
      `inline-voice-alternating.jcx`
- [x] unknown/future syntax representation —— 通用 token 叶子机制
      （`ast/nodes.ts` 的 `JcxTokenLeaf` 作为 `JcxBodyNode` 永久成员），
      语料回归的残留叶子清单见 §30.1
- [x] source span —— 每个节点的 `AstPath` + `span`（`ast/nodes.ts` /
      `ast/astPath.ts`）
- [x] no renderer dependency —— `src/formats/jcx/ast/` 下无任何 `notation` /
      渲染层 import

---

# 58. M1.6 Definition of Done

Parser（**已完成**，逐条证据见 §30.1「M1.6 实际状态」末尾的 DoD 清单）：

- [x] 11 local corpus files parse
- [x] no crash
- [x] meaningful diagnostics
- [x] V aliases normalize
- [x] styles optional
- [x] UTF-8 / GB18030 supported
- [x] Muse marker optional
- [x] text block safe
- [x] guitar directives represented
- [x] music body represented structurally

---

# 59. M1.7 Definition of Done

Serializer：

- [x] AST → JCX
- [x] UTF-8
- [x] GB18030 compatibility
- [x] preserve mode
- [x] canonical mode
- [x] field order
- [x] duplicate fields
- [x] text blocks
- [x] inline fields
- [x] Muse directives
- [x] Voice aliases

逐条证据见 §30.1「M1.7 实际状态」末尾。

---

# 60. M1.8 Definition of Done

至少：

```text
11 / 11 corpus:
parse success
serialize success
reparse success
semantic equality
```

并尽量统计：

```text
byte-identical preserve rate
line-identical preserve rate
semantic round-trip rate
```

这些可以变成未来项目的重要 regression metrics。

**M1.7 T7 现状说明（不改写上面的 DoD 定义，仅记录已覆盖到什么程度）**：
本节列出的核心指标——`11/11 corpus` 的 parse success / serialize success /
reparse success / semantic equality，以及 byte-identical / line-identical /
semantic round-trip 三项 rate——已经由 `npm run jcx:corpus-test` 第四级
（`scripts/jcx/lib/roundtripInvariants.ts` + `printRoundtripSection`）在真实
语料上持续统计并作为常驻 regression metrics 输出：实测 byte-identical
11/11、line-identical 11/11、semantic 11/11、canonical 幂等 11/11（数字见
§30.1「M1.7 实际状态」）。**建议 M1.8 剩余范围**收敛到这份 DoD 未覆盖、
本次也未做的部分：

1. 把这四个指标接入某种持续回归看板/CI 产物（当前只在本地手动跑
   `npm run jcx:corpus-test`；当前 GitHub Actions workflow 不执行该命令，脚本在本地语料缺失时打印跳过并 exit 0——
   见脚本文件头「语料不进 git」）；
2. `fixture` 级 `roundtrip.test.ts` 矩阵目前只有 11 个 legacy 语料对应的
   `tests/fixtures/jcx/**`，**尚未系统性构造能触发 canonical 三条已知限制
   （`canonical/body.ts` 文件头①②③）之外的边界场景**的最小 fixture，用于
   长期守住这几条限制不扩大；
3. round-trip 的「幂等」目前只在语料/fixture 上观测为真，尚未有单元级不变量
   证明「除已知限制①外必然幂等」这个性质本身（目前是经验观测，不是被证明的
   不变量）；
4. 未覆盖：多编码往返（GB18030 preserve → 转码到 UTF-8 → 再转回 GB18030）的
   语料级回归——当前 preserve byte-identical 只验证「原编码 → 原编码」，
   `options.encoding` 显式转码路径只有 fixture 级 `preserve.test.ts` 的单元
   用例，未接入语料脚本。

这些都不是「往返正确性还没做好」，而是「往返正确性已经做好之后，测试基础设施
和边界覆盖面还能再往前一步」的建议，留给下一位接手 Agent 判断优先级。

**M1.8 实施记录（T0–T4 逐条勾选，2026-09-16，证据见 §30.1「M1.8 实际状态」）**：

DoD 打勾只按最终实际结果给，不支持的条目不勾并写原因；本地跑绿只证明脚本
与 workflow 配置正确，**不等价于 CI 已跑绿**——见下方「CI 待确认」条目。

- [x] *11/11 corpus parse success* —— `npm run jcx:corpus-test` parse 级
  11/11 OK（本次未改动 parse 层，沿用 M1.6/M1.7 已证明的现状）。
- [x] *serialize success* —— round-trip 级 byte-identical 11/11，无
  `jcx.corpus.roundtrip-uncaught` 命中。
- [x] *reparse success* —— M1.8 T0 起 reparse-clean 纳入失败条件，实测
  11/11；canonical 输出自身 diagnostics 无 error 级的契约哨兵
  （`roundtrip.test.ts` 「契约哨兵」用例）同样全绿。
- [x] *semantic equality* —— L2 投影相等，语料 11/11（唯一 fixture 级豁免
  `unclosed-chord.jcx` 不出现在语料，语料本身零豁免）。
- [x] *byte-identical preserve rate* —— 11/11（含 10 个 GB18030 文件）。
- [x] *line-identical preserve rate* —— 11/11（观测项，非失败条件）。
- [x] *semantic round-trip rate* —— 11/11，另加 M1.8 T1 的 canonical
  document closure 零豁免矩阵 11/11（比 DoD 原定义更强的不变量）。
- [x] *fixture report 复用同一判断逻辑* —— `tests/unit/jcx/serialize/
  fixtureMatrix.ts` 单一来源，`roundtrip.test.ts` / `roundtrip.closure.
  test.ts` / `scripts/jcx/fixture-report.ts` 三处 import 同一份函数；
  `git grep` 确认 `L2_KNOWN_LIMITATION =` 只有一处定义。
- [x] *fixture report 显式分母* —— `npm run jcx:fixture-report` 本地实测
  见 §30.1（102 fixture，known limitation 1/102 单独列出，unexpected 0，
  exit code 由 unexpected/失败条件驱动）。
- [x] *HANDOFF 无语料文件名/本地路径* —— 已自查确认本次新增段落不含本地
  绝对路径与真实语料文件名（fixture 名如 `unclosed-chord.jcx`/
  `grace-unclosed.jcx` 是自建测试样本，不是语料，允许出现）。
- [x] **CI 三平台（macOS/Windows/Ubuntu，见 `.github/workflows/ci.yml`
  `strategy.matrix.os`）在 `npm run jcx:fixture-report` 步骤上实际跑绿** ——
  2026-09-16 GitHub Actions run 35054230663（commit 3042659）三平台的
  typecheck / `npm test` / fixture report 步骤均 success。首次 run
  35054050143 的 Windows `npm test` 失败为 fixture 名反斜杠分隔符问题，
  已在 `roundtrip.helpers.ts` 归一化后重跑通过。

---

# 61. 后续大阶段规划

## M2 — Rendering

目标：

```text
打开 JCX
→ 真正看到谱面
```

顺序建议：

1. chord
2. jianpu
3. tab
4. staff

## M3 — Editing

目标：

```text
真正可以改谱
```

包括：

- selection
- caret
- command
- undo
- redo
- note editing
- lyrics
- chord editing
- source sync

## M4 — Playback

目标：

```text
真正可以听
```

包括：

- tempo
- transport
- cursor
- MIDI
- playback events
- per-voice instrument/volume

## M5 — Import/Export

目标：

- MIDI import/export
- ABC import/export
- ASCII TAB import
- PDF
- Print

## M6 — Compatibility / Distribution

目标：

- Windows
- macOS
- packaging
- migration
- corpus regression
- legacy behavior verification
- optional ornament system

---

# 62. 风险清单

## R1 — Corpus 只有 11 个

Unknown=0 只表示：

```text
这 11 个样本
```

不能证明所有 Muse 文件格式。

设计必须接受 future unknown syntax。

## R2 — ABC 与 Muse Extension 边界

不要假设所有语法都是标准 ABC。

也不要假设所有语法都是 Muse 私有。

应在 spec 标注来源和 evidence。

## R3 — Encoding

GB18030 是真实主流 legacy encoding。

编码处理不能放在 UI 层。

## R4 — Round-trip 信息丢失

如果直接解析进 normalized model：

```text
字段顺序
alias
comment
spacing
layout directives
```

很容易丢失。

所以 Lossless AST 是强烈推荐。

## R5 — Jianpu

通用 notation 库不一定支持 Muse 的简谱细节。

预期需要 custom renderer。

## R6 — TAB

Muse TAB 语法未完全恢复。

不能依赖旧 guitar-tabs-editor parser。

## R7 — 原字体授权

不要直接发布 `MAESTRO.TTF`。

---

# 63. 可用的成功标准

项目不是以“UI 看起来像 Muse 2.70”为成功。

更有价值的指标：

```text
Legacy Open Rate
Round-trip Success Rate
Semantic Preservation Rate
Renderer Coverage
Editing Coverage
MIDI Playback Accuracy
```

例如：

```text
11 / 11 legacy samples parse
11 / 11 serialize
11 / 11 reparse
```

是比“界面完成 80%”更重要的早期目标。

---

# 64. 推荐 Commit 粒度

建议后续：

```text
docs(jcx): add initial JCX format specification

feat(jcx): add source span model

feat(jcx): add document lexer

feat(jcx): add music body lexer

feat(jcx): add lossless AST

feat(jcx): parse document fields and directives

feat(jcx): parse voice definitions

feat(jcx): parse music body

feat(jcx): add serializer

test(jcx): add round-trip fixtures

test(jcx): add local corpus regression runner
```

不要一个 commit 一次性塞完 Lexer + AST + Parser + UI。

---

# 65. 推荐 Agent 工作方式

每推进一种语法：

```text
1. 找 corpus evidence
2. 写 spec
3. 写 minimal fixture
4. 写 test
5. 实现 parser
6. 跑 typecheck
7. 跑 tests
8. 跑 local corpus
9. commit
```

即：

```text
Evidence-driven development
```

而不是“根据 ABC 经验一次性猜完整格式”。

---

# 66. 接手 Agent 不应该重新讨论的问题

以下决策已经基本收口：

### Desktop Runtime

当前选择：

```text
Electron
```

没有明显 blocker 不要切 Tauri。

原因：

- 当前项目强调 TypeScript-first；
- 不希望此阶段增加 Rust 维护面；
- 文件格式逆向和编辑器复杂度已经足够高。

### Domain Architecture

坚持：

```text
JCX
→ AST
→ Domain
→ Renderer
```

不要让 Renderer 模型成为 Domain。

### Corpus

真实 `.jcx` 保持本地 ignored。

### Scanner

v0.2 已完成。

不要继续做“大而全 Scanner”。

---

# 67. 当前最值得优先解决的问题

按优先级：

```text
P0  JCX_SPEC
P0  Lexer
P0  Lossless AST
P0  Parser
P0  Serializer
P0  Round-trip

P1  Chord renderer
P1  Jianpu renderer
P1  TAB renderer

P1  Editor Core

P2  MIDI
P2  Staff rendering
P2  Import/export

P3  Ornament
P3  Legacy ancillary features
```

---

# 68. 最终目标形态

理想架构：

```text
                       ┌──────────────────┐
                       │    JCX Source    │
                       └────────┬─────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │ Decoder / Lexer  │
                       └────────┬─────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │  Lossless AST    │
                       └────────┬─────────┘
                                │
                         Normalize
                                │
                                ▼
                       ┌──────────────────┐
                       │   Music Domain   │
                       └────────┬─────────┘
                                │
              ┌─────────────────┼─────────────────┐
              │                 │                 │
              ▼                 ▼                 ▼
       ┌────────────┐    ┌────────────┐    ┌────────────┐
       │  Renderer  │    │   Editor   │    │  Playback  │
       └─────┬──────┘    └────────────┘    └────────────┘
             │
   ┌─────────┼─────────┬──────────┐
   ▼         ▼         ▼          ▼
 Staff     Jianpu      TAB       Chord
```

反向保存：

```text
Domain Changes
      ↓
AST Update
      ↓
Serializer
      ↓
JCX
```

> **M3.P0 amendment (2026-10-07):**
> 该反向写回链为历史设计，不再作为 M3 实现路线。
> 普通编辑以 Exact Source 为持久化权威，通过最小 TextPatch 修改后重新解析；canonical serializer 仅用于显式 Normalize Copy。

---

# 69. 当前明确的下一任务

M0–M2.5、M3.P0、M3 T0、M3 T1（T1a / T1b / T1c）、M3 T2 已封板（各阶段提交与 CI run 见 §30 与 §30.1）；**M3 T3a / T3b / T3c 实现完成并已合并 main**（T3a `087dc36` / main CI run 39585682584；T3b `dfd3fcf` / main CI run 39928586564；T3c `ac21ffd` / main CI run 40308679683；均三平台 success）；**T3（macOS 源码编辑范围）✅ SEALED**（2026-10-29 Gate C docs-only seal `e414ba3`，main CI run 40838859596 attempt 2 三平台 success，仅 macOS 范围；Gate B1 PASS WITH DOCUMENTED EXCEPTIONS，见 §30.1「M3 T3c 实际状态 / T3 macOS Scope Seal Candidate」）；macOS 开放源码编辑，**Windows / Linux 源码面板保持只读，T3 跨平台完整范围未封板**（G4-Windows / G4-Linux 未验收）；构建 / 打包 F1 / F2 待解决（M3 整体 package smoke 与 M3 Seal 前必须解决）；**M3 T4（Save / Save As + 替换守卫）Seal candidate（2026-12-24 Gate C docs-only seal，该提交合并后的 main CI 三平台 success 后为 ✅ SEALED）：Gate A / B1 / B2 / B3 均已 PASS**（macOS 本地验收范围；Gate B3 于 2026-10-30 签署，基线 `07f6052`；2026-11-02 建 PR #5，PR CI 测试层修复 `a8c6059` 后三平台全绿；见 §30.1「M3 T4 实际状态 / T4 Seal Candidate」）；**Gate B4 PASS（2026-12-23 用户裁决；组字中 Cmd+S 列为例外，2026-12-24 追加接受 R12 拖放未完成为例外；head `e6f1af4`，PR CI run 51092988014 三平台 success）；PR #5 已合并 main（2026-12-23，`3ae2f31` / main CI run 51308936140 三平台 success）；Gate B5（跨平台 W-DISK / 三平台定稿）PASS（2026-12-24 用户裁决；PR #8 合并为 `5b8a18d` / main CI run 51525955775 三平台 success）；Windows / Linux 真实 GUI 未验收**；T5 NOT AUTHORIZED，T6–T9 NOT STARTED，整个 M3 未封板，产品正式发布未批准（T3–T5 只允许开发构建）。（2026-10-23 时此处的「T3b / T3c NOT STARTED」「Q8 / Q9 待裁决」「从 SP-KEY-P 开始」均已过期；2026-10-29 时此处的「Next = M3 T4 只读 preflight」亦已过期。）**当前暂停点**：T4 docs-only seal 提交待合并与 main CI 三平台 success（见 §30.1「Gate C」）；之后 T5 只读 preflight 须单独授权。T3（macOS 范围）seal CI run 号已于 2026-11-02 补记（40838859596 attempt 2）。

恢复时：

```text
0–3. 历史（2026-09-22 暂停等 Claude Design、M2.5 T0–T9c 逐项完成与 2026-10-06 封板）见 §30.1；
   长期约束仍有效：新的架构守卫必须新建 `architecture.<stage>.test.ts`，不得往 `architecture.test.ts` 追加；
   不得顺手实现 Staff tier 2（M2.5 债务按 §30.1「M2.5 债务分类」处理）；
4. **M3.P0 Editor Core Planning ✅ SEALED（2026-10-07）**：架构冻结方案 `docs/M3_EDITOR_CORE_PLAN.md` v5（见 §30.1「M3.P0 实际状态」）；
   早期的 M3A / M3B / M3C 拆分只是历史分组名，正式阶段为方案 §22 的 T0–T9；
5. **M3 T0 纯核心契约 ✅ SEALED（2026-10-09，`bee1224`，CI run 37944766436 attempt 1 三平台 success）**（见 §30.1「M3 T0 实际状态」）；M3.P0 的 CI 为 run 37513609019（`c046260`）；
6. **M3 T1 已按 T1a / T1b / T1c 拆分**（用户 2026-10-10 裁决：D2 documentId 保持 T0 的 number；启动 demo = 0；main 进程级
   递增正整数分配器只在 Open 成功后分配，将来 New 也用它（T1 不做 New IPC）；D4 sameFile 不做大小写折叠、realpath 原样比较
   OR POSIX meaningful dev/ino、Windows 不用 ino、无法确认返回 unknown，T4 / T5 写盘保护遇 unknown 必须 fail closed；
   D5 原始字节上限 1 MiB（1,048,576），读前 / 句柄后 / 有界读取中三处防护；D7 其余读取失败归 read-failed；
   D8 SourceInspector 在 T1–T3 暂为 readOnly，接线属 T1c）。
   **（历史）M3 T1a**（codec 入口 `src/formats/jcx/codec.ts` + main 纯 helper `src/main/document/**` + open 契约
   `src/shared/openContracts.ts` + Electron runtime codec probe `npm run test:electron-codec` + CI 步骤）：implementation、
   本地全部 gate 与独立 review（含 TOCTOU 读取一致性复核修复）已通过，**代码已完成三平台验证**（`cbba29c`，
   CI run 38035446020 attempt 1 三平台 success，见 §30.1「M3 T1a 实际状态」）；
   T1a docs seal `2cd118a`（CI run 38037437600）后 **T1a ✅ SEALED**。
   **M3 T1b** 按用户裁决拆为 T1b-1 / T1b-2：**T1b-1 纯协议层**（激活协调器、能力表一致性、sender / payload 校验）实现完成，
   已提交 `104b8e0`，CI run 38040120314 三平台 success（见 §30.1「M3 T1b-1 实际状态」）；
   T1b-2 再拆为 T1b-2a / T1b-2b：**T1b-2a**（main / preload 接线、HIGH-1 双重导航失效）已提交 `b198bb1`，CI run 38044009269
   三平台 success；T1b-2b preflight 实测发现进程级上限 2 允许同窗口叠加离屏孤儿对话框，按裁决做 **T1b-2a′**（每个窗口实例最多一个
   未 settle 的选择器、orphaned 诊断、共享窗口接线），已提交 `1bb9755`，CI run 38047444068 三平台 success（见 §30.1「M3 T1b-2a′ 实际状态」）；
   **T1b-2b-1**（三平台真实 Electron 窗口 IPC smoke）代码验收通过：`158114d`，CI run 38148415852 三平台 success（smoke：macOS 45 cases
   44 passed + 1 observed、Windows 47 = 42 + 5 observed、Ubuntu 46 = 40 + 6 observed；Windows UNC 实际通过；Linux 的
   `crash.renderer-gone` 为 `os-sigkill` 硬门，forceCrash 半退出由 `risk.linux-force-crash-stall` 单独观测、仍是残余风险；见 §30.1
   「M3 T1b-2b-1 实际状态」），docs `1eb2289` 合并 main（CI run 38149886220）。Seal Preflight 裁决不新增 T1b-2b-2，
   **T1b ✅ SEALED**（2026-10-11 docs-only seal `bb9231d`，CI run 38151844787 三平台 success；见 §30.1「M3 T1b 整体实际状态」，
   含四项正式裁决）。**T5 冲突未解决**：强制关闭走 `win.destroy()` 与 macOS sheet 不兼容，
   原版 T5 合同仍冻结，T5 preflight 必须专项验证（T1b-2b-1 另观测到 Windows / Linux 关窗后原生对话框 5 s 内不 settle）。
   **M3 T1c**：只读 Preflight（r2）已裁决 Q1–Q8 与三阶段 B′（激活不确定 / dirty 恢复、iframe / opener 审查等前置问题均已裁决，见 §30.1
   「M3 T1c-1 实际状态」）。**T1c-1 窗口安全加固**代码验收通过（`b79172e`，CI run 38215803880 三平台 success；不封板）。
   **T1c-2 会话迁移与新 Open IPC 切换**代码验收通过（`d8cb04e`，CI run 38220816649 三平台 success；旧 `muse:open-score` 已原子删除，
   renderer 产物检查进 CI；不封板，见 §30.1「M3 T1c-2 实际状态」）。
   **T1c-3** 按 2026-10-12 用户批准的修订后阶段 Seal Gate 完成：macOS 真实 GUI 人工辅助验收（M1–M6 PASS、M7 N/A、M8 PASS、M9 不适用）；
   Windows / Ubuntu 以三平台 CI 为阶段依据，**真实 GUI 人工验收未执行**，是对应平台产品发布前的强制硬门（见 §30.1「M3 T1c-3 实际状态」
   中的「验收范围修订」）。**T1c 与 M3 T1 整体 ✅ SEALED**（docs-only seal `05359f0`，CI run 38233013156 三平台 success）。
   构建 / 打包问题 F1、F2 待解决（M3 整体 package smoke / Seal 前必须解决）。整个 M3 未封板；产品正式发布未批准，不发布、不打 tag、不分发安装包。
   **M3 T2 History Core**：Preflight r3（Q1–Q7、C1–C2 已裁决）→ 代码 `1b2a1cf`（CI run 38559027099 三平台 success）→ **✅ SEALED**
   （docs-only seal `5363d38`，CI run 38562968395 三平台 success）。
   **M3 T3**（源码输入 + 解析调度，§22）：Preflight r3 与实施 Gate 附录 v2 已裁决（Q1–Q7；G4 分平台），拆为 T3a / T3b / T3c；T3c Preflight 中
   Q8（只适用于 macOS：Q8-B′ settled 只诊断不吸收、Q8-b(i) 失焦时原文提交为一个事务）与 Q9（Q9-A UA-CH 平台判定、Q9-S1 macOS 限定范围 Seal）已裁决。
   **T3a ✅ 实现与 CI Gate PASS，已合并 main**（`ffd37c9` / CI run 39581666437 → PR #1 → `087dc36` / main CI run 39585682584，三平台 success；
   见 §30.1「M3 T3a 实际状态」，含遗留技术债）；T3a 合并时源码面板在所有平台仍为只读。
   **T3b ✅ 实现与三平台 CI 通过，已合并 main**（SP-KEY-P 通过 → `6bf8faf` / CI run 39924238908 → PR #2 → `dfd3fcf` / main CI run 39928586564，三平台 success；
   见 §30.1「M3 T3b 实际状态」，含证据等级与遗留风险）；T3b 合并时源码面板仍为只读。
   **T3c 实现完成，已合并 main（仅 macOS 开放源码编辑）**（2026-10-26：Preflight r0 → r1.1 勘误与统一裁决 → Gate B1 → `d18dcb6` / PR CI 40307209387 → PR #3 rebase 合并为
   `ac21ffd` / main CI run 40308679683，三平台 success；Gate B1 PASS WITH DOCUMENTED EXCEPTIONS（仅限 macOS 15.3.2 实机；M-8、U-5 主进程 reload 的物理路径
   INCONCLUSIVE 而程序化入口测试 PASS，听写 / Voice Control N/A）、B2 / B3 PASS；见 §30.1「M3 T3c 实际状态 / T3 macOS Scope Seal Candidate」）。
   macOS 开放源码编辑；Windows / Linux 源码面板保持只读（`ui.edit-path-*` 在这两个平台经 UA 覆盖只证明代码路径可执行，不构成 G4）。
   **T3（macOS 源码编辑范围）✅ SEALED**——2026-10-29 Gate C docs-only seal `e414ba3`，main CI run 40838859596 attempt 2 三平台 success（仅 macOS 范围）；
   **T3 跨平台完整范围不得标 SEALED**，整个 M3 未封板。
   **M3 T4（Save / Save As + 替换守卫）Seal candidate（2026-12-24 Gate C docs-only seal，该提交合并后的 main CI 三平台 success 后为 ✅ SEALED）**：Gate A / B1 / B2 / B3 均已 PASS（macOS 本地验收范围；B3 于 2026-10-30 签署，基线 `07f6052`，分支
   `feat/m3-t4-save`；2026-11-02 建 PR #5，测试层修复 `a8c6059` 后 PR CI 三平台全绿；见 §30.1「M3 T4 实际状态 / T4 Seal Candidate」）；
   **Gate B4（macOS 真实 GUI / 实机验收）PASS**（2026-12-23 用户裁决；组字中 Cmd+S 列为例外，2026-12-24 追加接受 R12 拖放未完成为例外；head `e6f1af4`，PR CI run 51092988014 三平台 success）；
   PR #5 已合并 main（2026-12-23，`3ae2f31` / main CI run 51308936140 三平台 success）；
   **Gate B5（跨平台 W-DISK / 三平台定稿）PASS（2026-12-24 用户裁决；PR #8 合并为 `5b8a18d` / main CI run 51525955775 三平台 success）；T5 NOT AUTHORIZED**。
   **Next**：T4 docs-only seal 合并 → main CI 三平台 success → T4 ✅ SEALED；之后 T5 只读 preflight，须单独授权；
   不改 G9；Windows / Linux 的 G4 与 F1 / F2 按各自硬门另行安排。
   （历史）T1b 启动前已冻结 capability 激活协议（candidate → renderer accepted → activation ack → old revoked；失败 / 超时清理；
   并发 Open 时序，见 §30.1「M3 T1b-1 实际状态」）；之后 T1c，再 T2–T9 按方案 §22。每阶段按方案 §29 的节奏：只读 preflight → 用户裁决 → 实现 → gate →
   独立 review → 变异 → /check → 提交 → 三平台 CI → 文档 → 停下；
7. **positional-layout cross-stage checkpoint**：新的 legacy 证据显示 `%%skip` 是 voice event 序列中的 positional event，
   text block 也与 voice event 顺序关联；现有 `Score.directives[]` / `Score.textBlocks[]` + header 渲染不能完整表达原版
   positional semantics。T1 不处理：不改 Domain / parser / serializer / notation，不预设 Domain 类型。
   硬门：T5 preflight（Normalize Copy）前必须裁决 canonical positional semantics；T6 / T8 preflight 前必须明确
   layout / positioning semantics。后续继续追 0x1e / 0x1f layout consumer。
```

**M2 入口要求**（§40/§41/§52）：从 `src/domain/` 的 `Score` 出发画谱面，
不是从 JCX 文本或 AST 直接画；推荐优先级 Chord → Jianpu → TAB → Staff
（§40 理由：Chord 已有可借鉴 SVG 实现，Jianpu 是核心差异能力）。VexFlow
只能作为 Staff 的 adapter，坚持 `Domain Model → Adapter → VexFlow` 单向
依赖（§41），不得让 `JCX Parser → VexFlow objects` 短路，否则 Jianpu/TAB/
Chord 会被框架绑死、Playback/Editor 会依赖 renderer。M1.8 对 M2 的唯一
铺路义务已经兑现：`loadJcx(serializeJcx(...).text)` 这条重建一致快照的
唯一路径被 fixture 矩阵 + closure 矩阵长期钉住（见 §30.1「M1.8 实际状态」），
M2 不需要、也不应该再去动 `src/formats/jcx/serialize/**` 的行为。

不要把第一步改成：

```text
做 UI
做播放器
重构 Electron
换技术栈
重写 Scanner
重新讨论 M1.3–M1.8 已拍板的边界
```

这些都不是当前 critical path。

---

# 70. 交接结束语

当前项目已经跨过最不确定的一步：

> “JCX 到底是什么？”

现在已经知道：

```text
它是一个 ABC-like、文本化、包含 Muse-specific extensions 的乐谱格式。
```

而且 11 个 legacy 样本的整行级结构已经全部分类完成。

因此接下来的工作已经从：

```text
Reverse Engineering Exploration
```

进入：

```text
Specification
→ Compiler-style Parsing
→ Compatibility Engineering
```

后续 Agent 应把项目当作一个：

> **“音乐格式编译器 + 乐谱领域模型 + 桌面编辑器”**

来设计，而不是把它当成一个普通 React UI 项目。

这会直接决定后续架构质量。

---

## Agent Start Here

```bash
git status
git log --oneline -5

npm ci
npm run typecheck
npm run jcx:scan
npm test
npm run test:electron-codec
npm run typecheck:electron-ipc
npm run test:electron-ipc        # Linux：xvfb-run -a npm run test:electron-ipc
npm run jcx:corpus-test
npm run jcx:fixture-report
```

确认 Scanner 输出：

```text
Unknown lines:    0
Unknown patterns: 0
```

确认 `jcx:corpus-test` 输出四级 OK（Lexer 级 + AST 级 + parse 级 + round-trip
级，见 §30.1「M1.7 实际状态」），`jcx:fixture-report` 输出六项指标且
`unexpected: 0`（见 §30.1「M1.8 实际状态」），`test:electron-codec` 输出 `cases=59` 且 `failed=0`（Windows 为 58 passed + 1 skip）
（只有 `file.symlink-realpath` / `file.permission-denied` 允许因平台条件 skip，见 §30.1「M3 T1a 实际状态」），`test:electron-ipc` 输出
`verdict=PASS`（截至 M3 T4：macOS 100 cases 全部 passed；Windows 102 = 98 passed + 4 observed；Linux 101 = 96 passed + 5 observed；observed 只记录事实、
不计入 passed，见 §30.1「M3 T4 实际状态 / T4 Seal Candidate」；T1b-2b-1 时的计数见「M3 T1b-2b-1 实际状态」）。Linux 上该 smoke 需要 X 显示（Xvfb）；Ubuntu 24.04 这类限制非特权 user namespace 的系统还需要
为 Electron 可执行文件加载专用 AppArmor profile（做法见 `.github/workflows/ci.yml`）；在本地这需要 sudo 修改系统安全配置，必须先经用户批准，
不得自行执行，也不得关闭 sandbox。**确认 push 后 GitHub Actions
三平台（macOS/Windows/Ubuntu）是否已经跑绿**——本地全绿不等于 CI 已确认，
见 §60 DoD 逐条勾选表最后一条。

然后按顺序阅读：§69「当前明确的下一任务」（当前阶段与下一步）→ §30.1 的「M3.P0 实际状态」「M3 T0 实际状态」
「M3 T1a 实际状态」「M3 T1b-1 / T1b-2a / T1b-2a′ / T1b-2b-1 实际状态」「M3 T1b 整体实际状态」「M3 T1c-1 实际状态」「M3 T1c-2 实际状态」「M3 T1c-3 实际状态」「M3 T2 实际状态」「M3 T3a 实际状态」「M3 T3b 实际状态」「M3 T3c 实际状态 / T3 macOS Scope Seal Candidate」「M3 T4 实际状态 / T4 Seal Candidate」→ `docs/M3_EDITOR_CORE_PLAN.md`（M3 Editor Core 冻结方案，阶段拆分见 §22、实施纪律见 §29）。
M1–M2.5 的历史状态仍在 §30.1 对应小节；不要从 M2 重新开始。
