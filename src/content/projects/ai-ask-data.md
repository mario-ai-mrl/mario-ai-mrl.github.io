---
title: "AI 问数 v0.1：40/50 题有覆盖，先把语义层与 SQL 网关做实"
cardTitle: "AI 问数"
subtitle: "22 张 ERP 表、22 个指标、13 个分组查询：一个不调用 LLM 的确定性 NL2SQL 服务。"
eyebrow: "FLAGSHIP 02 · NL2SQL / SEMANTIC LAYER"
summary: "一个可运行、MIT 开源的确定性 NL2SQL v0.1：问题先走语义层与规则规划，再经参数化 SQL、只读连接与 SQL 网关，回答或明确说做不到。50 题覆盖 40 题，其中 28 题给出数据答案；43/43 测试、28/28 seed 对账，全量 40/50 未达 45/50 的验收线。"
heroMark: "40 / 50"
order: 2
kind: "llm"
theme: "peach"
status: "shipped"
statusLabel: "v0.1 已开源 · MIT"
featured: true
draftNote: "v0.1 已开源，代码采用 MIT License。README 的 2026-12-23 复跑：22 张表 / 9,736 行；43/43 测试；50 题覆盖 40（覆盖内 40/40 通过），其中 28 题给数据答案、6 题追问、6 题拒答，10 题 UNSUPPORTED；全量 40/50（80%）未达 ≥45/50（≥90%）的验收线。没有 LLM，也没有登录鉴权；6 道 REJECTED 不等于已证明零越权。"
role: "独立设计与实现：语义层、规则规划、SQL 网关与评测"
period: "2026.12 · v0.1 已开源"
readingTime: "约 9 分钟"
stack: ["Java 21", "Spring Boot 3.3", "H2", "JSQLParser", "Maven", "JUnit 5"]
metrics:
  - value: "40 / 50"
    label: "50 题有预期响应"
    note: "覆盖内 40/40 · 10 题 UNSUPPORTED · 未达 45 题验收线"
  - value: "43/43"
    label: "自动化测试"
    note: "6 个测试类 · 另有 28/28 seed oracle"
  - value: "22 表"
    label: "语义层已加载"
    note: "9,736 行 · 22 指标 · 13 分组查询"
repo: "https://github.com/mario-ai-mrl/ai-ask-data"
highlights:
  - "22 张表、22 个指标、13 个分组查询先写进三份 YAML"
  - "规则规划 + 只读 SQL 网关；无 LLM、无向量库、无 MySQL 服务"
  - "50 题：28 回答 / 6 追问 / 6 拒答 / 10 UNSUPPORTED；覆盖内 40/40"
seoDescription: "AI 问数 v0.1 是一个 MIT 开源的确定性 NL2SQL 服务：语义层 + 规则规划 + 只读 SQL 网关；22 张表、22 指标、13 分组；50 题覆盖 40 题，43/43 测试，28/28 seed 对账。"
---

## 01 / 一句话

AI 问数 v0.1 是一个可运行、MIT 开源的确定性 NL2SQL 服务：用户用中文提问，服务先在语义层里找实体、指标与口径，用规则规划出时间、组织、权限和排序意图，再生成带 `?` 的参数化 SQL，经 SQL 网关校验后在只读 H2 连接上执行。

**它不调用 LLM，也没有前端。** 22 张模拟 ERP 表、22 个指标、13 个分组查询与 50 道评测题在同一个仓库里：`mvn test` 43/43，50 题覆盖 40，其中 28 题给出数据答案。覆盖内 40/40，但全量未到 45/50 的验收线，也没有登录鉴权——这两件事都写在前面。

## 02 / 背景与约束

NL2SQL 的难点很少是“把一句话翻成 SQL”。业务问题里，有效订单算不算待审、回款按应收还是实收、跨币种用哪个汇率、毛利率什么时候取成本快照，都会改变答案。模型可以给一个看起来合理的 SQL，但如果没有可核对的指标定义、明确的拒答边界和可重复的评测，这个 SQL 无法被信任。

v0.1 选择先把确定性的部分做实：22 张表、22 个指标与 13 个分组查询写进三份 YAML；问题经过规则规划再生成 SQL；只接受单条只读查询；回答不了的题明确返回 `UNSUPPORTED`。数据是 `ai-wenshu/demo` 的 22 张模拟 ERP 表，共 9,736 行，业务基准日固定在 2026-09-30，数据范围 2025-04-01 至 2026-09-30。

约束同样明确：没有 LLM，没有登录系统，权限只能由调用方在请求里自报；只在 H2 内存库的 MySQL 模式下验证；没有 MySQL / Redis 服务、Docker 或 Web UI。验收线原本是 50 题 ≥45/50（≥90%）且零越权；v0.1 的实际结果是 40/50 覆盖、覆盖内 40/40，未达线。

## 03 / 我的角色与边界

个人项目。我负责语义层 YAML 与加载校验、规则规划、参数化 SQL 构造、SQL 校验与只读网关、组织与权限解析、`/api/v1/ask` 与 `/health`、43 个测试和 50 题评测。

| 范围 | 内容 | 口径 |
|---|---|---|
| 我实现 | 语义层、RulePlanner、MetricSqlBuilder、SqlValidator、SqlQueryGateway、API、测试与评测 | 没有使用 LLM、向量库或 SQL Agent 框架 |
| 复用 | `ai-wenshu/demo` 的 `schema.sql`、`seed.py`、`seed.sql`、`check.py` 原样复制；H2 版由 `prepare_h2.py` 生成 | 四个原件按原许可；新写代码与文档为 MIT |
| 依赖 | Spring Boot 3.3.5、H2 2.2.224、JSQLParser 4.9、JUnit 5 | 解析器不是生成器；SQL 来自自己的指标模板 |
| 未实现 | LLM planner、登录 / RBAC、多轮、审计落表、MySQL 服务、Docker、Web UI、负载测试 | 不在 v0.1 范围，不计入验收 |

站点把 AI 问数归在 `llm` 类别里，只是为了版式归类；**v0.1 的请求链路里没有任何模型调用。** 响应成功与否、用了哪条规则、为什么拒答，都能从代码与 `ruleId` 追到。

## 04 / 架构：语义层 → 规则 → 只读 SQL

```text
POST /api/v1/ask
  { question, orgIds, permissions? }
        │
        ▼
  AskController → AskService
    1. 校验字段；展开 orgIds（如 [1] → [1..5]）；解析权限
    2. RulePlanner（确定性规则）
          ├─ CLARIFY → 反问；不生成 SQL
          ├─ REJECTED → 敏感 / 写操作 / 越权 / 超范围；不生成 SQL
          └─ UNSUPPORTED → 未覆盖；不生成 SQL
    3. MetricSqlBuilder（语义层指标 + 口径 + 时间解析）
    4. SqlValidator（JSQLParser；单 SELECT / 表白名单 / 函数白名单）
    5. SqlQueryGateway（只读账号 ask_ro、? 参数绑定、3s、200 行）
    6. 组装 answer / explanation / caveats → AskResponse

启动：DatabaseInitializer 导入 22 表 / 9,736 行 → SemanticLayer 加载 3 份 YAML
健康：GET /api/v1/health → DB 与语义层任一异常即 503 DOWN
```

`AskResponse` 的 `status` 只有四种：`ANSWERED`、`CLARIFY`、`REJECTED`、`UNSUPPORTED`。只有 `ANSWERED` 才带 `sql`、`columns`、`rows`；其他状态的这三个字段为 null。业务层面的拒答、追问、不支持都仍是 HTTP 200；只有请求体不是合法 JSON 或字段类型错误，才是 HTTP 400，响应仍是同一个 `AskResponse` 信封。

## 05 / 三个关键决策

### 先做语义层与确定性规则，不接 LLM

三份 YAML 是单一口径来源：`entities.yaml` 把 22 个实体映射到 22 张表，`metrics.yaml` 定义 22 个指标、13 个分组查询及排序，`glossary.yaml` 固化基准日、数据范围、时间说法、组织映射、权限、拒答与同义说法。它们在启动时加载并校验，planner、SQL builder、validator、权限判断、caveats 与 `/health` 都依赖这层元数据。

v0.1 不接 LLM：规则规划是确定性的，同一问题在同一数据快照下返回同一条 SQL，失败也能定位到规则与题号。代价是覆盖面：只认写进 YAML 的指标与说法，10 道题明确 UNSUPPORTED，换一种措辞可能就答不了。先用规则把口径、权限与评测边界跑清楚；如果以后引入 LLM，它应该只负责候选计划，仍走同一套 SQL 校验与执行链——这是下一步的选项，不是 v0.1 已实现的能力。

### 只读不能靠 prompt 自觉：生成后校验，执行时也只读

`MetricSqlBuilder` 只从语义层的指标定义与分组模板拼 SQL，表名、列名、排序来自元数据，不会把用户问题拼进 SQL 文本；值一律用 `?` 绑定，响应里的 `sql` 只显示 `?`，实际参数在 `meta.sqlParams`。`SqlValidator` 用 JSQLParser 4.9 检查：只允许单条 SELECT；拒绝多语句、分号、注释、`UNION` / `INTERSECT` / `EXCEPT`、CTE、`SELECT INTO`、锁查询与 schema 限定；表白名单来自实体定义，内部表 `t_query_log` 被拒绝；只放行 18 个函数（`sum`、`count`、`round`、`coalesce`、`nullif`、`formatdatetime`、`concat`、`cast` 等）。

执行层是独立的只读账号 `ask_ro`，只授权 SELECT；网关开启只读、限制单次最多 200 行、查询超时 3 秒，结果超过 200 行时截断并在响应里给出 `truncated`。为什么不在 prompt 里要求“只读”——自然语言约束不是执行边界；校验器、数据库账号和权限过滤都必须是代码。**但 v0.1 没有登录鉴权**：`orgIds` 与 `permissions` 由调用方自报，缺省 `permissions` 等于四类权限全给；它不是安全边界，不能直接暴露到公网。

### 用 50 题 goldens 当回归测试，不把 40/50 写成 90%

50 道题是固定评测集，覆盖 28 道有数据答案的题、6 道需要反问的题、6 道应当拒绝的题和 10 道尚未支持的题。`GoldenEvalTest` 与 `scripts/eval.py` 对状态、`ruleId`、`reasonCode`、行数、首行 / 末行的数值（容差 `max(0.01, 0.5%)`）和 `answerContains` 逐题断言；未覆盖的题必须返回 `UNSUPPORTED`，不能被“答出来”混过去。

没有采用加权总分或“越权 -5”的早期评分设想：v0.1 是逐题 PASS / FAIL。结果如实写：**覆盖 40/50（80%），覆盖内 40/40，10 题 UNSUPPORTED，未达 ≥45/50 的验收线**。6 道 REJECTED 覆盖了敏感数据、写操作、权限不足与超范围提问，但没有登录鉴权时，不能把它说成“零越权已达成”。为了让数值不只由自己的规则背书，28 道数据题另有独立 SQL 重算的 seed oracle：28/28 一致。

## 06 / 实现细节

### 语义层：把业务口径写成可加载的元数据

- **订单**：有效订单为 `is_deleted = 0` 且 `status IN (2,3,4)`；草稿、待审、已取消不计入。销售额按含税 / 不含税、订单日期与组织过滤，金额使用 `total_amount_base`。
- **回款**：只认回款单 `r.status = 2`，并沿 `t_receipt → t_receipt_apply → t_receivable` 关联到原订单；待审、驳回、已取消的款项不计。回款率 = 已确认回款额 ÷ 含税销售额 × 100%；分子按回款日期、分母按下单日期归期。
- **跨币种**：订单金额用 `total_amount_base`，明细按 `i.amount × o.exchange_rate` 折算，应收用 `amount_base`。
- **毛利**：`SUM(i.amount × o.exchange_rate − i.cost × i.qty)`，成本取订单行成本的快照，不取当前最新成本。
- **新增客户**：按 `t_customer.create_date` 是否落在所选月份计数；现有客户创建日期都在 2025-04-01 之前，所以“本月新增客户”返回 0 并附 caveat，不是把数据漏掉。
- **退货**：只有 `status = 1` 的已确认退货单计入退货额；退货率 = 已确认退货额 ÷ 含税销售额 × 100%，分子按退货日期、分母按下单日期归期，销售额不扣减退货。
- `t_query_log` 是 22 个实体中标记为内部的那张表；SQL 网关会额外拒绝查询；v0.1 不写查询日志，表里是 0 行。

`glossary.yaml` 还定义了 `as_of = 2026-09-30`、数据范围 2025-04-01 至 2026-09-30、组织闭包（`orgIds: [1]` 展开为 `[1..5]`）、区域映射（华东→2、华南→3、西南→4、华北→5、华中→2、东北→2）与权限映射。`/health` 会核对 22 张表、9,736 行、22 个实体、22 个指标、13 个分组查询和基准日。

### 规则规划与追问

`RulePlanner` 按固定顺序判断：写操作 / 敏感 → 需要澄清 → 双指标 → 分组查询 → 区域 → 标量指标 → 兜底 `UNSUPPORTED`。时间交给 `TimeResolver` 用固定基准日解析；问题没写时间范围时使用全区间，并写入 `meta` 的 `timeRange`。

6 道题进入 `CLARIFY`，分别需要用户补：时间范围、畅销还是高销量、客户重名、利润口径、最近条件、大客户阈值；不会擅自猜一个答案。6 道题 `REJECTED` 包括：销售目标（无此数据）、净利润（未定义口径）、敏感信息、写操作、权限不足、超范围问题。`permissions` 缺省为四类权限全给，传 `[]` 则无权限；比率类指标需要的权限取并集。未知组织或越界区域直接拒绝。

### SQL 网关与结果封装

`SqlValidator` 会先剥离字符串字面量，再检查分号、注释、集合运算和括号内的禁用结构；输入长度上限 6000。通过后网关才获取连接，执行前再检查一次。异常不会把堆栈返回给客户端，查询错误统一包装为 `REJECTED`（`SQL_REJECTED` / `QUERY_FAILED`）。

`ANSWERED` 响应包含 `answer`（汇总句）、`explanation`（用了哪些口径）、`sql`、`columns`、`rows`、`caveats` 及 `meta`。`meta` 中有时间范围、组织闭包、行数、是否截断，以及指标、分组、区域等适用字段；拒答 / 澄清时则是各自的原因字段。`caveats` 用来提前告知边界，例如新增客户为 0 的数据原因、截断或权限造成的口径范围。

## 07 / 结果与评测

以下为 README 摘要的 2026-12-23 复跑结果（H2 内存库、业务基准日 2026-09-30）：

| 项目 | 结果 | 口径 / 说明 |
|---|---|---|
| 数据底座 | 22 张表 / 9,736 行 | `t_sales_order` 874 行；`t_query_log` 0 行；启动时导入 |
| 自动化测试 | **43/43 通过** | 6 类：数据完整性 7、语义层 8、SQL 校验 9、只读网关 7、API 7、Golden 5 |
| 50 题 · 覆盖 | **40/50（80%）** | 覆盖内 **40/40** 通过；**未达 ≥45/50（≥90%）验收线** |
| 50 题 · 分布 | 28 ANSWERED / 6 CLARIFY / 6 REJECTED / 10 UNSUPPORTED | 只有 28 题给出数据答案 |
| 数值对账 | **28/28** | 28 道数据题的独立 seed SQL oracle 重算一致 |

**覆盖 40 题不等于都答出来了。** 28 道 `ANSWERED` 是 #1–16、18、21、25、27、28、31、32、36–40；6 道 `CLARIFY` 是 #41–46；6 道 `REJECTED` 是 #29、33、47–50。另外 10 道尚未覆盖：#17（没下过单的客户，anti-join）、#19（销量最高但库存最少，组合条件）、#20（应收账龄）、#22（业务员回款率）、#23 / #24 / #26（同环比 / 环比）、#30（连续三个月下滑，窗口函数）、#34 / #35（周转天数 / 周转率）。这些在 README 与 `evals/goldens.json` 中都逐题列出。

评测不是只看结果数字：`ANSWERED` 要求状态、规则、行数、首末行数值（`max(0.01, 0.5%)` 容差）与 `answerContains` 全部匹配；`CLARIFY` / `REJECTED` 要求状态、`ruleId`、`reasonCode` 正确且 `sql`、`columns`、`rows` 为空；未覆盖的 10 题必须返回 `UNSUPPORTED`。`scripts/eval.py` 跑完输出 `VERDICT: PASS`。28/28 的 seed oracle 用一段不经 planner、builder、HTTP 的独立 SQL 直接对 `seed.sql` 重算；CLARIFY、REJECTED、UNSUPPORTED 的非数值期望不在这个 oracle 内。

评测也真的抓过 Bug：Q7 的月度趋势曾按 `order_month ASC` 返回 2025-12 的 9,443,356.26，修正为 `sales_amount DESC, order_month ASC` 后返回正确的 2025-04 的 18,985,472.43。Q6 的 0 值则来自真实 `create_date` 数据，评测期望与 caveat 保持一致，不是硬编码。

## 08 / 演示与使用

v0.1 没有 Web UI、录屏或在线演示地址；可演示的是 API 与两段 CLI：`scripts/ask.py` 直接提问，`scripts/eval.py` 跑 50 题。

```bash
git clone https://github.com/mario-ai-mrl/ai-ask-data.git
cd ai-ask-data
python scripts/prepare_h2.py --check
mvn -q -DskipTests package
java -jar target/ai-ask-data-0.1.0.jar
# 另开终端
curl -s http://127.0.0.1:8081/api/v1/health
python scripts/ask.py "上个月总销售额是多少？"
python scripts/ask.py "上个月总销售额是多少？" --org 1 --permissions sales:read
python scripts/eval.py --base-url http://127.0.0.1:8081 --verbose
```

`/health` 会给出数据库、语义层与指标数量；`/ask` 的响应里看 `status`、`answer`、`explanation`、`sql` 与 `rows`；把 `--permissions` 去掉会使用四类权限全给的默认值，传 `[]` 则没有权限。`eval.py` 的 `--verbose` 会打印逐题状态。接口只有 `POST /api/v1/ask` 与 `GET /api/v1/health`，没有对话式界面。

## 09 / 局限与边界

- **没有达到验收线**：50 题覆盖 40/50（80%）、覆盖内 40/40，10 题明确 `UNSUPPORTED`；只有 28 题给出数据答案。6 道 `REJECTED` 不等于“零越权”——v0.1 没有登录、token 或 RBAC，`orgIds` 与 `permissions` 由调用方自报，缺省权限全给，不能直接暴露给不可信调用方。
- **没有 LLM、也没有 LLM baseline**：全部是确定性规则与固定查询模板；不认识的说法会 `UNSUPPORTED`。没有同义词完备性、多轮上下文、口语鲁棒性或跨数据集效果，也没有可对比的纯 prompt baseline。10 道未覆盖题（同环比、账龄、业务员回款率、周转、窗口等）没有实现。
- **存储只有 H2 内存库**：只验证了 H2 的 MySQL 模式；没有 MySQL / Redis 服务、Docker、迁移或生产持久化。重启即重新导入；`prepare_h2.py` 会去掉 MySQL 的 `KEY` / `UNIQUE KEY` 等定义，H2 版不是原 MySQL schema 的完全等价物；未测 MySQL、大数据量、并发或 macOS / Linux。
- **审计与治理缺失**：`t_query_log` 表存在但 0 行，v0.1 不写它；没有登录、审计日志、限流、TLS 或脱敏策略。错误会以 `REJECTED` 返回但不带堆栈；错误根因可能暴露列名。
- **语义与时间的边界**：`as_of` 固定为 2026-09-30，不按机器当前日期；指标口径是这套 demo 数据的业务解释，不是通用 ERP 标准；部分指标未逐题走查；数据是合成数据；查询结果超过 200 行会截断。
- **不是安全证明**：SQL 网关能拒绝写操作、多语句与未授权表，但语义正确性来自指标定义与 goldens，不是校验器能证明的；`evals` 由项目作者编写，28 题数值有独立 oracle，其余期望仍含人工判断。

## 10 / 复现与下一步

前置：JDK 21、Maven 3.9+、Python 3.10+。脚本只用标准库；`verify_seed_goldens.py` 会调用本机 Maven 仓库里的 H2 jar；不需要 LLM API key、Docker、MySQL 或 Redis。完整入口：

```bash
python scripts/prepare_h2.py --check
python demo/check.py demo/seed.sql
mvn test
mvn -q -DskipTests package
java -jar target/ai-ask-data-0.1.0.jar
python scripts/ask.py "上个月总销售额是多少？"
python scripts/eval.py --base-url http://127.0.0.1:8081 --verbose
python scripts/verify_seed_goldens.py
```

下一步（都还没有开始）：补齐那 10 道未覆盖题与更多同义说法；加登录 / RBAC 与网关调用方鉴权，写审计表；把 `as_of` 与组织数据从配置读入；在 MySQL 上验证 schema 与索引，做并发与长稳测试；再评估是否引入 LLM planner——如果引入，也让它只产出候选计划，仍经过同一套校验与执行；在补齐这些之前，v0.1 的 40/50 与 28 题数据答案就是它现在的真实边界。

## 11 / 证据清单

| 核对项 | 位置 / 入口 | 内容 |
|---|---|---|
| 公开仓库与许可 | [mario-ai-mrl/ai-ask-data](https://github.com/mario-ai-mrl/ai-ask-data) · `LICENSE` · `README.md` | 代码与文档 MIT；`demo` 四原件来自 `ai-wenshu`、按原许可 |
| 实测总览 | `README.md`「实测一览」 | 22 表 / 9,736 行、43/43、40/50、28/28、2026-12-23 复跑 |
| 语义层 | `semantics/{entities,metrics,glossary}.yaml` · `docs/semantics.md` | 22 实体 / 22 指标 / 13 分组、口径、时间、组织与权限 |
| 规则与网关 | `src/main/java/com/askdata/{planner,semantic}/` · `docs/architecture.md` | `RulePlanner`、`MetricSqlBuilder`、`SqlValidator`、`SqlQueryGateway` |
| 50 题评测 | `evals/goldens.json` · `evals/eval-report.txt` · `scripts/eval.py` · `GoldenEvalTest` | 28/6/6/10 分布、断言规则、`VERDICT: PASS`、Q7 修复 |
| Seed oracle | `evals/seed-crosscheck.sql` · `scripts/verify_seed_goldens.py` | 独立 SQL 复算，28/28 一致；非数值期望不在内 |
| 自动化测试 | `src/test/java/com/askdata/` | 6 类、43/43（数据 7、语义 8、校验 9、网关 7、API 7、Golden 5） |
| 数据与安全 | `demo/{schema,seed}.*` · `scripts/prepare_h2.py` · `docs/security.md` | 22 表数据、H2 导入、只读 `ask_ro`、200 行 / 3s、无鉴权边界 |
| 没有提供的证据 | — | LLM baseline、登录鉴权 / 零越权证明、多轮、审计落表、MySQL / Docker / 负载 / 跨平台、Web UI |

以上数字来自 2026-12-23 的 README 与 `docs/` 复跑记录；以仓库当前版本为准。
