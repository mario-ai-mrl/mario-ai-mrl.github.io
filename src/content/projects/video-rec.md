---
title: "VideoRec v0.1：4 路召回、两级超时，以及两轮 1000 QPS 实测"
cardTitle: "VideoRec"
subtitle: "从 MovieLens 1M 到可运行推荐服务：4 路召回、配额融合、规则排序与热门兜底，带原生推荐前台、52 个测试和可复现压测。"
eyebrow: "FLAGSHIP 01 · RECOMMENDATION SYSTEM"
summary: "一个从零实现、单机可运行的短视频推荐 MVP：4 路召回并行、单路 20ms 超时、整体 120ms 截止，失败回退热门 Top200。两轮本机 1000 QPS × 30s 压测 0 错误，P99 12.65 / 6.40 ms——本机单实例短时实测，不是生产 SLA。"
heroMark: "1000 QPS"
order: 1
kind: "recommendation"
theme: "dark"
status: "shipped"
statusLabel: "v0.1 已开源 · MIT · 已上线"
featured: true
draftNote: "v0.1 已开源并上线，代码采用 MIT License。页面数字来自 2026-12-23 的 README 与 docs/RESULTS.md：52 个测试、两轮 1000 QPS × 30s、闭环容量补测与 200 用户回放。均为本机、单实例、非独占环境的短时实测；没有 Redis、MySQL 服务、向量召回、学习排序或 A/B 实验，也不是生产 SLA。"
role: "独立设计与实现：后端、数据、评测、压测与前端"
period: "2026.12 · v0.1 已开源"
readingTime: "约 10 分钟"
stack: ["Java 17", "Spring Boot 3.3", "H2", "Maven", "JUnit 5", "Python", "原生 JS", "Docker"]
metrics:
  - value: "1000 QPS"
    label: "两轮 × 30s 实测"
    note: "0 错误 · P99 12.65 / 6.40 ms · 本机单实例"
  - value: "52/52"
    label: "自动化测试"
    note: "31 单元 + 21 MockMvc 集成"
  - value: "4 路"
    label: "召回"
    note: "hot / itemcf / tag / new · 配额 30/40/20/10"
repo: "https://github.com/mario-ai-mrl/videorec"
demo: "https://mario-videorec.onrender.com/"
highlights:
  - "4 路召回并行：单路 20ms 超时，整体 120ms 截止"
  - "两轮 1000 QPS × 30s：999.9 / 1000.0 QPS，P99 12.65 / 6.40 ms"
  - "H2 + 进程内只读视图；52 个测试；200 用户回放"
  - "原生推荐前台：片单、搜索、详情、模拟播放，以及喜欢/收藏/看完的服务端状态恢复"
  - "Render 在线演示：0.1 CPU 免费实例，闲置休眠、首次访问约 50 秒恢复"
seoDescription: "VideoRec v0.1 是一个已开源的短视频推荐服务：4 路召回并行、20ms/120ms 两级超时、热门 Top200 兜底；52 个测试，两轮本机 1000 QPS × 30s 压测 P99 12.65 / 6.40 ms。"
---

## 01 / 一句话

VideoRec v0.1 是一个从零实现、单机可运行的短视频推荐服务：MovieLens 1M 离线准备 → H2 持久化 → 4 路召回并行 → 配额融合 → 规则排序 → 过滤/打散 → 热门兜底 → 行为上报与请求日志；上面还有一个原生 HTML/CSS/JS 推荐前台。它不是一张架构图：代码、52 个测试、两轮 1000 QPS × 30s 压测和 200 用户回放，都在同一个 MIT 仓库里。

**可运行、可测试、可演示；后端 API + 原生推荐前台，已部署到 Render 免费实例。** 代码与文档见 [mario-ai-mrl/videorec](https://github.com/mario-ai-mrl/videorec)，在线演示见 <https://mario-videorec.onrender.com/>。

## 02 / 背景与目标

推荐系统最容易停在架构图：画出召回、粗排、精排、重排，却没有回答超时之后返回什么、新用户怎么办、P99 到底怎么测。v0.1 挑了一条能完整跑通的最短链路，先让这些边界有可以观测、可以复现的答案。

立项时给的验收线是单机 1000 QPS、P99 < 150ms，不是生产容量承诺。最终在这台开发机上跑了两轮 30 秒的固定速率压测：**999.9 / 1000.0 QPS，P99 12.65 / 6.40 ms，0 错误**。质量证据则只到“行为合理性”这一层：没有离线排序指标、CTR 或 A/B，缺口留在 09 节。

数据来自 MovieLens 1M，加上确定性合成的视频元数据与回放时间线。原始数据集不随仓库分发，`.local/` 输出被忽略；测试用的是独立自造的小夹具。

## 03 / 我的角色与边界

个人项目。我负责数据准备脚本、H2 导入与进程内只读视图、4 路召回与超时编排、配额融合、规则排序、过滤重排、兜底、API、原生推荐前台、测试、压测与文档。

| 范围 | 内容 | 口径 |
|---|---|---|
| 我实现 | 4 路召回、并行与超时、配额融合、规则排序、过滤重排、兜底、API、日志、测试与压测 | 推荐链路本体；没有使用推荐框架 |
| 开源依赖 | Spring Boot 3.3.5、H2 2.2.224、JUnit 5 + MockMvc、Maven；Python 的 numpy / scipy 只用于数据准备 | 框架与库不算自研 |
| 数据 | MovieLens 1M（GroupLens）＋ 确定性合成的元数据 / 时间线 | 数据按原 Usage License，不随仓库分发；代码才是 MIT |
| 已有但不在核心验收 | 原生静态推荐前台（`src/main/resources/static/`）、`deploy` 分支的 Docker 部署包 | 前台只调用已有 API；Docker 用于公网演示，不改变后端核心实现 |
| 未实现 | Redis、MySQL 服务、向量召回、学习排序、A/B、鉴权 | 不在 v0.1 的范围内，也不计入验收 |

**MovieLens 数据不是 MIT。** `main` 不含原始或衍生的 MovieLens 数据文件；`deploy` 分支仅在线演示附带由 MovieLens 1M 生成的 56.9 MB 紧凑 H2 快照（`rec_log` 已清空），仍受原 Usage License 约束，不在 MIT 覆盖范围内。测试夹具是自造的小数据，与 University of Minnesota / GroupLens 无关联，也未获得其背书。

## 04 / 架构：一次请求的完整路径

```text
离线（一次性）                                在线（每个请求）
MovieLens 1M + 合成视频元数据                GET /api/v1/recommend
        │ scripts/prepare_data.py                    │
        ▼                                            ▼
 .local/*.csv + manifest.json            RecommendController → RecommendService
        │ DataBootstrap                             ├─ 用户历史 / 近 7 天已看（查 H2）
        ▼                                            ├─ RecallOrchestrator
 H2 file（MySQL 模式，8 张表）                    │    hot 30% · itemcf 40% · tag 20% · new 10%
 + InMemoryStore（启动时加载）                    │    单路 20ms · 整体 120ms · 线程池 32/2000
        ▲                                            ├─ QuotaFuser → RankingService
        │ POST /api/v1/action/report                 ├─ RerankService → FallbackService
        └─ ActionService 同步写 user_action           └─ rec_log 落 H2 → JSON + channelTrace
```

离线只做一次：`prepare_data.py` 产出用户、视频、行为、相似度、热榜等 CSV 与 `manifest.json`；启动时 `DataBootstrap` 导入 H2（`meta`、`category`、`app_user`、`video`、`user_action`、`rec_log`、`item_similarity`、`hot_video` 共 8 张表），`InMemoryStore` 再把视频元数据、ItemCF 相似度与热榜加载成只读视图。请求路径不查这些表，只在需要时查用户历史和已看。

行为上报同步写 `user_action`，下一次推荐立即读到；每次成功推荐写一条 `rec_log`，带 `requestId`、请求参数、返回 item 与 `channelTrace`。`requestId` 因此能把“上报的行为”和“哪次推荐带来的曝光”对上。

## 05 / 三个关键决策

### 用 H2 + 进程内只读视图，而不是先搭 Redis / MySQL

v0.1 只需要单机可复现：H2 file 负责 8 张表与上报、日志持久化，`InMemoryStore` 在启动时加载视频、ItemCF 相似度、热榜；没有 Redis、MySQL 服务或 Docker。代价也写清楚：只能单实例；`InMemoryStore` 启动后不刷新 ItemCF / 热榜；H2 的 MySQL 模式没在 MySQL 上验证；首次导入 1,000,209 条行为约 13.3 秒。我没有为了让架构图更“生产”先加中间件——先证明离线数据、四路召回、超时与日志能形成闭环；Redis / 分布式缓存留给需要多实例共享的时候。

### 单路 20ms 超时、整体 120ms 截止，超时后兜底而不是重试

4 路召回一次提交到有界线程池（32 线程 / 队列 2000）。单路 20ms 到点只把自己标记为 `timeout`，不拖住其他路；整体 120ms 从提交起算，到点取消剩余任务，进入热门 Top200 兜底并记录 `fallbackReason=overall_timeout`。没有自动重试：尾延迟会放大，用户已经等过一次；v0.1 选择把失败变成可解释的降级结果。`fallback=true` 表示“结果来自兜底”，不是错误；随机抽到没有正反馈历史的用户时会出现。两轮压测中分别是 30 / 30,000 与 7 / 30,000。

### 4 路召回 + 配额与手工权重，不先上向量召回或学习排序

召回只做 hot、itemcf、tag、new 四路，配额 30% / 40% / 20% / 10%，目标池 200 条按最大余数分成 60 / 80 / 40 / 20。融合时跨路按 `videoId` 去重、分数取最高、主来源取最高分，并保留全部来源。排序是可解释的线性公式：`0.60×召回分 + 0.25×热度 + 0.15×新鲜度`。不先做向量召回或 LTR，是因为在合成数据、没有离线评测集的条件下，先把一条能测、能追责的基线跑稳；代价是权重来自设计推导和回放检查，不是学出来的，也没有 CTR。200 用户回放只用来检查渠道占比与多样性是否合理，不当作效果证明。

## 06 / 实现细节

### 四路召回

| 通道 | 配额（目标池 200） | 信号 |
|---|---:|---|
| `hot` | 30% → 60 | 近 7 天行为加权热榜 Top200，按最高分归一化 |
| `itemcf` | 40% → 80 | 最近 ≤20 个正反馈种子；`seedWeight = actionWeight × 0.85^rank`，累加 `seedWeight × similarity`；离线 cosine Top-40，共 80,106 对；去种子后归一化 |
| `tag` | 20% → 40 | 最近 ≤100 条正反馈按 `0.97^rank` 衰减，取 Top5 标签累计偏好分 |
| `new` | 10% → 20 | 近 14 天发布的内容；`0.42×新鲜度 + 0.18×(播放数/最大播放数)`，新鲜度随 14 天窗口线性衰减 |

行为权重：expose 0.1、click 0.5、play 1、finish 2、like 3、favorite 4、share 3；正反馈为 `actionType ≥ 4`。四路都返回自己的 `reason` 与分数，不是硬编码结果。

### 并行、超时与融合

`RecallOrchestrator` 把四路一次提交到同一个执行器，并按 hot → itemcf → tag → new 的顺序消费 `CompletableFuture`；每路独立超时，整体截止后取消剩余任务。`channelTrace` 记录每路的配额、候选数、入选数、耗时、是否超时与状态；测试和压测都能据此定位是哪一路慢、哪一路被截。

`QuotaFuser` 按配额截断后填满目标池，跨路按 `videoId` 去重、分数取最高；主来源取最高分通道，`recallChannels` 列出全部来源。某一路失败或超时不会让配额重新分配——宁可少几条，也不改变配额语义。

### 排序、重排与兜底

`RankingService` 使用手工权重：`finalScore = 0.60×recallScore + 0.25×hotNorm + 0.15×freshness`，其中 `freshness = 0.5^(max(0, now − publishTime) / halfLife)`，半衰期默认 30 天。下架与黑名单先过滤；同分按 `recallScore`、`hotNorm`、`videoId` 决定顺序。

`RerankService` 按固定顺序：近 7 天已看（`actionType 3..7`）→ 标题归一化去重 → 同作者最多 2 条、同类目最多 4 条 → 长度 3 的窗口打散（不同类目且不同作者得 2 分，只差一项得 1 分）→ 截断到 `count`。

兜底用热门 Top200，共四轮：热榜未看 → 其余按播放数（`0.5×playCount/max`）→ 热榜含已看（在 `reason` 里标注已看放宽）→ 其余含已看。触发原因有 `missing_user`、`no_history`、`overall_timeout`、`recall_error`、`filtered_empty`、`internal_error` 六类。

### 接口、表与日志

| 接口 | 说明 |
|---|---|
| `GET /api/v1/recommend` | `userId` 必填；`scene` 为 home / related / search / push；`device` 为 web / ios / android；`count` 默认 20，范围 1–50。返回 `items`、`channelTrace`、`fallback`、`fallbackReason`、`costMs` 等 |
| `POST /api/v1/action/report` | `actionType` 1–7；可带 `rating`、`playDurationSec`、`requestId`。同步写 H2，无幂等，下一次推荐立即读到 |
| `GET /api/v1/rec/logs` | 按 `userId` 查请求日志摘要 |
| `GET /api/v1/health` | 健康检查 |
| `GET /covers/{videoId}.svg` | 站内 SVG 封面 |

响应采用 `non_null`：成功的正常响应不含 `fallbackReason` / `error`，客户端要按字段缺失处理。`count` 可能小于 `requestedCount`（目录不足或兜底可用不足）。`items` 带 `score`、`recallChannel` / `recallChannels`、`reason`；所有结果都来自真实请求链路。

## 07 / 验证：52 个测试与两轮 1000 QPS

### 自动化测试

`mvn test` 为 **52/52 通过**：31 个单元测试 + 21 个 MockMvc 集成测试，0 failed / 0 error / 0 skipped。7 个测试类中，`QuotaFuserTest`（9）覆盖配额与去重，`RecallOrchestratorTest`（6）用可注入的慢 / 异常通道覆盖超时与降级，`RankingServiceTest`（5）与 `RerankServiceTest`（8）覆盖打分与打散，`TitlesTest`（3）覆盖标题归一化，`RecommendApiIntegrationTest`（15）与 `TimeoutFallbackIntegrationTest`（6）走 HTTP。

集成夹具是自造的 30 条视频 / 7 个用户 / 40 条行为 / 110 条相似关系，使用内存 H2 与固定时钟 `2027-01-15T08:00:00Z`，不依赖 `.local/`、MovieLens 或网络。测试还断言了真实语义：上报后下一次推荐立即生效；无历史用户走兜底；`user4` 已看全量时会 `filtered_empty` 并出现已看放宽。

### 压测：数字和条件

环境：Windows 11、Intel Core Ultra 5 225F（10 物理核 / 10 逻辑核）、15.6 GB 内存（开始前可用约 0.6 GB，机器非独占）、JDK 21.0.10；同机 `127.0.0.1` keep-alive、一个服务进程。固定速率两轮各 30 秒、64 并发，先 warmup 8 秒，每轮 30,000 请求。压测过程中 `rec_log` 持续写入。

| 验证 | 配置 | 实测 |
|---|---|---|
| 目标压测 · 第 1 轮 | 1000 QPS · 64 并发 · 30s · seed 20261223 | 999.9 QPS；P99 **12.65 ms**；0 错误；fallback 30 / 30,000（0.100%） |
| 目标压测 · 第 2 轮 | 同上 · seed 20261224 | 1000.0 QPS；P99 **6.40 ms**；0 错误；fallback 7 / 30,000（0.0233%） |
| 闭环容量补测 | 32 并发发满 · 20s · warmup 5s | 2603.2 QPS；P99 51.03 ms；0 错误；52,093 请求；fallback 17（0.0326%） |
| 200 用户回放 | `eval_replay.py --users 200 --seed 42` | 0 错误 / 0 兜底；hot 41.9% / itemcf 26.3% / tag 26.3% / new 5.5% |

- 目标 **1000 QPS、P99 < 150 ms** 两轮均达到（脚本按 `QPS ≥ 990 且 P99 ≤ 150` 判 SLO）。严格按 1000 的硬门槛看，第一轮 999.9 差 0.1 QPS；两轮 P99.9 为 89.97 / 26.89 ms，max 为 479.92 / 45.72 ms，说明本机存在抖动。**这是 localhost、单实例、只测 `GET /api/v1/recommend`（包含同步 H2 `rec_log` 写入）的短时实测，不是生产 SLA。**
- 闭环补测的 51.03 ms 包含排队，不能拿来与 150 ms 的固定速率验收线直接比较，也不是目标压测的替代。
- 200 用户回放另有：平均 7.75 个类目、18.32 个作者；177/200 用户至少命中 1 条正反馈，平均命中 4.36/20；449 个不同视频；同类目最长连续 4 条。它检查链路行为是否合理，**不是 CTR、准确率或排序质量评估**。

## 08 / 演示与使用

**在线演示**：<https://mario-videorec.onrender.com/>（Render 免费实例，Asia/Singapore；闲置约 15 分钟后休眠，首次访问约 50 秒唤醒）。页面可以切换观众 ID、看「这次推荐怎么来的」四路配额与耗时、按类目/片名筛选、查看详情与模拟播放、上报喜欢/收藏/看完并刷新恢复状态；对应 API 与脚本仍可直接调用。免费实例只有 0.1 CPU，部署环境把两处超时放宽为单路 80ms / 整体 250ms（本地基准仍是 20/120ms）；`tag` / `new` 偶发超时会按设计降级，`channelTrace` 会标 `timeout`。容器重启后演示数据恢复初始状态。

本地启动后（默认 `http://127.0.0.1:8080/`）：

```bash
curl "http://127.0.0.1:8080/api/v1/health"
curl "http://127.0.0.1:8080/api/v1/recommend?userId=1&count=5&scene=home&device=web"
curl -X POST "http://127.0.0.1:8080/api/v1/action/report" \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"videoId":2762,"actionType":5,"rating":5,"requestId":"<上一步响应里的 requestId>"}'
curl "http://127.0.0.1:8080/api/v1/rec/logs?userId=1&limit=5"
```

看返回里的三处：`channelTrace` 对应四路召回的配额、候选与超时；`items[]` 的 `score`、`recallChannel`、`reason` 对应融合与解释；`fallback` / `fallbackReason` 说明是否降级。`GET /covers/{videoId}.svg` 提供站内 SVG 封面。完整请求与响应字段见 README 的 API 一节；三份压测原始 JSON 与 200 用户回放 JSON 也都可以直接核对，没有做可视化面板。

## 09 / 局限与边界

- **压测只覆盖一条窄路径**：localhost、单实例、非独占开发机、仅 `GET /api/v1/recommend`（含同步 `rec_log` 写入）、30 秒或 20 秒；未测上报写入与读的混合负载、冷启动、内存 / CPU 曲线、GC、长时间稳定性、跨机网络或多实例。两轮 P99 和 max 的差异说明有抖动，**不构成生产 SLA**。
- **公网演示不是容量环境**：Render Free 只有 0.1 CPU / 512 MB，应用冷启动约 50 秒、闲置约 15 分钟后休眠；空闲后的前几次请求可能看到 1–3 路召回超时并按设计减少配额或回退热门。`deploy` 分支为展示部署放宽了超时（80ms / 250ms），不用于评估本机 20ms / 120ms 目标的达成情况；容器文件系统临时，重启后演示数据恢复初始状态，也没有持久化扩容或高可用。
- **没有上中间件或模型**：没有 Redis / 分布式缓存、MySQL 服务 / 驱动、向量召回、学习排序、在线特征或模型更新。排序权重是手工设定，没有离线 Recall@K / NDCG@K 或 CTR / A/B 结果；200 用户回放只是行为合理性检查。
- **数据与画像有合成成分**：MovieLens 1M 的评分被重排成回放时间线，作者、时长、发布时间、播放数等元数据是确定性合成；不能代表真实业务分布。
- **运行边界**：单实例、单写者；`InMemoryStore` 启动后不刷新 ItemCF / 热榜；启动导入约 13.3 秒；`rec_log` 没有保留策略，持续写入会让 H2 文件增长；没有离线评估、覆盖率报告或 Java 侧 code coverage。
- **接口语义**：`fallback=true` 是“结果来自兜底”而不是错误；`fallback` 请求来自随机抽到的无正反馈用户时是设计内行为。已看过滤只覆盖近 7 天 `actionType 3..7`，更早看过的可能再次出现；兜底第三、四轮会放宽已看并标在 `reason` 里。成功响应里缺失字段就是 null；`count` 可能小于 `requestedCount`。
- **无鉴权、无限流**：任何能访问 8080 的客户端都可以写行为、读日志，只适合本地 demo；上报无幂等，同一 `requestId` 可重复写。`mvn` 冷缓存、其他 JVM / OS 与极端输入也没有系统测试。
- **公网实例没有鉴权**：在线演示同样没有登录、限流或管理后台；任何人都可以调用行为上报和日志接口，因此它只作作品演示，不存真实个人信息。免费实例可能休眠并重置数据；不要把它当作生产服务。

## 10 / 复现与下一步

前置：JDK 17+（本轮实测 21.0.10）、Maven 3.9+、Python 3.9+；只有数据准备需要 `numpy` 与 `scipy`。本地运行不需要 Docker、MySQL、Redis 或环境变量；在线演示的部署步骤在仓库 README「公网部署（Docker，`deploy` 分支）」。

```bash
git clone https://github.com/mario-ai-mrl/videorec.git
cd videorec
python -m pip install numpy scipy
python scripts/prepare_data.py --reference-time 2026-12-23T12:00:00Z
mvn test
mvn -DskipTests package
java -jar target/videorec-0.1.0.jar --videorec.data-dir=.local
```

`prepare_data.py` 默认从 `<workspace>/.tmp-dataset/ml-1m/` 读取数据，并写入被 gitignore 的 `.local/`；仓库不含原始数据。启动时导入 1,000,209 条行为约 13.3 秒，等 `/api/v1/health` 返回 `UP` 后再调用。`mvn test` 不依赖 `.local/` 或 MovieLens。复跑基准：

```bash
python scripts/benchmark.py --base-url http://127.0.0.1:8080 --rate 1000 \
  --concurrency 64 --duration 30 --warmup 8 --users 6040 --seed 20261223 \
  --target-qps 1000 --target-p99-ms 150
python scripts/eval_replay.py --users 200 --seed 42 --data-dir .local
```

下一步先把证据补齐：用 **RecEval** 补 Recall@K / NDCG@K、活跃度分桶与 bootstrap 置信区间，做跨机器复现、长稳与混合读写；这些仍没开工，因此本页不给离线排序数字，也不把 200 用户回放写成质量结论。之后如果有多实例或共享缓存的需求，再评估 Redis、MySQL 8、向量召回、学习排序和 A/B。上游开源贡献目前仍为 0。

## 11 / 证据清单

| 核对项 | 位置 / 入口 | 内容 |
|---|---|---|
| 公开仓库与许可 | [mario-ai-mrl/videorec](https://github.com/mario-ai-mrl/videorec) · `LICENSE` | 代码 MIT（MovieLens 数据按原许可，不随仓库分发） |
| 在线演示 | <https://mario-videorec.onrender.com/> | Render Free（0.1 CPU / 512 MB）上的可交互推荐前台；冷启动约 50 秒，偶发召回超时按设计降级 |
| 功能与边界 | `README.md`「推荐链路 v1」「实现 vs 计划」「已知局限与风险」 | 4 路召回、20ms / 120ms、配额、排序、兜底、未实现项 |
| 实测与条件 | `docs/RESULTS.md`、`docs/benchmarks/*.json`、`docs/replay-200.json` | 两轮 1000 QPS × 30s、闭环补测、200 用户回放、环境与原始分位数 |
| 推荐前台与状态 | `src/main/resources/static/`、`README.md`「前台页面」 | 片单、搜索、详情、模拟播放；喜欢/收藏/看完状态按观众 ID 回填；Headless Edge 联调记录 |
| 自动化测试 | `src/test/java/com/videorec/` | 7 个测试类、52/52（31 单元 + 21 集成） |
| 主要实现 | `src/main/java/com/videorec/{recall,ranking,service,web,data}/` | `RecallOrchestrator`、`QuotaFuser`、`RankingService`、`RerankService`、`FallbackService`、`DataBootstrap` 等 |
| 数据与许可 | `README.md`「数据」、`scripts/prepare_data.py` | MovieLens 1M + 确定性合成元数据 / 时间线；`.local` 不入库 |
| 复现命令 | `README.md`「Quick start」「基准与质量快照」 | prepare_data、mvn test、benchmark、eval_replay |
| 没有提供的证据 | — | 离线 Recall@K / NDCG@K、CTR / A/B、生产容量、MySQL / Redis / 向量 / 学习排序 |

数字来自 2026-12-23 的仓库文档与本机实测记录；代码或文档后续如有改动，以仓库当前 README 与 RESULTS 为准。
