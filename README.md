# Muse Next

TypeScript-first、clean-room 重建的 Muse Pro 2.70 乐谱编辑器。

## 1. 项目简介

**Muse Pro 2.70** 是一款早年的 Windows 原生（VC6/MFC）乐谱编辑软件，已停止维护，
只能在旧版 Windows 或兼容层下运行。Muse Next 的目标是用现代 TypeScript /
Electron / React 技术栈重建其核心能力，优先顺序是：

1. 恢复对其私有乐谱文件格式 `.jcx` 的**读写**能力（不丢失语义、不臆造未验证行为）；
2. 在此之上恢复**谱面渲染**（和弦图、简谱、吉他 TAB、五线谱）；
3. 再恢复**编辑**与**播放**能力。

旧程序本身被当作行为/规格参考，不做逐函数翻译（clean-room：不移植其可执行代码、
字体、内置乐谱等受版权保护的资源）。

**当前阶段**：`.jcx` 格式的解码、词法、无损 AST、Domain 归一化、序列化
（preserve / canonical 两种模式）与 round-trip 兼容性护栏均已完成并通过三平台 CI
（M0–M1.8）；谱面渲染 **M2 已封板**（2026-09-22），和弦图（Chord）、简谱（Jianpu）、
吉他 TAB、五线谱（Staff，经 VexFlow adapter）四种记谱均可渲染。**M2.5 Score System
Layout 的实现已全部完成**，**T9c Stage A ✅ COMPLETE**（2026-10-06：Stage A docs `9a1fd5d`，CI run 37452773013 三平台
success），**M2.5 ✅ SEALED**（2026-10-06，Stage B seal `30395fe`，CI run 37457437828 三平台 success）。
**M3.P0 Editor Core Planning ✅ SEALED**（2026-10-07，架构冻结方案 [`docs/M3_EDITOR_CORE_PLAN.md`](docs/M3_EDITOR_CORE_PLAN.md) v5，CI run 37513609019）；
**M3 T0 ✅ SEALED**（2026-10-09，Editor Core 纯核心契约，`bee1224`，CI run 37944766436）；
**M3 T1a ✅ SEALED**（2026-10-10，main 侧文件编解码边界，`cbba29c`，CI run 38035446020）；
**M3 T1b ✅ SEALED**（2026-10-11，Open 能力激活协议、Electron IPC 接线与三平台真实窗口 IPC smoke；docs-only seal `bb9231d`，CI run 38151844787）；
**M3 T1c（产品 UI 接入）**：T1c-1 窗口安全加固（`b79172e`，CI run 38215803880）与 T1c-2 会话迁移和新 Open 切换（`d8cb04e`，CI run 38220816649）
已验收，旧 Open 通道已删除；T1c-3 按 2026-10-12 用户批准的修订后阶段 Seal Gate 完成——macOS 真实 GUI 人工辅助验收（Claude 经 Computer Use 操作真实窗口、只读 CDP 读取状态，用户接受为验收证据），
Windows / Ubuntu 以三平台 CI 为阶段依据（**这两个平台的真实 GUI 人工验收尚未执行**，是对应平台产品发布前的强制硬门，须在真实打包应用上执行，
CI 不得永久替代）；**T1c 与 M3 T1 整体 ✅ SEALED**（2026-10-12 docs-only seal `05359f0`，CI run 38233013156 三平台 success）。
**M3 T2 History Core ✅ SEALED**（2026-10-14；代码 `1b2a1cf`，CI run 38559027099；docs-only seal `5363d38`，CI run 38562968395 三平台 success）：纯撤销 / 重做核心。
**M3 T3a 编辑状态、历史接线与解析调度：实现与 CI Gate PASS，已合并 main**（2026-10-21；`ffd37c9` / CI run 39581666437，PR #1 合并为 `087dc36` / CI run 39585682584，
三平台 success）：store 接线、解析调度、Open 安全防线与 beforeunload 已完成。
**M3 T3b 菜单命令桥、快捷键与编辑状态栏：实现与三平台 CI 通过，已合并 main**（2026-10-23；`6bf8faf` / CI run 39924238908，PR #2 合并为 `dfd3fcf` /
CI run 39928586564，三平台 success）：产品菜单、撤销 / 重做唯一派发、reload 键拦截、命令桥与编辑状态栏已接通（T3b 合并时源码面板仍只读）。
**M3 T3c 源码编辑、输入法与写回：实现完成，已合并 main**（2026-10-26；`d18dcb6`，PR #3 合并为 `ac21ffd` / main CI run 40308679683，三平台 success）：
**macOS 上源码面板可以直接编辑**（键入、删除、粘贴、剪切、系统输入法组字，撤销 / 重做走统一历史）；**Windows / Linux 源码面板保持只读**。
**T3（macOS 源码编辑范围）✅ SEALED**（2026-10-29 docs-only seal `e414ba3`，main CI run 40838859596 attempt 2 三平台 success，仅 macOS 范围）；T3 跨平台完整范围未封板。
**M3 T4 保存、另存为与替换守卫：Seal candidate（2026-12-24 Gate C docs-only seal，该提交合并后的 main CI 三平台 success 后为 ✅ SEALED）**：File 菜单与界面可以「保存」（Cmd/Ctrl+S）和「另存为」（Shift+Cmd/Ctrl+S），保留原编码；有未保存修改时打开其它文件会先询问。
macOS：真实界面验收仅限 macOS 27.2.1 / Electron 44.3.0 / 开发构建（对话框与守卫由 Claude 经 Computer Use 操作；输入法由用户物理操作，仅微信输入法 2.0.0），打包应用未验收。**Windows / Linux：磁盘写入经 CI 自动化验证，真实 GUI 未验收**；源码面板仍只读，普通保存为无操作，另存为已启用但真实对话框未验收。
主要限制：关窗时不询问是否保存，只阻止关闭；超过 1 MiB 的文档不能保存；macOS 上 exFAT / FAT 格式的 U 盘不能另存为新文件；原文件被外部删除后只能另存到别处；输入法组字中按 Cmd+S 无反应。
构建 / 打包问题 F1 / F2（见 §5 T1c 段）仍是 M3 整体 package smoke 与 M3 Seal 前的硬门。T5–T9 尚未开始（T5 未授权），整个 M3 未封板，产品正式发布未批准（T3–T5 只允许开发构建）。详见 §5「路线图」。

## 2. 核心发现与设计原则

逆向分析确认：**`.jcx` 不是二进制格式，而是一种以 [ABC notation](https://abcnotation.com/)
为基础、叠加 Muse 私有扩展（声部 `style`、`%%gchord` 和弦图、吉他 TAB 记谱、简谱标注
等）的纯文本乐谱格式**。这个发现决定了整个架构方向：不用现成的 ABC 解析库
（`.jcx` 的私有扩展超出 ABC 标准），也不把制谱引擎（如 VexFlow）当作内部数据模型。

以下原则在项目中被反复验证有效，视为**不可回退的架构约束**：

- **单向管线**：`Raw Source（字节/文本）→ Lossless AST → Normalized Domain → 应用层
  （渲染/编辑/播放）`。任何一层都不得跳过下一层直接依赖再下一层（例如渲染器不得直接
  解析 JCX 文本或操作 AST）。
- **Scanner 不演变为 Parser**：早期用于语料发现的逐行扫描器职责固定在「分类 + 统计」，
  真正的语法结构化交给词法器/AST/Parser，避免扫描脚本无限膨胀成一个隐性的、未经测试
  设计的解析器。
- **不自动吞掉 Unknown**：遇到无法识别的行/token/指令，必须显式归类为「未知」并保留
  原文，而不是静默丢弃或猜测语义；这是无损往返的前提。
- **UNVERIFIED 语义不进 Domain**：`docs/JCX_SPEC.md` 中标记为 `UNVERIFIED`（尚无语料
  /文档证据支持）的行为，不会被编码进 Domain 模型的强类型字段，避免把未经验证的猜测
  固化成看似权威的类型契约。
- **证据优先级**：本项目所有格式结论按下列顺序取信，后者只在前者缺失时补充——
  ① 真实语料（本地 `.jcx` 样本，见 §7）> ② 原版 Muse Pro help/faq 文档 > ③ ABC
  notation 2.1 标准 > ④ 逆向推断（INFERRED）> ⑤ 早期脚手架代码留下的行为（仅作历史
  参考，不作为证据）。

## 3. 架构与目录

管线概览：

```text
bytes (UTF-8 / GB18030)
   ↓ decodeJcx
Muse 源文本
   ↓ lexJcx
token 流（pitch-mode / tab-mode 双模式）
   ↓ buildAst
无损 AST（printAst 可逐字节还原解码后的源文本）
   ↓ parseJcxDocument
Domain Score（Voice / MusicEvent / Relation，归一化 + 诊断）
   ↓ serializeJcx(mode: 'preserve' | 'canonical')
序列化文本 + 字节（preserve 逐字节还原原文；canonical 输出标准形态）
```

`loadJcx` 把 `lexJcx → buildAst → parseJcxDocument` 串成一次调用；`serializeJcx`
是反方向的入口。往返验证额外用到 `projectScore`（把 `Score` 摊平成可比较的语义投影，
供 round-trip 断言与语料回归使用）。

目录职责与依赖边界（`←` 表示允许依赖的方向；箭头之外的依赖由测试守卫拦截）：

```text
src/
├── domain/                       Score/Voice/MusicEvent/Relation 权威模型
│                                 铁律：不得 import formats/ · renderer/ · main/ ·
│                                 preload/ · notation/ · node: · electron
│                                 （由 tests/unit/domain/architecture.test.ts 守卫）
├── formats/jcx/                  .jcx ⇄ Domain 的双向转换，唯一对外入口见 §4
│   ├── encoding/                 decodeJcx / encodeJcx（UTF-8, GB18030, BOM）
│   ├── lexer/                    token 化 + 诊断，pitch-mode / tab-mode 双模式
│   ├── ast/                      无损 AST（buildAst / printAst）
│   ├── parse/                    AST → Domain 归一化（parseJcxDocument）
│   └── serialize/                Domain → 文本（preserve / canonical）
│       └── projection/           L2 语义投影 + round-trip 比较工具
│                                 preserve 分支只依赖 AST，canonical 分支只依赖
│                                 Domain，两条分支单向不交叉
│                                 （由 tests/unit/jcx/serialize/architecture.test.ts
│                                 与 canonical.boundary*.test.ts 守卫）
├── notation/                       渲染层：从 Domain 出发，不读 JCX 文本 / AST
│   ├── model/ · layout/ · svg/      RenderScore、诊断注册表、公共度量、SVG 节点
│   ├── chord/ · jianpu/ · tab/ · staff/   四种记谱各自的 layout（Staff 只到 adapter 输入）
│   └── system/                      M2.5 成品谱 system：分组 / 小节对齐 / 共享时间轴 /
│                                    公共几何 / 和弦 overlay / 纵向组装 / PageModel
├── main/ · preload/ · renderer/   Electron 主进程 / 类型化能力桥 / React 桌面 UI
└── shared/                        IPC 契约
```

`src/formats/jcx/index.ts` 明确声明：应用层（渲染器/编辑器/未来的序列化调用方）应从
该文件导入，`lexer/`、`ast/`、`parse/` 等子目录的导出仍然存在，但只服务于内部实现与
单元测试，不构成对外契约。

## 4. 公开 API

以下均从 `src/formats/jcx/index.ts` 导出，示例均为自造文本，不含真实语料内容。

**读取（bytes/文本 → Domain）**

> 以下示例假定文件位于仓库根目录；`tsconfig.json` 未配置 `baseUrl`/`paths`，
> 项目也未发布 package exports，请按实际文件位置调整相对路径。

```ts
import { loadJcx } from './src/formats/jcx';

const source = 'M:4/4\nK:C\nCDEF|GABc|\n';
const result = loadJcx(source); // 也接受 Uint8Array（走 decodeJcx 自动探测编码）

result.score;       // Score：header、voices、诊断已归一化的事实
result.diagnostics; // 合并了 lex / ast / parse 三层的诊断
result.lex;         // 词法层结果（token、检测到的编码）
result.ast;         // 无损 AST（result.ast 配合 printAst 可还原源文本）
```

**写回（preserve 模式：逐字节还原原文，适合编辑已有文件）**

```ts
import { loadJcx, serializeJcx } from './src/formats/jcx';

const loaded = loadJcx(source);
const preserved = serializeJcx(loaded, { mode: 'preserve' });
// preserved.text / preserved.bytes 与原始输入逐字节一致（byte-identical）
// 可选项：encoding（显式转码目标）、onUnencodable（'error' | 'replace'）
```

**写回（canonical 模式：输出 Muse Next 标准形态，适合新建文件）**

```ts
import { serializeJcx } from './src/formats/jcx';

const canonical = serializeJcx(loaded.score, {
  mode: 'canonical',
  magicHeader: true, // 默认 true：输出 %MUSE2；恒 UTF-8 / 无 BOM / LF / 末尾换行
});
```

**Round-trip 验证（内部/测试用工具，非应用层稳定契约）**

`projectScore` 定义在 `src/formats/jcx/serialize`（未从顶层 `formats/jcx` 索引重新
导出），用于把两次解析结果摊平成可比较的语义投影：

```ts
import { loadJcx } from './src/formats/jcx';
import { projectScore, projectionEquals } from './src/formats/jcx/serialize';

const before = projectScore(loadJcx(source).score);
const roundTripped = loadJcx(serializeJcx(loadJcx(source).score, { mode: 'canonical' }).text);
const after = projectScore(roundTripped.score);

projectionEquals(before, after); // true 表示语义往返无损
```

## 5. 路线图

已完成（M0–M1.8，逐条勾选证据见 `HANDOFF.md` §30 / §55–§60）：

| 里程碑 | 产出 |
|---|---|
| M0 | Electron + React + TypeScript 脚手架 |
| M1.1 | 本地语料 Scanner v0.2（逐行分类 + 编码探测） |
| M1.2 | 语料发现与首轮分析 |
| M1.3 | `docs/JCX_SPEC.md` v0.1（格式规格 + evidence level） |
| M1.4 | 词法器 / Tokenizer |
| M1.5 | 无损 JCX AST |
| M1.6 | Parser / Domain Model |
| M1.7 | Serializer（preserve / canonical） |
| M1.8 | Round-trip 兼容性护栏（fixture 矩阵 + closure + CI 看板） |

已完成（2026-09-22 封板）：

- **M2 — Notation Rendering**：从 `src/domain/` 的 `Score` 出发画谱面，**不**从
  JCX 文本或 AST 直接画，四种记谱 Chord / Jianpu / TAB / Staff 均已可渲染（Chord
  借鉴既有 SVG 实现，Jianpu 是与主流制谱软件的核心差异能力）。VexFlow 只作为
  Staff 的 adapter，依赖方向固定为 `Domain Model → Adapter → VexFlow` 单向，
  `src/renderer/integrations/vexflow/**` 是全仓唯一允许 import VexFlow 的目录，
  `JCX Parser → VexFlow objects` 未被短路。渲染层有覆盖四种记谱的 C1/C2/C3 契约
  测试矩阵（详见 `HANDOFF.md` §30.1「M2 进行中状态」），已于 2026-09-22 经三平台 CI 全绿封板。
  （封板时的测试规模是 74 个测试文件 / 5642 个用例，属当时快照；当前数字见 `docs/VALIDATION.md`。）

✅ 2026-10-06 封板（Stage A docs `9a1fd5d` / CI run 37452773013；Stage B seal `30395fe` / CI run 37457437828，均三平台 success）：

- **M2.5 — Score System Layout**：把各声部从「各画各的」组装成成品谱 system——
  - **System 模型**：`bracket=N` 视觉分组 → 同一 group 的声部进入同一 system；
  - **共享小节几何**：跨声部小节对齐（结构冲突 / 错位锁存时降级并给出诊断）、共享时间轴、两端对齐；
  - **刻印感知的宽度需求**：TAB / 简谱按拍连组，字形需求反向约束最小宽度（Meter 不直接决定间距）；
  - **和弦 overlay**：和弦图 / 和弦名按名称精确查表，画在和弦变化的位置上方，碰撞时降级为只画名；
  - **纵向组装**：层高按内容决定（简谱歌词行数、TAB 时值深度、五线谱纵向墨迹自适应加高）；
  - **PageModel**：按 system 边界分页的纯数据模型（单个 system 不跨页）；打印界面属于 M5，尚未实现；
  - **system 化 renderer**：屏幕按 system 渲染，所有 system 的音乐起点左对齐；行首和弦图与行首长歌词
    向左伸出时整体留出左侧空白，任何缩放下都能横向滚动看全（T9c.P）；简谱歌词居中于数字。
  - 五线谱只承诺小节框对齐（Staff tier 1），小节内音符的跨声部对齐属于 M2.5 之后的增强。

下一阶段：

- **M3 — Editor Core**：**M3.P0 架构规划 ✅ SEALED**（2026-10-07，[`docs/M3_EDITOR_CORE_PLAN.md`](docs/M3_EDITOR_CORE_PLAN.md) v5）。
  源码权威编辑 + 版本化语义快照、统一撤销重做、精确保留字节的保存、选区与源码 ↔ 谱面联动、第一条可视化编辑竖切；
  按 T0–T9 分阶段实施。**T0 ✅ SEALED**（2026-10-09）：已建立 Editor Core 的纯核心契约（文本补丁、源码投影、会话状态、
  持久选区合同与只接受字符串的解析入口）。T1（打开与解码）拆为 T1a / T1b / T1c：
  **T1a ✅ SEALED**（2026-10-10）：main 侧 codec 入口、Open 纯管线（有界读取、解码失败分类、字节往返判定、
  读取一致性检测、文件身份与指纹）、能力表纯数据模型，以及在 Electron 运行时执行的 codec probe。
  **T1b ✅ SEALED**（2026-10-11，`bb9231d`）：main 侧 Open 能力激活协议（pending / active、请求代次、TTL、busy / superseded）、
  sender / 主 frame / 页面身份校验、新的 open / activate / reject IPC 与 preload 白名单、每个窗口实例的原生对话框所有权，
  以及在 macOS / Windows / Ubuntu 真实 Electron 窗口上运行的 IPC smoke（Ubuntu 为 CI 的 Xvfb 环境，不代表真实 Linux 桌面）。
  已知残余风险（Windows / Linux 关窗后原生对话框不结束、macOS `destroy()` 留下孤儿对话框、Linux 上 `forcefullyCrashRenderer()` 后
  renderer 半退出）带入 T5，详见 `HANDOFF.md` §30.1「M3 T1b 整体实际状态」。
  **T1c ✅ SEALED**（产品 UI 接入，2026-10-12，docs-only seal `05359f0`，CI run 38233013156；M3 T1 随之整体封板）分三段：**T1c-1** 窗口安全加固（拒绝弹窗、拦截非可信导航 / 子 frame / webview，生产 CSP）；
  **T1c-2** renderer 会话迁移到 `DocumentSession`，产品 Open 切换到新 IPC（main 明确确认激活后才切换文档，确认不了时保留当前文档并标记
  「授权未确认」），删除旧 `muse:open-score`，renderer 生产产物检查进入 CI；**T1c-3** 人工验收按修订后的阶段 Seal Gate 完成：macOS 真实
  GUI 人工辅助验收（Claude 经 Computer Use 操作真实窗口、只读 CDP 读取状态，用户接受为验收证据）（M1–M6、M8 通过，M7 被系统模态阻止记为 N/A，M9 不适用），Windows / Ubuntu 只以三平台 CI
  为阶段依据，真实 GUI 人工验收未执行，是对应平台产品发布前的强制硬门（须在真实打包应用上执行，CI 不得永久替代）。已接受的残余风险：页面导航被拦截时打开授权会被提前吊销。**构建 / 打包尚未解决**：生产 renderer 输出目录与
  main 加载路径错位（F1），`npm run package` 退出码 0 却没有产出应用（F2），asar / Fuses / 打包应用均未验证，须在 M3 整体 package smoke 与
  Seal 前解决。详见 `HANDOFF.md` §30.1「M3 T1c-1 / T1c-2 / T1c-3 实际状态」。
  **T2 History Core ✅ SEALED**（2026-10-14，代码 `1b2a1cf`，CI run 38559027099；docs-only seal `5363d38`，CI run 38562968395 三平台 success）：`src/editor/history/` 下的纯函数撤销 / 重做核心——History 与 `DocumentSession` 并列并绑定文档、版本与源码，所有 source 变化
  仍经 T0 `applySourceTransaction`；持久化单链表栈（压栈 / 出栈 O(1)，旧状态结构共享）；连续插入、向后删除、向前删除三类合并（约 1 s 窗口，
  换行结束合并，可视化命令不合并）；选中随事务存储与恢复；无变化事务不入栈；失败不返回新状态。新增 history 测试 107 个与架构守卫 15 个，
  变异测试 43/43 杀死。**T2 尚未接入 renderer、菜单与快捷键（T3 范围），当时产品界面中的撤销 / 重做不可用。**（已由 T3 接入。）已接受的残余风险：V8 子串可能
  保留整份旧 source（C2）；不设历史深度上限（Q5）；T3 preflight 须先确认 `document` 类选区与 Q7 的关系。详见 `HANDOFF.md` §30.1「M3 T2 实际状态」。
  **T3（源码输入 + 解析调度）** 按 Preflight r3 与实施 Gate 附录 v2 拆为 T3a / T3b / T3c。**T3a 实现与 CI Gate PASS，已合并 main**（2026-10-21，
  `ffd37c9` / CI run 39581666437，PR #1 合并为 `087dc36` / main CI run 39585682584，三平台 success；外部独立代码复核 PASS）：renderer store 把会话、
  History 与选中成对存放并只经原子写入替换（编辑写入对计算基线做 CAS）；500 ms 解析调度、显式 Reparse 强制解析、组字期间不解析；undo / redo /
  Reparse 只经一个编辑命令入口；Open 在 dirty 或组字时拒绝（T4 起 dirty 时改为先询问）、控制器异常 fail closed；beforeunload 在 dirty 或组字时阻止关闭 / 刷新；开发期模块更新改为
  整页刷新。（T3a 合并时源码面板在所有平台仍为只读，界面撤销 / 重做入口属 T3b。）遗留技术债见 `HANDOFF.md` §30.1「M3 T3a 实际状态」。
  **T3b 实现与三平台 CI 通过，已合并 main**（2026-10-23，`6bf8faf` / CI run 39924238908，PR #2 合并为 `dfd3fcf` / main CI run 39928586564，三平台 success；
  GPT 复核 Conditional PASS）：替换 Electron 默认菜单（无 Reload、Undo / Redo 无原生 role）；撤销 / 重做只有一条派发路径（main 拦截快捷键，菜单点击照常，
  加速键只在未被拦截时兜底，DevTools 有焦点时加速键不派发）；Cmd/Ctrl+R = Reparse，F5 等刷新键不刷新页面；白名单校验的命令桥；编辑状态栏。macOS 实机
  按键由 Claude 经 Computer Use 验证，CI 用例为菜单项回调与合成按键（都不是原生交互）。（T3b 合并时源码面板仍为只读。）遗留风险见 `HANDOFF.md` §30.1「M3 T3b 实际状态」。
  **T3c 实现完成，已合并 main**（2026-10-26，`d18dcb6` / PR CI 40307209387，PR #3 合并为 `ac21ffd` / main CI run 40308679683，三平台 success）：非受控 textarea +
  beforeinput（补丁以当次读取的基线做 CAS 写入）、字素簇删除、粘贴按主换行规范、系统输入法状态机（组字中不解析、不入历史，提交恰好一个事务，失焦时原文提交为
  一个可撤销事务，尾随输入只诊断不吸收）、store → DOM 写回与选区 CAS、平台门控（UA-CH 判定，冻结开关表只开放 macOS）、组字中 Open 被拒 / Reparse 被忽略、
  关窗与重载在已修改或组字时被阻止。Gate B1 实机验收 **PASS WITH DOCUMENTED EXCEPTIONS**（仅限 macOS 15.3.2、Electron 44.3.0 与 ABC / 微信输入法 / Apple
  简体拼音；M-8、U-5 主进程 reload 的物理路径 INCONCLUSIVE 而程序化入口测试 PASS，听写与 Voice Control 为 N/A），B2 三平台 CI 与独立审查、B3 合并核验通过。
  **T3 平台支持边界**：macOS 开放源码编辑；Windows / Linux（及无法识别的平台）源码面板只读——可以打开、查看、选择复制、Reparse，不能键入 / 删除 / 粘贴 / 组字；
  CI 中这两个平台的编辑用例经 UA 覆盖只证明代码路径可执行，**不是真实 GUI / 输入法验收**（G4-Windows / G4-Linux 未完成）。
  **T3（macOS 源码编辑范围）✅ SEALED**（2026-10-29 docs-only seal `e414ba3`，main CI run 40838859596 attempt 2 三平台 success，仅 macOS 范围）；T3 跨平台完整范围未封板。
  详见 `HANDOFF.md` §30.1「M3 T3c 实际状态 / T3 macOS Scope Seal Candidate」。
  **T4 保存、另存为与替换守卫：Seal candidate（2026-12-24 Gate C docs-only seal，该提交合并后的 main CI 三平台 success 后为 ✅ SEALED）**（PR #5 合并为 `3ae2f31` / main CI run 51308936140，PR #8 合并为 `5b8a18d` / main CI run 51525955775，
  均三平台 success）：写临时文件后原子替换，新文件独占创建，不覆盖别人抢先创建的文件；写入前按原编码自解码核验；文件被外部修改、只读或被其它程序占用时拒绝写入，原文件不变；原编码无法
  无损写回的文档只能另存为 UTF-8；有未保存修改时打开其它文件先询问（保存 / 不保存 / 取消，非模态面板）；保存中阻止关窗；保存结果显示在诊断区。
  **T4 验收边界**：macOS 真实界面验收仅限 macOS 27.2.1 / Electron 44.3.0 / 开发构建（对话框与守卫由 Claude 经 Computer Use 操作；输入法由用户物理操作，仅微信输入法 2.0.0），打包应用未验收；Windows / Linux 磁盘写入经 CI 自动化验证，**真实 GUI 未验收**（开放编辑或对应平台发布前必须完成）。限制与遗留见 `CHANGELOG.md` 与 `HANDOFF.md` §30.1「M3 T4 实际状态 / T4 Seal Candidate」。
  T5–T9 尚未开始（T5 未授权），整个 M3 未封板，产品正式发布未批准。
- **M4 及以后 — Playback / Import-Export / Layout**：播放、MIDI 导入导出、页面布局
  与打包分发。以 `HANDOFF.md` §61 的规划为准，本文档不重复展开、不提前承诺细节。

## 6. 开发与验证

**环境要求**：Node.js ≥ 22.12（见 `package.json` `engines`；CI 固定使用 Node 24）。

**安装**：

```bash
npm ci
```

仓库根目录的 `.npmrc` 固定 `registry=https://registry.npmjs.org/`（公共 npm 源），
提交前请确认锁文件不引入内部/私有源地址。

**命令**：

| 命令 | 作用 | 是否需要本地语料 |
|---|---|---|
| `npm run typecheck` | `tsc --noEmit` 严格类型检查 | 否 |
| `npm test` | `vitest run` 全量单元测试 | 否 |
| `npm run check:renderer-bundle` | 真实生产构建 renderer 后按模块清单与产物文本检查：不得含 iconv-lite、Node builtin、格式层总入口 / serializer / codec、main / preload 代码；生产 HTML 必须带 CSP 且无开发放宽 | 否 |
| `npm run jcx:corpus-test` | 对本地 legacy `.jcx` 语料跑 Lexer / AST / Parse / Round-trip 四级回归，另含 GB18030 encoding composition 检查 | 是（仅作为本地 validation evidence；当前 GitHub Actions workflow 不执行该命令；本地语料缺失时脚本打印跳过提示并以 exit 0 结束） |
| `npm run jcx:fixture-report` | 对 `tests/fixtures/jcx/**` 跑同一套 fixture 矩阵检查，输出显式分母的六项指标 | 否（不含真实语料内容） |
| `npm run test:electron-codec` | 用 vite 打包 codec probe，交给开发依赖中的 Electron 以 `ELECTRON_RUN_AS_NODE=1` 执行，验证 main 运行时的 UTF-8 / GB18030 编解码与 Open / 保存管线（59 个固定用例；普通 Node 的 codec 结果不能代替它） | 否 |
| `npm run typecheck:electron-ipc` | 用 `tsconfig.electron-ipc.json` 类型检查真实窗口 IPC smoke 的 runner 与判定器（根 `tsconfig.json` 不含 `scripts/m3`） | 否 |
| `npm run test:electron-ipc` | 在真实 Electron 窗口（默认 sandbox + 生产 preload，完整 Electron 而非 RunAsNode）中跑 Open / 保存 IPC smoke；每个平台有固定 Case 清单（截至 M3 T4：macOS 100 / Windows 102 / Linux 101；生产 UI 用例 `ui.*` 在 macOS / Linux 各 30 个、Windows 31 个，含 T3c 的编辑用例与 T4 的保存 / 守卫用例，其中 `ui.edit-path-*` 在 Windows / Linux 经 UA 覆盖只跑代码路径），observed 用例只记录事实、不计入 passed。Linux 需要 X 显示（CI 用 `xvfb-run -a`） | 否 |
| `npm run jcx:scan` | 本地语料发现扫描器，生成 `docs/generated/` 下的统计报告 | 是 |
| `npm run dev` | 启动 Electron + Vite 开发环境 | 否 |
| `npm run make` | 打包本地可分发产物（当前打包流程未验证：`npm run package` 未产出应用、renderer 输出路径与 main 加载路径错位，见 `HANDOFF.md` §30.1「M3 T1c-3 实际状态」） | 否 |

**CI**：推送到 `main` 或有 PR 时触发（没开 PR 的分支推送后不会自动运行）。`.github/workflows/ci.yml` 在 `macOS-latest` / `windows-latest` /
`ubuntu-latest` 三平台矩阵上依次跑 `npm ci` → `npm run typecheck` → `npm test` →
`npm run check:renderer-bundle`（renderer 生产产物检查）→
`npm run test:electron-codec`（Electron runtime codec probe：用例 id 清单、计数、关键向量不得 skip、确实在 Electron 中运行，
任一不满足即失败）→ `npm run typecheck:electron-ipc` →（仅 Ubuntu）为本次安装的 Electron 可执行文件加载专用 AppArmor profile 并做进程
标签自检 → `npm run test:electron-ipc`（Ubuntu 经 `xvfb-run -a`）→ `npm run jcx:fixture-report`；最后一步在 GitHub Actions 环境下会把 fixture 矩阵的
Markdown 表格追加到该次 run 的 Step Summary，便于直接在 CI 页面查看六项指标而不必
下载日志。当前 workflow 不执行 `npm run jcx:corpus-test` 与 `npm run jcx:scan`：真实语料被 `.gitignore` 排除，
`jcx:corpus-test` 只作为本地 validation evidence。

矩阵设置 `fail-fast: false`，一个平台失败时其它平台仍跑完。Ubuntu 24.04 runner 限制非特权 user namespace，Electron 默认
sandbox 无法初始化，因此 CI 只为这一个 Electron 可执行文件加载 unconfined + `userns` 的专用 AppArmor profile；不修改 sysctl、
不设置 `chrome-sandbox` 的 SUID、不关闭 AppArmor，也不使用关闭 sandbox 的参数。Linux 上的 sandbox 证据只覆盖 seccomp 层，
且来自 CI 的 Xvfb 环境，不等同于真实 Linux 桌面的运行证据。

## 7. 质量护栏

**Fixture 矩阵**（`tests/fixtures/jcx/**`，不含真实语料，`npm run jcx:fixture-report`
可复现）对每个 fixture 检查六项，判定逻辑单一来源于
`tests/unit/jcx/serialize/fixtureMatrix.ts`：

- **L1 parse**：原始输入 `loadJcx` 不产生 error 级诊断。
- **L2 semantic**：`project(parse(x))` 与 `project(parse(canonical(x)))` 语义投影
  相等。
- **L3 preserve byte-identical**：`preserve` 输出与原始字节逐字节相等。
- **idempotent（观测项）**：`canonical(parse(canonical(x))) === canonical(x)`。
- **closure（零豁免）**：把 canonical 输出当作二级 fixture，再验证不动点 / L2 / L3
  / reparse 四项在其上同样成立。
- **reparse-clean**：原始输入无 error 级诊断的 fixture，其 canonical 输出重新解析
  后同样不得出现 error 级诊断。

**语料失败条件**（`npm run jcx:corpus-test`，分母见括号）：byte-identical / semantic
/ reparse-clean / closure 四项必须 100%（分母 = 语料文件总数，当前 11）；encoding
composition（GB18030 → UTF-8 → GB18030）必须 100%（分母 = 语料中 GB18030 编码文件数，
当前 10）；line-identical 与 idempotent 只观测、不作为失败条件。

**Pinned known limitation 机制**：极少数 fixture 因触及已知限制而无法满足 L2 语义
相等，会被 `L2_KNOWN_LIMITATION`（`fixtureMatrix.ts` 唯一定义处）显式登记豁免并单独
计入分子分母，而不是从矩阵中静默剔除——报告会同时打印「豁免了几条」与「意外失败了
几条」，两者含义不同，不得混淆。

**格式层已知限制**（canonical 序列化，编号与 `HANDOFF.md` §30.1「四条已知限制」、`CHANGELOG.md` 保持一致；历史编号 1–4，
其中第 2 条已关闭，**当前仍有效 3 类**：第 1、3、4 条）：

1. 未闭合括号上下文（chord/grace/TAB 的 `[`/`{`）后紧跟小节线时，事件分类在往返后
   发生漂移（文本仍一致）。
2. ~~`TabGroupEvent.stroke` 的 `V`/`U` 前缀在 Domain 中没有对应事实字段，无法写回~~ **已关闭**：已在 M2.5
   formats preflight（2026-09-22）回填，不再是限制。
3. 组级时值后缀（如 `[CEG]2`）的写回形态与源文本不同（往返一致，排版不同）。
4. `w:` 歌词行绑定到零事件声部时，canonical 会丢弃整条歌词行（Domain 语义级、不可
   逆，非排版丢失）。

注意两种计数口径不同，不得混用：上表是**格式层限制类别**（当前有效 3 类）；fixture 矩阵的
`L2_KNOWN_LIMITATION` 只钉死**入库的 fixture 实例**（当前 1 个登记实例，即第 1 条的 `unclosed-chord.jcx`）——
第 3 条往返语义一致、不需要 L2 豁免，第 4 条会破坏 L2 相等，因此只由单元测试直接覆盖、不作为矩阵 fixture。

谱面渲染层的已知限制与后续增强（例如五线谱 tier 2、bracket 连接符号、超长歌词碰撞）见
`HANDOFF.md` §30.1「M2.5 T9c Stage A 实际状态」中的「M2.5 债务分类」（A / B / C 三类）。

## 8. 文档导航

| 文档 | 用途 |
|---|---|
| [`HANDOFF.md`](HANDOFF.md) | 面向接手 Agent 的完整交接文档：逆向结论、逐里程碑实际状态、DoD 证据、下一步任务 |
| [`CHANGELOG.md`](CHANGELOG.md) | 按里程碑归纳的产品/架构/兼容性变化 |
| [`docs/JCX_SPEC.md`](docs/JCX_SPEC.md) | `.jcx` 格式规格，逐条结论标注 evidence level |
| [`docs/M2.5_SYSTEM_LAYOUT_PLAN.md`](docs/M2.5_SYSTEM_LAYOUT_PLAN.md) | M2.5 Score System Layout 冻结方案与 post-freeze amendment 记录 |
| [`docs/M3_EDITOR_CORE_PLAN.md`](docs/M3_EDITOR_CORE_PLAN.md) | M3 Editor Core 架构冻结方案（M3.P0 v5）与 T0–T9 阶段拆分 |
| [`docs/UI_DESIGN_BRIEF.md`](docs/UI_DESIGN_BRIEF.md) | M3 前置的 UI 设计需求说明（含当前谱面实现状态） |
| [`docs/TECHNICAL_PLAN.md`](docs/TECHNICAL_PLAN.md) | 早期技术方案与架构原则（现状对照见文中说明） |
| [`docs/VALIDATION.md`](docs/VALIDATION.md) | 验证记录（按时间倒序；含最新的本地 final validation 数字） |
| [`NOTICE.md`](NOTICE.md) | 版权、语料与字体策略 |

## 9. 版权、语料与字体策略

Muse Next 是基于观察到的文件格式、公开文档与 clean-room 分析的独立重实现（见
`NOTICE.md`）。仓库刻意不包含原程序可执行文件、内置乐谱、专有字体（包括原版
`MAESTRO.TTF`）、图标或其他二进制资源。真实 legacy `.jcx` 语料仅保存在本地、被
`.gitignore` 排除，不进入版本库，也不会被发布；仓库内引用这些语料时只使用
`corpus#NN` 编号或聚合统计数字，不出现文件名、标题、歌词或本地路径。新增兼容性
fixture 时优先使用自造的合成样本。

## 10. 贡献约定

- 每一轮改动后确保 `npm run typecheck && npm test` 全绿再继续下一步（不要用 `npx` 临时下载工具）。
- 单个源文件建议不超过 350 行。
- 不使用 `class`（可读性偏好）；优先具名导出（`export { xxx }`），避免默认导出
  （Electron/Node 侧脚本除外）。
- 修改 `docs/JCX_SPEC.md` 时，每条新增/修改的结论必须标注 evidence level；标记为
  `UNVERIFIED` 的结论不得被编码进 `src/domain/` 的强类型字段。
