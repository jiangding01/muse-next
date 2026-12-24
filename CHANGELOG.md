# Changelog

本文件记录 Muse Next 值得关注的产品 / 架构 / 兼容性变化（notable changes），按里程碑
归纳，不逐 commit 罗列。详细逆向证据、Definition of Done、fixture 路径与面向接手
Agent 的实施记录以 [`HANDOFF.md`](HANDOFF.md) 为准；`.jcx` 格式的语法结论与
evidence level 以 [`docs/JCX_SPEC.md`](docs/JCX_SPEC.md) 为准。

项目尚未打过版本 tag，因此变更暂时都记在 `Unreleased` 下；未来打 tag 发布时，会把
`Unreleased` 整理拆分为带日期的版本小节。

语料相关条目一律使用 `corpus#NN` 编号或纯数字统计，不出现真实语料文件名、标题或本地
路径，遵循 [`NOTICE.md`](NOTICE.md) 的边界。

## Unreleased

### Current milestone

M1.8「Round-trip Guardrails」已封板。**M2 — Notation Rendering 已于 2026-09-22 封板**（Chord / Jianpu / TAB /
Staff 四种记谱可渲染，seal 前 push 的 CI run 35700198783 三平台全绿）。

**M2.5 Score System Layout ✅ SEALED（2026-10-06）**：T9c Stage A ✅ COMPLETE（Stage A docs / CI evidence：`9a1fd5d` / run 37452773013 success）；
Stage B final seal `30395fe`，CI run 37457437828 三平台 success。M2.5 在 M3 之前插入（方案冻结 v1.0），依次完成了 T0–T6、T8、T9a、T9b、T9b.S、
T9c.P（各条目见下方 Changed / Fixed）：声部按 `bracket=N` 分组成 system、跨声部小节对齐与共享时间轴、TAB / 简谱按拍
连组、两端对齐、和弦图按名称精确查表并就地画在谱上、按内容决定层高（含五线谱纵向墨迹）、屏幕按 system 渲染、简谱
歌词居中于数字且行首长歌词可横向滚动看全；另有按 system 分页的 PageModel（纯分页数据模型，打印界面属于 M5，尚未
实现）。五线谱只承诺小节框对齐。现状、债务分类与恢复位置见 `HANDOFF.md` §30.1「M2.5 T9c Stage A 实际状态」，
本轮验证数字见 `docs/VALIDATION.md`。

**M3.P0 Editor Core Planning ✅ SEALED（2026-10-07）**：M3 Editor Core 的架构冻结方案定稿为
[`docs/M3_EDITOR_CORE_PLAN.md`](docs/M3_EDITOR_CORE_PLAN.md) v5（源码权威编辑 + 版本化语义快照、File Codec Boundary 在 main、
保存前自解码校验、能力授权的 IPC、统一撤销重做、确定性选区保持、T0–T9 阶段拆分），经四轮对抗审查与定点复核，
CRITICAL / HIGH / P0 阻断类 MEDIUM 均为 0。本阶段只产出文档，未改代码与测试（`c046260`，CI run 37513609019 三平台 success）。

**M3 T0 Pure Core Contracts ✅ SEALED（2026-10-09）**：`bee1224`，CI run 37944766436 三平台 success。只新增文件、既有文件零改动：
文本补丁与选区范围变换、源码投影（受保护开头 U+FEFF、换行与孤立 CR 原样保留）、会话状态合同与源码不变量、持久选区合同、
最小 shared 文档契约、只接受字符串的 renderer-safe 解析入口 `src/formats/jcxParse.ts`，以及锁定 414 个既有文件
（raw 105 / norm 309）的冻结哈希清单与 M3 架构守卫；变异 36/36 killed。

**M3 T1a File Codec Boundary ✅ 三平台验证通过（2026-10-10）**：code `cbba29c`，CI run 38035446020 attempt 1，macOS / Ubuntu /
Windows 全部 success（Electron runtime codec probe 三平台通过，关键编码向量无 skip）。M3 T1 按用户裁决拆为 T1a / T1b / T1c：
T1a 只建立 main 侧编解码边界的纯 helper 与运行时验证，**尚未接入应用的 Open IPC / preload / renderer**（属 T1b / T1c）；
本次为 T1a 的 docs-only 封板记录。**T1b、T1c 尚未开始，下一步是 T1b 只读 preflight（先冻结能力激活协议）。**（以上为 T1a 封板时的状态。）

**M3 T1b Open Capability Activation & Real-window IPC ✅ SEALED（2026-10-11，docs-only seal `bb9231d`，CI run 38151844787 三平台 success）**：子阶段 T1b-1 `104b8e0`（CI run 38040120314）、
T1b-2a `b198bb1`（38044009269）、T1b-2a′ `1bb9755`（38047444068）、T1b-2b-1 code `158114d`（38148415852），docs `1eb2289` 合并 main
（38149886220），均为 macOS / Windows / Ubuntu 三平台 success。内容：main 侧 Open 能力激活协议（pending / active、请求代次、TTL、
busy / superseded、一致性不变量）；sender / 主 frame / payload / 可信页面身份校验；新的 open / activate / reject IPC 与 preload 白名单
（页面不能提交路径，main / preload 不自动确认）；按窗口实例的原生对话框所有权与迟到结果隔离；三平台真实 Electron 窗口 IPC smoke
（macOS 45 cases = 44 passed + 1 observed、Windows 47 = 42 + 5、Ubuntu 46 = 40 + 6，observed 不计入 passed），覆盖 HIGH-1 导航竞态、
Windows 路径与 UNC、Ubuntu 默认 sandbox（CI 专用 AppArmor profile；Linux 只证明 seccomp 层）。**产品 UI 尚未接入新 IPC**，旧 Open 保留，
这属于 T1c；三平台人工 Open 冒烟是 M3 T1 整体封板的必过硬门。已接受、带入 T5 的残余风险：Windows / Linux 关窗后原生对话框 5 s 内
不结束、macOS `destroy()` 留孤儿、Linux 上 `forcefullyCrashRenderer()` 后 renderer 半退出（Linux 的「进程退出 ⇒ 吊销」由 SIGKILL 硬门
验证，半退出由风险观测用例持续记录，未修复）。（以上为 T1b 封板时的状态；T1c 的结果与验收范围修订见下一段。）

**M3 T1c Product Open UI ✅ SEALED，M3 T1 整体 ✅ SEALED（2026-10-12，docs-only seal `05359f0`，CI run 38233013156 三平台 success；2026-10-14 补记）**：
T1c-1 窗口安全加固 `b79172e`（CI run 38215803880）；T1c-2 会话迁移与新 Open 切换 `d8cb04e`（CI run 38220816649），docs `1cb10dc`（38221319092）；
均为 macOS / Windows / Ubuntu 三平台 success（真实窗口 smoke：macOS 58 passed、Windows 57 passed + 4 个已裁决 observed、Ubuntu 54 passed + 5 个已裁决 observed）。
产品 Open 现在只走 main 签发授权的新协议：界面在 main 明确确认激活后才切换文档，确认不了时保留当前文档并标记「授权未确认」；旧 Open 通道已删除，
renderer 生产产物不再包含 iconv-lite。T1c-3 人工验收按 **2026-10-12 用户批准的修订后阶段 Seal Gate** 完成：macOS 真实 GUI 人工辅助验收
（Claude 经 Computer Use 操作真实窗口、只读 CDP 读取状态，用户接受为验收证据）（M1–M6、M8 通过，M7 被系统模态阻止记为 N/A，M9 不适用）；Windows / Ubuntu 只以上述三平台 CI
为阶段依据，**真实 GUI 人工验收尚未执行**，是对应平台产品发布前的强制硬门（须在真实打包应用上执行，CI 不得永久替代）。已接受风险：页面发起的导航被拦截时打开授权会被提前吊销（页面无信号）；T4 普通 Save 必须由 main 重新验证授权；
旧 dirty 会话在激活不确定时的恢复由 T4 负责。构建 / 打包问题见 Known limitations。（以上为 T1c 封板时的状态。）

**M3 T2 History Core ✅ SEALED（2026-10-14；代码 `1b2a1cf`，CI run 38559027099；docs-only seal `5363d38`，CI run 38562968395 三平台 success；
2026-10-21 补记）**：按 Preflight r3（用户裁决 Q1–Q7、C1–C2 与 R3-H1 / R3-H2）实现 `src/editor/history/` 纯函数撤销 / 重做核心。History 与
`DocumentSession` 并列，由文档 id、版本与源码绑定，绕过 History 的写入一律拒绝；所有 source 变化仍经 T0 `applySourceTransaction`（undo / redo
用当前版本，版本严格递增，源码不变量照常校验），不新建补丁引擎、不存 dirty、不读写 saved；持久化单链表栈，压栈 / 出栈 O(1)、旧状态结构共享；
连续插入、向后删除、向前删除三类合并（约 1 s 窗口，换行与可视化命令不合并，Save 等由调用方结束合并组）；选中随事务存储与恢复，提交时计算候选
选中（仍须 T6 / T7 校验）；无变化事务不入栈、不清 redo；失败不返回新状态。CI 三平台：npm test 164 个测试文件（macOS 8489 passed，Windows / Ubuntu
8488 passed + 1 项既有 skip），其中 history 测试 107 个、`architecture.m3t2` 15 个；renderer bundle、codec、fixture 105/105、真实窗口 IPC smoke
与 T1 一致。本地变异测试 43/43 杀死，独立审查无 CRITICAL / HIGH。**T2 尚未接入 renderer、菜单与快捷键（T3 范围），产品界面中的撤销 / 重做目前
不可用，源码面板仍为只读。**（以上为 T2 封板时的状态。）

**M3 T3a 编辑状态、历史接线与解析调度：实现与 CI Gate PASS，已合并 main（2026-10-21；功能提交 `ffd37c9`，CI run 39581666437；PR #1 合并为 `087dc36`，
main CI run 39585682584；均三平台 success）**：T3（源码输入 + 解析调度）按 Preflight r3 与实施 Gate 附录 v2 拆为 T3a / T3b / T3c，本次完成 T3a。
renderer store 把会话、History 与选中成对存放并只经原子写入函数替换，编辑写入对计算基线做同一性 CAS（旧分支结果即使版本恰好 +1 也拒绝）；
解析按 500 ms debounce 调度，显式 Reparse 强制解析，组字期间不解析，undo / redo 后立即解析，stale 快照合法（谱面保留最后一份快照）；undo / redo /
Reparse 只经一个编辑命令入口；Open 在文档 dirty 或组字时拒绝，激活提交前再次确认，控制器异常按事务阶段 fail closed；模块级 beforeunload 在 dirty
或组字时阻止关闭 / 刷新；React 根错误回调与根卸载后的致命提示；开发期 renderer 模块更新改为整页刷新（Vite 8）。CI 三平台：172 个测试文件、8662 个
用例（macOS 8662 passed，Windows / Ubuntu 8661 passed + 1 项既有 skip），renderer bundle、codec、fixture 105/105、真实窗口 IPC smoke 与 T2 一致；
外部独立代码复核（GPT）r3b 最终 PASS（0 CRITICAL / HIGH / MEDIUM）。**源码面板在所有平台仍为只读，界面中的撤销 / 重做入口属 T3b，编辑功能尚未开放。**
T3b / T3c 尚未开始，T3 整体未封板，Q8（IME 尾随事件规则）与 Q9（macOS 优先及限定范围 Seal）待裁决；T4–T9 尚未开始，整个 M3 未封板，产品正式发布
未批准（T3–T5 只允许开发构建）。（以上为 T3a 合并时的状态。）

**M3 T3b 菜单命令桥、快捷键与编辑状态栏：实现与三平台 CI 通过，已合并 main（2026-10-23；功能提交 `6bf8faf`，CI run 39924238908；PR #2 合并为 `dfd3fcf`，
main CI run 39928586564，三平台 success）**：先完成 SP-KEY-P（macOS 真实窗口按键 spike）。Electron 默认菜单替换为产品菜单（无 Reload / Force Reload，
Undo / Redo 无原生 role，macOS Window 菜单含 Close）；Undo / Redo 只有一条派发路径——main 拦截快捷键（按字符口径、只 keyDown、长按逐次派发、非 macOS
另有 Ctrl+Y），菜单点击照常派发，菜单加速键只在未被拦截时兜底，DevTools 有焦点时 Undo / Redo / Reparse / Open 的加速键都不派发；Cmd/Ctrl+R = Reparse，
F5 / Shift+F5 / Ctrl+F5 / Shift+Cmd/Ctrl+R 不刷新页面；命令经白名单校验的 preload 订阅与模块级命令桥交给编辑 / Open 控制器，只发给所属窗口；新增编辑
状态栏（源码已修改 / 待解析 / 保存中三态、版本、提示与「重新解析」按钮），dirty 时禁用 Open。CI 三平台：176 个测试文件、8782 个用例（Windows / Ubuntu
8781 passed + 1 项既有 skip），renderer bundle（279 模块）、codec、fixture 105/105、真实窗口 IPC smoke（新增 5 个菜单 / 按键用例）全部通过；变异 36/36
杀死；独立代码审查无 CRITICAL，GPT 复核 Conditional PASS。证据等级：macOS 实机按键由 Claude 经 Computer Use 注入系统级按键（长按为用户物理键盘），CI 的
菜单 / 按键用例是菜单项回调与合成按键，**都不是原生交互**。**源码面板在所有平台仍为只读，编辑尚未开放。** T3c 尚未开始，T3 整体未封板，Q8 / Q9 待裁决；
T4–T9 尚未开始，整个 M3 未封板，产品正式发布未批准。项目当前暂停，T3c 只读 preflight 待用户授权。（以上为 T3b 合并时的状态。）

**M3 T3c 源码编辑、输入法与写回：实现完成，已合并 main（2026-10-26；功能提交 `d18dcb6`，PR CI run 40307209387；PR #3 rebase 合并为 `ac21ffd`，
main CI run 40308679683，三平台 success）；T3（macOS 源码编辑范围）Seal candidate（2026-10-29 Gate C docs-only seal，该提交三平台 CI success 后为 SEALED，
仅 macOS 范围）**：**macOS 上源码面板可以直接编辑**——键入、删除（按字素簇）、粘贴（换行按文档主换行规范）、剪切、撤销 / 重做都走统一历史，CRLF、孤立 CR
与受保护开头 U+FEFF 只改动被编辑处；系统输入法组字期间不解析、不入历史，提交恰好一个事务，组字中失焦以原文提交为一个可撤销事务（Q8-b(i)），提交后的尾随
输入只诊断、不吸收（Q8-B′）；store 写入与选区同步都做 CAS；组字中 Open 被拒、Reparse 被忽略，关窗 / 重载在文档已修改或正在组字时被阻止。**Windows / Linux
（以及无法识别的平台）源码面板保持只读**（UA-CH 平台判定、冻结开关表只开放 macOS，Q9-A / Q9-S1）。38 个文件（修改 17、新增 21）；`src/editor/**`、
main / preload / shared、414 冻结文件与依赖均未改动。验证：npm test 187 个测试文件、9005 个用例（Windows / Ubuntu 9004 passed + 1 项既有 skip），renderer
bundle（290 模块）、codec、fixture 105/105、真实窗口 IPC smoke（macOS 67/67、Windows 66 + 4 observed、Ubuntu 63 + 5 observed）三平台通过；本地变异 36/36 杀死；
独立代码审查的 HIGH / MEDIUM 已处置，PR 审查无 CRITICAL / HIGH / MEDIUM。Gate B1 实机验收：**PASS WITH DOCUMENTED EXCEPTIONS**，仅限 macOS 15.3.2（24D81）、
Electron 44.3.0 与 ABC / 微信输入法 WeType 3.0.0 / Apple 简体拼音（Claude 经 Computer Use 操作 + 用户物理操作，FAIL 0，零写盘）；接受的例外：M-8（组字中
Open / Reparse）与 U-5（组字中主进程 reload）的物理路径 INCONCLUSIVE、程序化入口测试 PASS，系统听写与 Voice Control 为 N/A（未启用、未实测）。Windows / Linux
上的编辑 smoke 经 UA 覆盖只证明代码路径可执行，**不是这两个平台的真实 GUI / 输入法验收**。T3 跨平台完整范围未封板；T4–T9 尚未开始，整个 M3 未封板，
产品正式发布未批准（T3–T5 只允许开发构建；Save / Save As 属 T4，尚未实现）。详见 `HANDOFF.md` §30.1「M3 T3c 实际状态 / T3 macOS Scope Seal Candidate」。
（以上为 T3 封板时的状态；T3（macOS 源码编辑范围）已 ✅ SEALED：`e414ba3`，main CI run 40838859596 attempt 2 三平台 success。）

**M3 T4 保存、另存为与替换守卫：Seal candidate（2026-12-24 Gate C docs-only seal，该提交合并后的 main CI 三平台 success 后为 ✅ SEALED）**：PR #5 rebase 合并为 `3ae2f31`（2026-12-23，main CI run 51308936140），
PR #8 合并为 `5b8a18d`（2026-12-24，main CI run 51525955775），均三平台 success。可以把编辑结果写回磁盘：「保存」与「另存为」保留原编码（UTF-8 / GB18030），写临时文件后原子替换，新文件
独占创建；写入前按原编码自解码核验；文件被外部修改、只读或被其它程序占用时拒绝写入，原文件不变；原编码无法无损写回的文档只能另存为 UTF-8。有未保存修改时打开其它文件先询问
（保存 / 不保存 / 取消）。验证（main CI run 51525955775）：npm test 227 个测试文件、9616 个用例（Windows 12 项、Ubuntu 1 项既有 skip），renderer bundle（304 模块），codec 59（Windows 1 项 skip），
真实窗口 IPC smoke（macOS 100/100、Windows 98 + 4 observed、Ubuntu 96 + 5 observed）。macOS 验收为自动化 + 真实界面；真实界面验收仅限 macOS 27.2.1 / Electron 44.3.0 / 开发构建（对话框与守卫由 Claude 经 Computer Use 操作；输入法由用户物理操作，仅微信输入法 2.0.0），打包应用未验收。
接受的例外：组字中按 Cmd+S 无反应（INCONCLUSIVE，内容不丢）；把文件拖进窗口的物理验收未完成（R12，转入 T5）。**Windows / Linux 磁盘写入经 CI 自动化验证，真实 GUI 未验收**；源码面板仍只读，普通保存为
无操作，另存为已启用但真实对话框未验收。T5–T9 尚未开始（T5 未授权），整个 M3 未封板，产品正式发布未批准（T3–T5 只允许开发构建）。详见 `HANDOFF.md` §30.1「M3 T4 实际状态 / T4 Seal Candidate」。

### Added

- Legacy `.jcx` 语料发现扫描器：逐行分类、编码探测、生成统计报告（M0–M1.2）。
- `docs/JCX_SPEC.md` v0.1：`.jcx` 格式规格文档，每条结论标注 evidence level
  （CONFIRMED / CONFIRMED BY DOCUMENTATION / CONFIRMED BY CORPUS ONLY / INFERRED /
  UNVERIFIED），证据优先级为「语料 > 原版 help/faq > ABC 2.1 标准 > 逆向推断 >
  脚手架代码」（M1.3）。
- 无损 JCX 词法器 + AST：`decodeJcx`（UTF-8 优先、GB18030 回退）、逐行/正文双模式
  （pitch-mode / tab-mode）词法规则、`buildAst`/`printAst`（`printAst` 逐字节还原
  解码后的源文本）（M1.4–M1.5）。
- 类型化音乐 Domain 模型：`Score`/`Voice`/`MusicEvent`/`Relation`（延音线、连音线、
  连音符、TAB relation）、`Rational`、稳定化的 `EventId`/`VoiceId`/`RelationId`，以及
  从 AST 归一化到 Domain 的 parser 管线（`parseJcxDocument`，统一入口 `loadJcx`）
  （M1.6）。
- Preserve / canonical 两种模式的序列化器 `serializeJcx`：preserve 逐字节还原原文
  （保留原编码、字段顺序、别名、注释排版），canonical 输出 Muse Next 标准形态
  （恒 UTF-8、无 BOM、LF、统一字段格式）（M1.7）。
- Notation 渲染层 `src/notation/`（M2，进行中）：`buildRenderScore` 把 Domain
  `Score` 投影为纯渲染模型（`RenderDiagnostic` 只有 info/warning，不回写 Domain；
  `Anchor` 让 SVG 节点与 UI 高亮互指）；无 DOM 依赖的 `SvgNode` 树与序列化器；和弦图
  布局；简谱布局（C 固定映射 1、只识别 CONFIRMED 的四种小节线、按容器宽度换行、
  歌词按 system 归属、tie/slur 弧高随跨度并跨行切段、二全音符 `2/1` 画 7 条延音线且
  槽宽随之加宽、未知事件保守占位 + 诊断）；
  吉他六线谱 TAB 布局（第 1 弦最上、品位白底遮弦线、时值装饰在第 6 弦下方、`-S-/-H-/-P-`
  同弦关系线、单音级扫弦记号、和弦符号作为零宽标注不占时间槽、未知与越界事件可见占位）；
  五线谱 `notation/staff/**` renderer-neutral 布局（`StaffPitch {letter, octave}`、
  语义时值、Domain accidental，零 VexFlow 编码）+ `renderer/integrations/vexflow/**`
  （全仓唯一允许 import vexflow 的目录，入口 `vexflow/bravura`，VexFlow 5 真实渲染
  五线谱；clef 只读 `voice.clef ∈ {treble,bass,alto,tenor}`，缺席/未知回退 treble +
  诊断；`M:` raw 不画拍号也不做 tick 校验；调号只在 canonical spelling 与 raw 一致
  时画；不做 beam、不用 VexFlow `Tuplet`（自绘括号）、slur/lyrics 不画、grace 占位；
  9 条新诊断码 `muse.render.staff.*`）；Electron 渲染进程的 `ScoreView` / 渲染诊断
  面板 / 缩放控件（缩放只改像素换算与换行，不缩放 SVG）。
- Render matrix 契约测试（M2 T8）：`tests/unit/notation/render.matrix.test.ts` +
  `renderMatrix.helpers.ts`，1434 条用例对 Chord / Jianpu / TAB / Staff 四种记谱
  验证 C1（每个事件恰好一个可见节点）/ C2（降级节点必带 `fallback: true` 且至少
  一条诊断）/ C3（诊断 `anchor` 可解析、`anchorKey()` 稳定）三条契约，覆盖 102 个
  fixture × 两档宽度、25 个合成边界用例、dangling 端点定点用例与反空转哨兵；
  chord 采用文档级 C1′ 口径（`ChordLayout.anchor` 恒 document，对事件可见节点数
  恒为 0）。
- L2 语义投影 `projectScore` 及配套 round-trip 验证矩阵，用于比较「原始解析结果」与
  「canonical 输出重新解析后的结果」在语义层是否等价（M1.7）。
- Round-trip 兼容性护栏（M1.8）：
  - canonical 输出的 reparse 健康检查（无 error 级诊断的输入，其 canonical 输出
    重解析也不得出现 error 级诊断）。
  - canonical document closure 矩阵：把 canonical 输出当作二级 fixture 再跑一遍
    不动点 / L2 / L3 / reparse 四项检查，零豁免。
  - GB18030 → UTF-8 → GB18030 encoding composition 往返验证。
  - `tests/unit/jcx/serialize/fixtureMatrix.ts` 作为 fixture 六项检查（L1 parse /
    L2 semantic / L3 preserve / idempotent / reparse-clean / closure）与已知限制
    豁免名单的单一定义来源；`scripts/jcx/fixture-report.ts`
    （`npm run jcx:fixture-report`）复用同一逻辑，输出显式分母的指标，并在 CI 上
    追加到 `GITHUB_STEP_SUMMARY`。
  - CI（`.github/workflows/ci.yml`）在 macOS / Windows / Ubuntu 三平台矩阵的
    `npm test` 之后新增 fixture 矩阵报告步骤。

- M3 T1a File Codec Boundary（main 纯 helper，尚未接入 IPC / renderer）：main 专用 codec 入口 `src/formats/jcx/codec.ts`
  （只 re-export 生产 `decodeJcx` / `encodeJcx`，不复制编码算法）；Open 纯管线（只读 fs port、1 MiB 原始字节上限的
  读前 / 句柄后 / 有界读取三处防护、按字节前缀分类的解码失败、`byteBom` 只取自解码结果、字节往返 exact / unsafe 判定、
  原始字节 SHA-256 指纹）；读取一致性检测（stat 与 open 之间被替换、读取中被改写都判为 `read-failed`，不签发能力）；
  文件身份与 `sameFile`（不做大小写折叠，无法确认时为 `unknown`）；进程级 documentId 分配器；pending / active 两态的
  能力表纯函数（不固化撤销时机）；Open 跨进程契约 `src/shared/openContracts.ts`；在 Electron 运行时
  （`ELECTRON_RUN_AS_NODE=1`）执行的 codec probe `npm run test:electron-codec`，已进入三平台 CI（M3 T1a）。
- M3 T1b Open 能力激活与 Electron IPC（产品 UI 尚未接入）：激活协调器与一致性不变量（`src/main/open/**`）、sender / payload /
  页面身份校验、`registerOpenIpc` 与共享窗口接线 `wireOpenIpcWindow`（`src/main/ipc/**`）、新通道 `muse:open-document` /
  `muse:activate-document` / `muse:reject-document` 与 preload 白名单、按窗口实例的原生对话框所有权；真实 Electron 窗口 IPC smoke
  `npm run test:electron-ipc`（防假阳性判定器、固定 Case 清单、runner 类型检查 `npm run typecheck:electron-ipc`），已进入三平台 CI，
  Ubuntu 经 Xvfb 与专用 AppArmor profile 运行（M3 T1b）。
- M3 T1c-1 窗口安全：生产 main 与真实窗口 smoke 共用的 `wireWindowSecurity`（拒绝弹窗、拦截页面发起的非可信导航、子 frame 导航与 webview），
  以及按构建模式注入的 renderer CSP（生产不含 `'unsafe-inline'` 与 WebSocket）；在真实生产 renderer 上运行的 `prod.*` smoke（M3 T1c-1）。
- M3 T1c-2 renderer Open 事务：纯状态机 `openTransaction`（激活每次 5 s、最多 3 次尝试（含首次，重试使用同一张票），只有明确确认才提交）与模块级控制器 `openController`；
  `npm run check:renderer-bundle` 生产产物检查进入三平台 CI；8 个生产 UI 真实窗口用例 `ui.*`（M3 T1c-2）。
- M3 T2 History Core（纯核心，尚未接入产品界面）：`src/editor/history/{types,stack,selection,coalesce,history}.ts`——`createHistory`、
  `commitTransaction`、`undo`、`redo`、`endCoalescing`、`canUndo` / `canRedo` 与撤销 / 重做标签；新增 history 测试 9 个文件与架构守卫
  `architecture.m3t2`（不设目录白名单，只精确拒绝错误拼写）；`architecture.m3t0` 的目录断言由「恰好四个目录」改为「四个 T0 目录都存在」（M3 T2）。
- M3 T3a renderer 编辑状态与调度（当时源码面板仍只读）：`src/renderer/app/editor/{editorTransitions,parseSchedule,parseController,editorController,unloadBlocker}.ts`、
  `src/renderer/app/fatalError.ts` 与开发期整页刷新插件 `vite.renderer.reload.ts`；store 新增原子写入 `applyEditorStep(core, base)`（CAS）/
  `publishParsedSession` / `setEditorSelection`；Open 状态机新增 dirty 字段与 `replacement-refused` / `controller-failed` / `commit-failed`；新增架构守卫
  `architecture.m3t3`（M3 T3a）。
- M3 T3b 菜单与命令桥（当时源码面板仍只读）：`src/main/menu/{appMenu,wireEditorWindow}.ts`（菜单唯一安装函数、按键拦截与菜单派发路由）、
  `src/shared/menuContracts.ts`（`muse:menu-command` 消息契约与校验）、preload `onMenuCommand`、`src/renderer/app/editor/{menuBridge,editorStatus}.ts`、
  `src/renderer/components/EditorStatusBar.tsx`；真实窗口 smoke 新增 `ui.menu-template` / `ui.menu-click-dispatch` / `ui.menu-routing` / `ui.key-intercept` /
  `ui.reload-keys-blocked`；`architecture.m3t3` 新增 T3b 守卫（M3 T3b）。
- M3 T3c 源码编辑（只在 macOS 开放）：`src/renderer/app/editor/{inputPlan,graphemes,imeMachine,imeSession,editingPlatform,editorWriteBack,selectionSync,
  sourceEditorBinding}.ts`——inputType 计划与字素簇删除、输入法状态机与一次性提交授权、平台门控、store → DOM 写回、DOM 选区同步、textarea 绑定；新增
  7 种编辑提示；真实窗口 smoke 新增 `ui.edit-path-input` / `ui.edit-path-ime` / `ui.edit-path-guard`（编辑代码路径；Windows / Linux 经 UA 覆盖运行）与
  `ui.edit-gate-platform`（真实平台门控）；`architecture.m3t3` 新增 T3c 守卫（M3 T3c）。
- M3 T4 保存与替换守卫：main 侧 `src/main/document/{savePipeline,atomicWrite,saveEncoding,saveErrors,saveTargetResolve,nodeWriteFileSystem,writeFileSystemPort}.ts`、
  `src/main/open/{saveCoordinator,anchorChain}.ts`、`src/main/ipc/saveIpc.ts`；共用契约 `src/shared/saveContracts.ts`；纯核心 `src/editor/save/precheck.ts` 与
  `src/editor/session/fileOps.ts`；renderer 侧 `src/renderer/app/save/`（保存流程、提示、reject 账本）、`src/renderer/app/guard/`（替换守卫）、`src/renderer/app/fileIntentGate.ts`
  （文件操作准入租约）与 `ReplacementGuardDialog` / `SaveDiagnostics` / `SaveEntry` 组件。File 菜单新增 Save（Cmd/Ctrl+S）与 Save As…（Shift+Cmd/Ctrl+S），界面新增保存入口。
  真实窗口 smoke 新增 `save.*` / `save-as.*` 与保存、守卫、根卸载的 `ui.*` 用例；新增架构守卫 `architecture.m3t4` / `m3t4b2` / `m3t4b3`（M3 T4）。

### Changed

- M3 T4（2026-12-23，`3ae2f31`）：有未保存修改时 Open 由直接拒绝改为先询问；保存进行中也阻止关窗 / 重载；界面崩溃后的致命提示增加保存出口。
- M3 T3c（2026-10-26，`ac21ffd`）：SourceInspector 改为非受控 textarea，只经 ref 绑定，macOS 上可编辑，Windows / Linux / 未识别平台只读并显示说明；
  `setEditorSelection(core, base)` 改为 session / history / selection 三对象 CAS；经用户授权，T3b 用例 `ui.menu-click-dispatch` 的「源码面板只读」期望改为
  只在门控平台成立。

- M3 T1c-2（2026-10-12，`d8cb04e`）：产品 Open 切换到新 IPC（`openDocument → activateDocument`），renderer store 以 T0 `DocumentSession` 为唯一数据源；
  状态栏显示文件名、编码、BOM、往返安全与「授权未确认」；SourceInspector 改为只读，Reparse 暂时隐藏。删除旧 Open 通道 `muse:open-score`、旧的
  renderer 读取路径与 main 中的旧解码函数，preload 白名单只剩 3 个方法。

- M2.5 Score System Layout T9b.S（2026-10-06，`17efec3`）：五线谱每一行的高度改为**按这一行实际画出的内容自动决定**——很高或很低的音（多条加线）、符干与短时值符尾、升降号、附点、延音线越出基础谱表区时，该行的五线谱层会在上方或下方加高，谱表随之下移，不再压到相邻的行；每个声部、每一行分别计算，普通音域的行高度不变。五线谱线距统一为 10 个单位，并由程序明确交给五线谱绘制组件（原先自绘的三连音括号与点击热区按 8 计算，现在一致；三连音括号因此略高于原来）。占位文本（例如倚音、无法绘制的时值）的点击区域覆盖整段基础谱表区。PageModel 的分页数据会自然反映更高的行。仅屏幕成品谱路径生效；单声部旧布局路径仍保持固定高度。

- M2.5 Score System Layout T9b（2026-10-05，`9eb5722`）：谱面改为**按系统渲染**——同一组的声部按小节对齐成一个系统，每个系统一块；和弦变化处直接在谱上方画和弦图或和弦名（图形按名称精确查找，可点击并与诊断联动），声部内不再重复显示和弦符号；所有系统的音乐起点左对齐，行首和弦图向左伸出时整体留出左侧空白（放大时可能需要横向滚动）；五线谱按系统分段绘制，越出谱表范围的音符与加线不再被裁掉；无法识别记谱方式的声部统一列在系统区下方，每个声部一项。缩放与按容器宽度换行的规则不变。

- M2.5 Score System Layout T9a（2026-10-05，`49b0e11`）：新增 `system/pageModel.ts`，把 page 版式的成品谱 system 按顺序分到 A4 页面（纯分页数据模型，不含打印界面；打印属于 M5）：首页页眉比续页高；同页相邻两行之间留固定间距，页首页尾不留；单个系统永不跨页，高于整页内容区的系统独占一页并给出提示（不拆分、不缩放）；空文档不产生页面；非法的页面尺寸参数直接报错。尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T8（2026-10-05，`b513261`）：新增 `system/composeLayout.ts` 等，把公共小节几何、和弦图规划与简谱 / TAB / 五线谱三种布局组装成最终的成品谱 system：各层高度在布局前一次算好（简谱按歌词行数、TAB 按本行最深时值），每个声部只布局一次；某声部在一行里已经没有小节时仍保留空层，无法识别记谱的声部占 0 高、不画；和弦图带在最上方，图块底边对齐带底；行与行之间留固定间距。system 框会向左右扩到包住伸出边缘的和弦图（对齐到 1/1024 网格），音符的绝对横坐标保持不变。只在新的组装路径里，简谱歌词改为以对应数字为中心；原有单声部渲染路径与此前逐字段相同。尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T6（2026-10-05，`c74094e`）：为谱上和弦小图做水平规划——正文里的每个和弦符号按名字精确查找 `%%gchord` 图形（大小写、空格、写法都不归一；同名多条时只画名并提示），放在它在时间轴上的位置正上方；多个声部在同一时刻写了同名和弦只画一次，写法不同时都保留并提示。和弦图之间重叠时后一个只画名，位置不挪动。谱上小图宽度定为 108。纵向位置（和弦带高度、与 TAB 扫弦箭头的上下次序）留到 T8；尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T5（2026-10-05，`ed4ea88`）：简谱、TAB、五线谱三种布局新增可选的「外部几何」入参——给出公共小节几何与行谱后，不再自己换行，小节的位置和宽度、可对齐音符的横坐标全部取公共值（简谱与 TAB 同一时刻的音符横坐标逐位相等），装饰音 / 倚音保持原宽紧贴其后的音符；无法对齐的小节在公共框内按本声部比例展开、小节线钉在右边界；五线谱只对齐小节框。外部输入不一致时直接报错，不悄悄退回。未传入时输出与此前逐字段相同（入库 golden 钉住）。纵向组装（各层高度、歌词带、和弦带）留到 T8；尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T4（2026-10-05，`9661810`）：新增 `system/composeSystem.ts` 等，把同一组内各声部的小节宽度需求合成公共小节几何：每小节取各声部需求的最大值（可对齐小节按「首拍前 / 各拍段 / 收尾小节线」逐段取最大值，任何声部的列都不会被另一声部压窄），逐组换行（page 模式支持「每行小节数」提示，放不下时本行自动换行），非末行按需求比例两端对齐、单个小节最多拉到 1.5 倍；Staff 的行首谱号 / 调号 / 拍号预留只加在行首小节上。全部宽度在 1/1024 网格上做整数运算，拉满的行宽度与可用宽严格相等。产物只到几何（不构造成品 system），尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T3.5（2026-10-04，`d2486aa`）：TAB 与简谱的八分 / 十六分音符按拍连成 beam 组（`x/4` 四分一拍、`6/8` 等附点四分一拍、`x/2` 二分一拍；`M:` 为 raw / 缺席或其它分母时不分组，输出与此前完全一致）。混合时值组画公共横梁 + 次级横梁 / 短横梁；TAB 组内符干等长、底端共线，简谱减时线整组一条连续横线；同时值组组内等距。TAB 扫弦记号 `V` / `U` 改画 ↓ / ↑，其余记号原样。beam 组是独立的 layout 数据，不进节点列表；TAB / 简谱各导出一个 measure 列宽需求函数，供 T4 的公共 demand solver 消费。raw / 缺席拍号下的 layout / SVG / 诊断由入库 golden 钉住不漂移。

- M2.5 Score System Layout T3（2026-10-04，`7ee1e27`）：新增 `src/notation/system/timeline.ts`，为跨声部可对齐的小节建立共享时间轴（各声部音符起点的精确并集、逐声部映射、和弦符号贴附位置），时值不可知 / 连音未建模的小节退出共享对齐并给出原因；`voiceMeasureOnsets` 成为唯一的小节内时值累计实现。尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T2.1（2026-10-04，`9037351`）：跨声部小节对齐新增「错位锁存」——某个小节出现孤立小节线对有时值内容的小节时，此后本组小节不再做跨声部时间对齐（只保留公共边界与宽度），避免把错开一小节的内容误当成对齐；新增 `system/measureFeatures.ts`。尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T2（2026-10-04，`218d143`）：新增 `src/notation/system/measureIdentity.ts`，把同一 system group 内各声部的小节按序号前缀对齐（不做错位搜索），逐小节比较收尾小节线、孤立小节线与绝对时值总量，标出不兼容的小节并发放 `measure-count-mismatch` / `measure-structure-conflict` / `measure-timing-degraded`；新增 `system/timedDuration.ts` 计时分类。尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T1（2026-10-04，`2b9882c`）：新增 `src/notation/system/groupVoices.ts`，把声部按 `bracket=N` 分成 system group（越界截断、`brace` / `staves` 暂不绘制、无分组证据的声部各自成组），并新增 info 码 `muse.render.system.group-declaration-ignored`（码表共 49 条）。尚未接入渲染管线，渲染结果无变化。

- M2.5 Score System Layout T0（2026-10-04，`6e5a532`，命名修订 `3f5b48c`）：新增 `src/notation/system/contracts.ts`（System / Page 纯类型契约，叶子层；跨声部成品谱 system 类型命名为 `ScoreSystemLayout`，与单声部换行结果 `SystemLayout` 区分）、`SYSTEM_METRICS`（system 间距、两端对齐上限、默认页面规格，均为产品初值）、9 条 system / chord 渲染诊断码（只定义、尚未发放）与 M2.5 依赖方向守卫。渲染结果无任何变化；T1 起才开始产出 system 级布局。

- Jianpu Engraving Polish Phase A（2026-09-22，`80edda1`）：附点紧贴数字并居中；延音线升至数字中线、与数字等距；高/低八度点贴近数字，低八度点固定位于减时线之下（层序 数字→减时线→低八度点→歌词，由 `JIANPU_METRICS` 保证）；小节线与反复记号高度≈1.1×数字高、反复点围绕中线对称、粗线减重；`systemHeight`/`systemGap` 收紧。附点/延音线按简谱惯例换算（整拍用延音线，附点只表示半拍余数：附点二分 → `6 – –`）。含简谱声部的文档页眉改为 `1=<调>` + 上下叠排拍号（`K:` 含 mode/未解析时回退 `K: <raw>`，staff-only 文档不变；Source/Inspector 保留原始 `K:`/`M:`）；简谱声部行首不再重复画调号/拍号（原 P1-2 改为「声部行首不显示调号拍号，由页眉承担」）。未改共享列宽、减时线分组与系统排版（留 Phase B / M2.5 T3.5）。

- 2026-09-22 用 `git filter-repo` 重写了全部提交历史并 force push：早期 `package-lock.json` 中的内部 npm 源 URL 改写为 `registry.npmjs.org`，匿名化之前的真实语料文件名改写为 `corpus#NN`；HEAD 的文件树与重写前逐字节一致，但所有 commit SHA 已变化（本文档与 HANDOFF 中的 SHA 已按映射表同步更新；重写前的历史保留在维护者本地的私有镜像备份中）。

- 断行规划把「未闭合括号上下文之后恢复出的 barline token」也算作断行点，使 canonical
  输出第一趟即可达到不动点，缩小闭包矩阵需要迭代的场景面（M1.8）。
- Fixture 名称在文档/测试/报告脚本之间统一改用 `/` 分隔，不再受运行平台路径分隔符
  影响（M1.8）。
- 仓库内的语料引用一律匿名化为 `corpus#01`–`corpus#11` 编号或纯数字统计，真实文件名
  只保留在 git 忽略的本地映射表中；不改变任何 evidence level、统计数字、spec 结论或
  UNVERIFIED 判定（M1.7 收尾 hygiene）。
- 五线谱曾经是 `pending` 分支的占位声部，现改为真实渲染；`scoreHeader` 的消费方
  （调号解析等）现在也覆盖 staff 声部（M2 T7）。
- `src/renderer/integrations/vexflow/renderStaff.ts` 成为全仓唯一允许 import
  `vexflow` 的**目录**（此前 HANDOFF 曾误写「唯一文件」，本轮一并更正为「唯一目录」，
  含 `vexTickables.ts` / `vexRelations.ts` / `vexAnchors.ts` / `vexEncoding.ts` 等
  同目录下的多个模块）（M2 T7）。

### Fixed

- M2.5 Score System Layout T9c.P（2026-10-06，`1e7fb1c`）：简谱歌词与连线的横向位置修正。有对应音符的歌词音节现在**居中在数字正下方**（此前在成品谱里整体偏左）；没有对应音符、按顺序排在行尾的歌词音节改为从左缘开始依次向右排开（不再以左缘为中心绘制而互相挤压）；延音线和圆滑线的端点对准数字中心（此前偏右约半个数字宽）。行首很长的歌词向左伸出时，整份谱统一留出左侧空白，任何缩放下都能横向滚动看全（此前放大后左端会落到滚动区域之外、看不到）。只调整成品谱中歌词与连线的横向位置，以及屏幕的左侧留白；不改换行、小节宽度和分页数据模型 PageModel（打印界面仍未实现）；单声部旧布局路径的布局结果不变。已知限制：很长的歌词音节仍可能与相邻音节重叠，不会为歌词加宽小节。
- Windows CI 上 fixture 名称因使用反斜杠路径分隔符而与测试内固定名称不匹配，统一改为
  `/` 分隔后三平台一致通过（M1.8）。
- `N/` 时值词法误切分为多个 token 的问题，改为单一 token（M1.5）。
- `K:Eb` 被 scoreHeader 误判为 mode（大小调）而非纯调号的问题（M2 T7.2）。
- Staff 声部 SVG 不随 zoom 缩放：根因 VexFlow `SVGContext.resize()` 写 inline
  `width`/`height` 覆盖样式表，改为 resize 后写 `viewBox`、清 inline 尺寸、zoom
  宽度放到外层 section（M2 T7.5）。
- 同小节内 tie 视觉塌缩：端点解析本身正确，实测符头间距仅 4.7px 不足以画出可辨的弧，
  `STAFF_METRICS.minNoteSlotWidth` 由 16 调整为 40（M2 T7.5）。
- 五线谱行首（谱号/调号/拍号）预留空间此前会在每行左侧留下死区、同时压掉行首小节的
  音符区，改为预留空间归行首 stave 自己、非行首 stave 整体右移（M2 T7.2）。
- body `L:` 曾按 AST 行序全局推进、跨声部泄漏：`[V:1]` 段内的 `L:` 会连带改变
  `[V:2]` 的单位音长，只读探针证实 5 个语料文件（corpus#02/#03/#04/#10/#11）的
  简谱声部因此每小节时值 = 拍号 × 2.000；已按 spec §8.5 U06 裁决改为「body `L:`
  只作用于它所在的声部，不泄漏到其它声部」（U06 修复任务）。
- `TabGroupEvent.stroke`（作用于整个弦组的拨弦/扫弦前缀，`V[...]` / `U[...]`
  的 `V` / `U`，spec §26.4）此前只在单音 `TabNote.stroke` 上投影，组级前缀被
  parse 层当成悬空 marker 静默丢弃；改为在 `scan.ts` 顶层循环识别「顶层
  `strokePrefix` 紧邻其右边的 `tabGroup` 兄弟节点」这一 AST 事实并回填进
  `TabGroupEvent.stroke`，真悬空的前缀（不紧邻 `[` 或弦号）行为不变，仍发
  `jcx.tab.dangling-stroke-prefix` info。canonical 序列化早已写好
  `${event.stroke ?? ''}[...]` 的渲染规则，回填后自动生效；渲染层
  `tabStrokes.ts` 同样早已写好消费该字段的画法，回填后随之在 TAB 视图里画出
  组级记号。只读探针实测 11 个本地语料文件里 554 处 `tabGroup` 事件中 504 处
  被成功绑定为组级 stroke（与 spec §26.8 记载的 504 次 `[...]`/前缀共现计数
  一致），corpus#3/#4/#7/#9 各有命中（#11 有 21 个弦组但源文本无组级前缀）
  （M2.5 formats preflight）。

### Compatibility / Known limitations

Canonical 序列化原记录四条已知限制，其中第 2 条已回填，**当前仍有效 3 条**（详见 `HANDOFF.md` §30.1「四条已知限制」，
逐条给出触发条件与已固定的处理方式，此处不展开）：

1. 未闭合括号上下文（chord `[` / grace `{` / TAB `[`）后紧跟小节线时，事件分类在
   往返后发生漂移（文本仍然一致）。
2. ~~`TabGroupEvent.stroke` 的 `V`/`U` 前缀在 Domain 中没有对应事实字段，无法
   写回。~~ 已回填（见上方 `Fixed`，2026-09-22 M2.5 formats preflight）。
3. 组级时值后缀（如 `[CEG]2`）的写回形态与源文本不同（往返一致，但排版不同）。
4. `w:` 歌词行绑定到零事件声部时，canonical 序列化会丢弃整条歌词行并发出诊断
   （Domain 语义级、不可逆，非排版细节丢失）。

构建 / 打包（M3 T1c-3 登记，须在 M3 整体 package smoke 与 Seal 前解决，根因均未确认）：

- F1：Forge 生产构建把 renderer 输出到 `src/renderer/.vite/renderer/main_window/`，与生产 main 加载的 `.vite/renderer/main_window/` 不一致；
  未打包运行需手工复制产物，这不是产品的运行方式。
- F2：`npm run package` 退出码为 0，但没有产出应用。asar、Fuses 与打包应用启动均未验证；各平台发布前必须通过真实打包应用的启动与 GUI 验收。

已接受风险（M3 T1c-1）：

- 页面发起的导航被策略拦截时，该窗口的打开授权会被提前吊销且页面无信号（裁决 A）。

平台验收（M3 T1c-3 登记）：Windows / Linux 真实 GUI 人工验收尚未执行，是对应平台产品发布前的强制硬门（须在真实打包应用上执行，CI 不得永久替代）。

M3 T2 History Core 的限制与已接受风险：

- 撤销 / 重做只完成纯核心，尚未接入 renderer、菜单与快捷键（T3 范围），产品界面中目前不可用。
- C2（已接受）：V8 可能让较长子串保留整份旧版本 source，History 的真实内存可能高于「只记补丁」。
- Q5（已接受）：不设历史深度上限，长会话内存随编辑总量增长；如需上限另行裁决。
- T3 preflight 须确认：`document` 类选区（全选）与 Q7「替换整个选区后光标折叠到补丁结束位置」规则的关系；Q7 只对非折叠 source 选区生效。
  （T3 Preflight r3 已处理：T3 的选中只有 `none` / `source` 两种，全选以 `source` 选区表示。）

M3 T3a 的限制与遗留技术债：

- 源码面板在所有平台仍为只读，编辑与界面撤销 / 重做尚未开放（T3b / T3c）；Windows / Linux 真实 GUI 与 IME 未验收（分平台 G4 硬门）。
- 后续源码输入接线必须向 store 传入当次计算所依据的真实 CAS 基线，并验证 DOM 选区事件交错（`setEditorSelection` 目前只检查会话身份）。
- Open 的「已提交」判据依赖每次 Open 的 documentId 唯一，扩展重载 / 恢复 / 保存协议时须复核。
- beforeunload 依赖页面已有用户激活，对无用户激活的页面与主进程强制退出不提供数据保护；关窗 / 退出路径待 T3c 实测。
- `tests/unit/app/openController.test.ts` 544 行，拆分属可维护性债务。
  （以上为 T3a 合并时的记录；源码编辑已于 T3c 在 macOS 开放，CAS 真实基线与选区事件交错已由 T3c 处理，关窗 / 退出路径已在 macOS 实测，见下方 T3c。）

M3 T3b 的限制与遗留风险：

- Windows / Linux 真实 GUI、真实键盘与 IME 未验收（G4 硬门）；Win / Linux 非拉丁布局下 Ctrl+Z 可能不派发（G4 观察项）。
- macOS 实机 Close / Cmd+W 未完整验证；DevTools 自身的 Cmd+R 会重载页面，只靠阶段性 beforeunload 保护。
- `openController.ts` 头注释关于 `window.museDesktop` 唯一使用者的说法已过时；`casesEditing.ts` 超过 350 行约定，T3c 追加用例时拆分。
  （以上为 T3b 合并时的记录；macOS 关窗 / Cmd+W 已由 T3c 实机验收覆盖，`casesEditing.ts` 的拆分未在 T3c 执行，见下。）

M3 T3c 的限制与遗留风险：

- 源码编辑只在 macOS 开放；Windows / Linux 源码面板保持只读，真实 GUI、真实键盘与 IME（G4-Windows / G4-Linux）未验收，是开放这两个平台编辑与对应平台
  产品发布前的硬门；CI 中这两个平台的编辑用例只证明代码路径可执行。
- Gate B1 的有限验收例外：M-8、U-5（组字中主进程 reload）的物理路径 INCONCLUSIVE（程序化入口测试 PASS）；系统听写、Voice Control 为 N/A；验收结论只适用于
  macOS 15.3.2 / Electron 44.3.0 / 三种输入源。
- 本地完整 smoke 曾两次出现非确定性失败（日志保留，未改断言；CapsLock 物理按键只是推断，根因未确认）；三平台 CI 未复现。
- B2 审查 2 条 LOW：smoke 中「重载前已有用户激活」前提恒为真（激活由测试授予）；两条「组字中」断言不能单独证明组字已生效。
- beforeunload 对没有用户激活的页面与主进程强制退出仍不提供数据保护；（T3 封板时）Save / Save As 尚未实现，编辑结果不能写回磁盘——已由 T4 实现。
- 可维护性债务：`sourceEditorBinding.ts`、`editorWriteBack.ts`、`casesEditing.ts` 与若干测试 / 守卫文件超过约 350 行；CAS 基线守卫是文本匹配。
- 构建 / 打包 F1、F2 仍未解决（见上方「构建 / 打包」），须在 M3 整体 package smoke 与 M3 Seal 前解决。

M3 T4 的限制与遗留风险：

- macOS 上，exFAT / FAT 卷（常见 U 盘、存储卡）不能另存为**新**文件，会提示「此位置不支持安全地新建文件」；覆盖已有文件不受影响（旧提交 `f727edd` 的 exFAT 镜像实测）。
- 编辑后超过 1 MiB 的文档，保存与另存为都会被拒绝；原文件被外部删除后不能存回原路径，只能另存到别处。
- 关窗 / 退出时没有「保存 / 不保存」询问：有修改时只阻止关闭，须先保存或撤销（询问属 T5）。
- 输入法组字中按 Cmd+S 无反应（内容不丢）：先结束组字，或点菜单 / 界面的「保存」。Apple 拼音在最终版本未测。
- 主动「另存为 UTF-8」时，即使原编码可以无损写回，提示仍说「原编码无法无损写回」。
- Windows / Linux 真实保存对话框、键盘与输入法未验收，是开放这两个平台编辑与对应平台产品发布前的硬门。
- 未实测：Windows 新建文件遇 `EPERM` / `EACCES`；Windows / Linux 在 FAT / exFAT 卷上另存为新文件（按代码会拒绝写入，Linux 上提示可能是「没有权限」）；目标被连读取都不允许的程序
  占用；Windows 悬空符号链接。
- Windows 只认路径，识别不到硬链接与 UNC / 映射盘别名；网络卷可能「已生效却报错」。
- 把文件拖进窗口的物理验收未完成（R12，用户裁决接受为例外），转入 T5。
- 构建 / 打包 F1、F2 仍未解决。

### Quality

以下数字是 **M1.8 封板时的快照**，不代表当前规模；当前数字以 `docs/VALIDATION.md` 最新一节为准，
`README.md` 只维护使用入口与指标口径。最新一次本地 final validation（M2.5 T9c，2026-10-06，HEAD `42fb4df`）：
108 个测试文件 / 7163 个用例、fixture 105/105、语料 11/11。M1.8 封板时：

- Fixture 矩阵（`tests/fixtures/jcx/**`，不含真实语料）：102 个 fixture，
  L1/L3/幂等/closure/reparse-clean 均 102/102，L2 语义 101/102（1 条 pinned known
  limitation，0 条 unexpected）。
- 本地语料回归（`npm run jcx:corpus-test`，11 个文件，git 忽略，仅本地运行；当时 GitHub Actions workflow 不执行
  `npm run jcx:corpus-test`）：
  byte-identical / semantic / reparse-clean / closure 均 11/11；encoding
  composition（GB18030 → UTF-8 → GB18030）10/10（分母为 11 个语料中的 10 个
  GB18030 文件）。
- 测试套件：47 个测试文件 / 3352 个用例全部通过；`npm run typecheck` 无错误。
- CI：GitHub Actions 在 macOS / Windows / Ubuntu 三平台矩阵上 typecheck / test /
  fixture 矩阵报告全部 success（run `35054230663`，commit `3042659`）。
