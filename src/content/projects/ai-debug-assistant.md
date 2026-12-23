---
title: "AI Debug Assistant：凑齐排障上下文，把发送与写回分开确认"
cardTitle: "AI Debug Assistant"
subtitle: "把代码、堆栈、Git diff 与 Loki 日志凑成一个问题；发送前确认，补丁预览后再确认。"
eyebrow: "OPEN SOURCE · INTELLIJ PLUGIN"
summary: "一个以 MIT License 开源的 IntelliJ IDEA 排障插件：把编辑区代码、堆栈定位片段、工作区 Git diff 与 Loki 日志组织成一次 AI 请求，输出根因判断与 unified diff 修复建议；发送前确认，补丁预览后再确认。没有量化评测数据。"
heroMark: "4 × 4"
order: 0
kind: "llm"
theme: "paper"
status: "shipped"
statusLabel: "MIT 开源 · 公开仓库"
featured: false
draftNote: "本页基于本地仓库 HEAD 02d7f55（2026-12-23）的源码、README、LICENSE 与 PRIVACY 静态核对。项目在 2026.09 公开源码，2026.12 改用 MIT License 开源；仓库内没有自动化测试、量化评测或线上数据。本次未运行构建或 IDE 实机验证，也不声称已上架 JetBrains Marketplace。"
role: "个人项目 · 作者"
period: "2026.09 公开源码 · 2026.12 MIT 开源"
readingTime: "约 9 分钟"
stack: ["Kotlin", "IntelliJ Platform", "Gradle", "LLM APIs", "Loki"]
metrics:
  - value: "4 类"
    label: "排障上下文"
    note: "代码 / 堆栈 / Git diff / Loki"
  - value: "4 家"
    label: "模型后端"
    note: "DeepSeek / OpenAI / Ollama / 自定义"
  - value: "0"
    label: "自建服务端"
    note: "无账号系统 · 无自建遥测"
repo: "https://github.com/mario-ai-mrl/ai-debug-assistant"
highlights:
  - "4 类上下文：代码 / 堆栈 / Git diff / Loki"
  - "分析发送前确认；补丁预览后二次确认"
  - "密钥存 IntelliJ Password Safe，无自建服务端"
seoDescription: "AI Debug Assistant 是一个以 MIT License 开源的 IntelliJ IDEA 排障插件：把代码、堆栈、Git diff 与 Loki 日志组织为 AI 上下文，补丁预览并确认后应用；没有量化评测数据。"
---

## 01 / 一句话

AI Debug Assistant 是一个 IntelliJ IDEA 排障插件：把当前代码、堆栈附近的代码片段、工作区 Git diff 与可选的 Loki 日志组织成上下文，交给 DeepSeek、OpenAI、Ollama 或自定义 OpenAI-compatible 模型，输出最可能根因、证据、修复建议和 unified diff；补丁在写入前要经过预览与二次确认。

它已经是一个**以 MIT License 开源的真实仓库**：2026.09 公开源码，2026.12 切换为 MIT。仓库没有自动化测试、量化评测或线上数据，所以这里只讲可核对的实现与取舍，不报告准确率、延迟或效率提升。

## 02 / 背景与问题

排查一个线上 Bug，花时间的往往不是“问模型”，而是把上下文凑齐：异常堆栈只有行号没有代码；关键改动是未提交的 diff；Loki 里有 trace ID，却不知道该怎么过滤日志；把材料贴进聊天窗口后，又发现少贴了一个文件。反过来，把整个仓库交给模型也不现实：无关文件会稀释信号，增加 token 成本和泄露面，模型还可能引用不存在的实现。

AI Debug Assistant 把范围收在 IDE 里：当前选区或文件、堆栈定位到的代码片段、工作区 diff、用户配置的 LogQL，正好覆盖一次排障最常用的四类材料。它不尝试做自动修复 Agent：流程只到“给出分析、给出可审阅的补丁”，**是否发送、是否把补丁写回文件，都由使用者分次决定**。

## 03 / 我的角色与边界

这是个人项目，我负责插件实现、设置页与隐私说明；README、LICENSE、PRIVACY 与构建脚本都在同一个公开仓库里。技术栈是 Kotlin + IntelliJ Platform，Gradle 构建，要求 IntelliJ IDEA 2025.1+（build 251+），构建使用 JDK 21。模型调用走用户配置的 OpenAI-compatible HTTP 接口，日志查询走用户的 Loki 服务。

| 角色 | 内容 | 边界 |
|---|---|---|
| 我负责 | 工具窗交互、上下文收集、模型调用、设置与 Password Safe、补丁预览与 `git apply` 封装 | 个人项目；核对基于 HEAD `02d7f55` |
| 平台与依赖 | IntelliJ Platform、Kotlin、Gradle，以及用户选择的模型服务、Loki | 不归我所有；各自受其许可证与服务条款约束 |
| 未包含 | 自建服务端、账号系统、遥测、团队审计、自动测试与评测 | 没有可报告的服务端或效果数据 |

**源码公开，也明确采用 MIT License。** 仓库在 2026.09 公开源码，2026.12 改用 MIT License：在保留版权与许可声明的前提下，可以使用、复制、修改、合并、发布、分发、再授权和销售。它现在是 OSI 认可的开源项目；但许可证只说明别人可以如何使用代码，不等于代码已被采用或经过验证，也不能单独算作“回馈上游”的贡献。

## 04 / 架构

一条分析请求只走一次模型调用；只有用户另行启动“生成修复补丁”时才走第二次。分析与生成补丁这两次模型调用前，确认框都会提示数据发给谁、发什么；补丁写回则先预览，再过一次确认。

```text
用户输入：问题描述 / 异常堆栈；可选 LogQL
        │
        ▼
① 确认发送调试数据（列出 AI endpoint、Loki 地址与数据类别）
        │  同意
        ▼
上下文装配
  ├─ 当前选区或文件（发给模型的 code 截到 80,000 字符）
  ├─ 前 8 个堆栈帧 → 按文件名找项目文件 → 目标行前后 4 行
  ├─ git diff --no-ext-diff（仅工作区改动，60,000 字符）
  └─ trace / request / correlation ID → Loki（近 15 分钟、最多 200 条、50,000 字符）
        │
        ▼
DebugContext → AiClient（OpenAI-compatible）→ 分析结果
        │                                  可跳转首个堆栈位置 / 复制
        ▼
② 生成修复补丁前再次确认发送
        │
        ▼
AiClient.generatePatch → unified diff 或 NO_SAFE_PATCH
        │  非 NO_SAFE_PATCH
        ▼
PatchPreviewDialog（只读预览）─ ③ 再确认 → git apply --check → git apply
```

设置页维护四个 Provider 预设（DeepSeek / OpenAI / Ollama / 自定义）、Base URL、模型、API Key，以及 Loki 地址、token 和默认 LogQL。API Key 与 Loki token 存在 IntelliJ Password Safe；普通设置状态中不保留它们，提示词、响应与日志也不写入持久设置。整个插件没有自建服务端或遥测接收端，请求从 IDE 直接发往配置的服务。

## 05 / 关键决策

### 只收集四类可解释的上下文，不选全仓库 RAG

输入范围是硬约束的：当前选区或文件、前 8 个栈帧附近各 ±4 行、工作区 diff、Loki 查询结果；没有向量索引，也不扫描其它文件。这样模型看到的每一段都能对应到编辑器、Git 或日志里的具体位置，成本上限也清楚。代价是：相关代码若不在当前文件、选区或堆栈附近，模型就看不到；堆栈只按文件名匹配，同名文件可能取错。为了把范围说清楚，我宁可接受这些盲区，也不做“看起来什么都懂”的全仓检索。

### 每次发送都要确认，不用一次授权包办所有请求

发送数据前，`DataTransferConsent` 会列出 AI endpoint、Loki 地址，以及可能包含的问题描述、当前文件或选中代码、堆栈附近代码、Git diff 与日志；取消后不会进入收集与请求。分析与生成补丁各确认一次。没有选“在设置里勾一次就永久同意”或自建代理层，因为每次分析的代码和日志可能不同，而且插件没有服务端来承担密钥托管与团队审计。代价是操作更碎，用户仍可能忽略敏感信息；另外“刷新模型”会直接请求所配置的服务来拉模型列表，这一步没有独立同意框。

### 补丁先预览、再二次确认，不选自动写回

模型只被要求输出标准 unified diff，或输出 `NO_SAFE_PATCH`；结果先进入只读的 `PatchPreviewDialog`。点“确认并应用补丁”后会再问一次“应用后会修改工作区文件，是否继续？建议先确认 Git 工作区可回滚。”，同意后才调用 `git apply --check` 与 `git apply`。没有让模型直接调用写文件工具，也没有做自动修复或测试闭环：写工作区是副作用，模糊证据下最安全的动作应该由人决定。代价是用户要自己判断 diff、跑测试和回滚；插件只封装了“预检后再应用”，不证明补丁正确。

## 06 / 实现细节

### 上下文怎么凑

界面只有一个“问题描述 / 异常堆栈”输入框，这段文本既作为 `problem`，也作为 `stackTrace` 送进提示词（截到 30,000 字符），堆栈解析也读它。

| 来源 | 取什么 | 进入提示词的上限 |
|---|---|---|
| 当前代码 | 有选区取选区，否则当前文件全文；再追加堆栈定位代码片段 | 80,000 字符 |
| 堆栈定位 | 只按正则解析 `at ... (File:123)` 形式的栈帧，取前 8 个；按文件名在项目内找文件，读目标行前 4 行到后 4 行，目标行标 `>>` | 属于上面的代码块 |
| Git diff | 在项目根目录执行 `git diff --no-ext-diff`，只含工作区改动，5 秒超时 | 60,000 字符 |
| Loki 日志 | 用户填写的 LogQL；有基础查询且问题文本命中 trace / request / correlation ID 时，取前 3 个 ID 追加 `|~ "..."` 行过滤 | 50,000 字符 |

从问题文本里最多提取 10 个 trace / request / correlation ID：全量列入提示词，前 3 个用于行过滤。只有 Loki 地址和查询都非空时才会调用 Loki；窗口是最近 15 分钟，倒序最多 200 条，单次请求超时 30 秒，无分页。没有基础 LogQL 时，即使提取到 trace ID 也不会自动查日志。

### 模型调用与设置

模型调用是一次单轮、非流式的 OpenAI-compatible `chat/completions` 请求：`temperature` 为 0.1，连接超时 15 秒、请求超时 90 秒，只带一条 user message。DeepSeek 预设走 `/chat/completions`，其它预设走 `/v1/chat/completions`；Ollama 预设允许空 API Key。分析提示词要求输出“最可能根因、代码/日志证据、涉及位置、修复建议、验证步骤”，并明确“如果证据不足，请明确说明缺少什么信息。不要编造不存在的代码。”

设置页的四个预设是 DeepSeek、OpenAI、Ollama 与自定义 OpenAI-compatible；切换非自定义预设会重置 Base URL 与默认模型。模型名可以手填，也可以从服务端刷新（DeepSeek 请求 `/models`、Ollama 请求 `/api/tags`、其它请求 `/v1/models`）；刷新前会先应用表单，但不会弹出数据发送确认。API Key 与 Loki token 以 `AI Debug Assistant:` 前缀写入 IntelliJ Password Safe，并从普通配置状态里清空。

### 补丁写回

生成补丁的提示词把范围限定为“最小可行修复补丁”，只输出标准 unified diff，或在证据不足时输出 `NO_SAFE_PATCH`。预览框里的 diff 不可编辑；用户点“确认并应用补丁”后还要在第二个对话框里确认。`PatchApplyService` 会清掉 Markdown 代码围栏，要求内容以 `diff --git` 或 `--- ` 开头，然后依次执行 `git apply --check` 与 `git apply --whitespace=nowarn`，每次最多等 8 秒。预检不通过会返回“补丁预检失败，未修改文件”；应用失败时显示 git 的输出。它不会自动测试或回滚。

## 07 / 验证或现状

**能核对的是源码，不是效果。** 这是本页最重要的限制。

- **没有自动化测试**：仓库里没有 `src/test`；`build.gradle.kts` 虽然声明了 `useJUnitPlatform()`，但没有测试用例，因此不存在“测试通过率”。
- **没有量化评测或线上数据**：没有 benchmark、准确率、延迟、节省时间、用户量或满意度数据。页面上的“4 类上下文 / 4 家模型后端 / 0 自建服务端”是能力计数，不是效果指标。
- **本次只做了静态核对**：基于本地克隆的 HEAD `02d7f55`（2026-12-23，与 `origin/main` 一致），对照了关键源码、`README.md`、`LICENSE.md` 与 `PRIVACY.md`。核对的是流程与上限是否真的写在代码里，例如确认框在收集之前、生成补丁复用分析时的上下文、预检通过后才执行 `git apply`。没有运行 `buildPlugin`、`verifyPlugin` 或 `runIde`，所以不声称构建成功、插件可安装或实际分析质量如何。
- **许可证与采用情况**：仓库在 2026.09 公开源码，2026.12 的提交 `02d7f55` 将 `LICENSE.md` 改为 MIT License，`README.md` 的 Release 段同步更新。MIT 允许在保留版权与许可声明的前提下使用、复制、修改、合并、发布、分发、再授权和销售；软件仍按“现状”提供，不附带担保。许可证说明的是使用权，不是效果、使用量或外部采用。
- **发布状态**：GitHub 仓库为 public，但当前没有 release；README 的 Release 段落仍是提交 Marketplace 前的准备清单。这里不把“已开源”写成“已上架”。

README 给出的本地校验入口是 `buildPlugin verifyPluginProjectConfiguration verifyPluginStructure`、`verifyPlugin` 和 `runIde`；它们是否成功，需要读者自行运行并保留输出。

## 08 / 演示与使用

仓库没有录屏、GIF、在线 demo 或 release 包；本页也没有实机截图。可复现的使用路径以 README 为准：

1. **配置**：打开 `Settings → Tools → AI Debug Assistant`，选择 DeepSeek / OpenAI / Ollama / 自定义预设，填写 Base URL、模型与 API Key；需要日志时再填 Loki 地址、token 与默认 LogQL。
2. **打开工具窗**：从 `View → Tool Windows → AI Debug Assistant` 进入，或从编辑器右键菜单打开。这个动作只负责打开工具窗，不会自动收集或发送选中代码。
3. **分析**：在“问题描述 / 异常堆栈”中贴入异常与现象，可选填 LogQL；点“开始分析”，在确认框核对数据去向并同意。结束后可用“跳转到首个堆栈位置”与“复制结果”。
4. **应用补丁**：点“生成修复补丁”，再次确认发送；得到 diff 后进入“AI 修复补丁预览”，点“确认并应用补丁”并再次确认。若模型输出 `NO_SAFE_PATCH`，不会打开预览。

这是一条按代码与 README 整理的**预期使用路径**；本页没有完成端到端实机演示，因此不把安装包、界面表现或模型回答质量当作已验证结果。

## 09 / 限制与边界

- **许可证与边界**：仓库以 MIT License 开源（2026.09 公开源码，2026.12 改为 MIT）。MIT 允许在保留版权与许可声明的前提下使用、复制、修改、合并、发布、分发、再授权和销售；软件按“现状”提供，不附带担保。它说明代码可以被如何使用，不保证质量，也不等于有外部采用或上游贡献。
- **验证与效果**：没有自动化测试、量化评测或线上数据；本次未跑 Gradle 构建、`verifyPlugin` 或 IDE 实机验证。不提供性能、准确率或节省时间数字，也不保证模型回答一定正确。
- **上下文范围有限**：不做全仓库索引；只读当前选区或文件、前 8 个栈帧附近 ±4 行、工作区 diff 与可选 Loki。堆栈只用正则识别 `at ... (File:line)` 形式的帧，并只按文件名找项目内第一个匹配，同名文件可能取错，也不按类名或模块消歧。相关代码不在这些范围时，模型看不到。
- **截断与日志口径**：上下文按字符数截断，不做 token 计数；选区或当前文件、堆栈片段和日志都可能被截掉一部分。Git diff 只覆盖工作区改动，不含暂存区与未跟踪文件。Loki 固定近 15 分钟、最多 200 条、无分页；没有基础 LogQL 时不会自动查日志。
- **补丁与写回**：生成补丁复用分析时的 `DebugContext` 快照，不重新读取最新文件或日志；若代码已变化，`git apply --check` 可能失败。插件不自动运行测试、不自动回滚，也不保证模型输出一定是可应用的 diff；最终判断仍在使用者。
- **隐私与运行**：确认框只提示数据类别，不能阻止使用者把密钥或客户数据发给外部模型；API Key 会作为 Authorization 头发给所配置的模型服务，Loki token 会发给 Loki，端点是否可信需要使用者自己判断。刷新模型会直接访问配置的服务，没有独立确认。插件没有自建服务端、团队策略、配额、集中审计或密钥托管；也没有流式输出、多轮会话或重试按钮。
- **发布**：GitHub 目前没有 release；README 的 Release 段仍为提交 Marketplace 前的人工清单。本页不声称已经上架或通过 Marketplace 审核。

## 10 / 复现与下一步

### 本地复现

前置条件：IntelliJ IDEA 2025.1+（build 251+）、JDK 21、`git` 在 `PATH`（收集 diff 与应用补丁需要）、自己的模型 endpoint 与凭证；Loki 可选。按 README，Windows 下：

```powershell
git clone https://github.com/mario-ai-mrl/ai-debug-assistant.git
cd ai-debug-assistant
.\gradlew.bat buildPlugin verifyPluginProjectConfiguration verifyPluginStructure
.\gradlew.bat verifyPlugin
.\gradlew.bat runIde
```

`buildPlugin` 的可安装 ZIP 在 `build/distributions/`；`runIde` 用于在隔离 IDE 中验证。签名需要把证书与私钥通过环境变量 `SIGNING_CERTIFICATE_FILE`、`SIGNING_PRIVATE_KEY_FILE`、`PRIVATE_KEY_PASSWORD` 传入，不要提交到仓库。**这些命令是 README 的复现路径；本次没有执行，不能替它背书构建或安装一定成功。**

### 下一步（尚未开始）

1. 补自动化测试：堆栈解析、trace ID 提取、截断边界、补丁围栏清理、拒绝非 diff 输入、`git apply --check` 失败时不改文件；目前仓库没有测试目录或测试用例。
2. 改进定位精度：从“文件名 + 第一个匹配”升级为更可靠的类 / 模块匹配，并评估多模块同名文件与其他语言栈帧格式的支持。
3. 复查隐私与交互：给“刷新模型”补上清晰提示；评估流式响应、取消请求、Loki 时间窗可配置等是否需要。
4. 再决定发布节奏：MIT License 已生效，仓库还没有 release；是否提交 JetBrains Marketplace、如何签名与准备发布说明，目前未定。

## 11 / 证据清单

以下 Kotlin 路径均位于 `src/main/kotlin/com/example/aidebug/`。核对快照为仓库 HEAD `02d7f55`（2026-12-23）；与上一版 `4a08f5b`（2026-09-18）相比，MIT 提交只改了 `LICENSE.md` 与 `README.md`。

| 核对项 | 位置 / 入口 | 结果 |
|---|---|---|
| 公开仓库 | [GitHub: mario-ai-mrl/ai-debug-assistant](https://github.com/mario-ai-mrl/ai-debug-assistant) | public；本地 HEAD 与 `origin/main` 一致（`02d7f55`） |
| 功能与使用 | `README.md` | 四类上下文、四个 Provider、确认流程、构建命令与 Release 前清单 |
| 授权 | `LICENSE.md` | MIT License（2026.12，提交 `02d7f55`）；README 同步改为 MIT 表述 |
| 隐私 | `PRIVACY.md` | 无自建服务端 / 遥测；仅用户发起并确认后发送；提示词与日志不持久化 |
| 上下文与调用 | `context/StackTraceContextCollector.kt`、`context/TraceIdExtractor.kt`、`context/GitDiffCollector.kt`、`loki/LokiClient.kt`、`ai/AiClient.kt` | 栈帧解析、ID 提取、diff、日志窗口、提示词与字符上限 |
| 确认与密钥 | `ui/DataTransferConsent.kt`、`settings/DebugSettings.kt`、`settings/DebugSettingsConfigurable.kt`、`ai/ModelCatalogClient.kt` | 收集前确认；Password Safe；刷新模型的行为 |
| 补丁 | `ui/PatchPreviewDialog.kt`、`context/PatchApplyService.kt` | 只读预览；二次确认；`git apply --check` 后应用 |
| 自动化测试 / 评测 | 仓库内 | 未提供（无 `src/test`，无 benchmark 数据） |
| Release / Marketplace | GitHub Releases / README | 当前 0 个 release；README 仅写提交前准备，未声称已上架 |

页面写的是这份快照里能核对到的实现与边界；仓库后续如有改动，以当前代码与 `LICENSE.md` 为准。
