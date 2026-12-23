---
title: "150ms 的预算，最后跑出了什么？"
description: "VideoRec v0.1 的实现复盘：4 路召回并行、单路 20ms 超时、整体 120ms 兜底；两轮 1000 QPS × 30s 的 P99 是 12.65 / 6.40 ms，但这不是生产 SLA。"
date: 2026-12-18
updated: 2026-12-23
series: "工程复盘 · VideoRec"
readingTime: "约 6 分钟"
relatedProject: "video-rec"
---

> 这篇文章最初写于 12 月 18 日，当时 VideoRec 还只有设计。2026-12-23，v0.1 已经开源：我把正文按实现与实测重写，目标、跑出来的数字和没有验证的部分分别写。

“P99 压到 150ms”是一个目标，不是方案。v0.1 最终没有照着早期设想的完整架构去建，而是把一条能跑、能测、能解释的最短链路先做出来：**4 路召回并行、单路 20ms 超时、整体 120ms 截止、热门 Top200 兜底**，外加进程内只读视图与 H2 请求日志。

## 目标：单机 1000 QPS、P99 < 150ms

这是 v0.1 给自己定的验收线，不是线上容量承诺。要让它可证伪，至少得写清负载、机器、预热、时长和数据规模。实际压测用固定速率 1000 QPS、64 并发、30 秒、warmup 8 秒，每轮 30,000 个 `GET /api/v1/recommend` 请求，两轮分别用 seed 20261223 与 20261224。

结果：第一轮 999.9 QPS、P99 12.65 ms、0 错误；第二轮 1000.0 QPS、P99 6.40 ms、0 错误。脚本的判定是 `QPS ≥ 990 且 P99 ≤ 150` 两轮都过；严格按 1000 的硬门槛看，第一轮差 0.1 QPS。两轮 P99.9 分别是 89.97 与 26.89 ms，max 是 479.92 与 45.72 ms——同机、非独占环境下，尾延迟本来就会抖。

## 实际链路：4 路并行，两级超时

`RecallOrchestrator` 把 hot、itemcf、tag、new 四路一次提交到有界线程池（32 线程 / 队列 2000），再按 hot → itemcf → tag → new 的顺序消费。**单路 20ms** 到点只把该路标记为 `timeout`，不拖住其余路；**整体 120ms** 从提交起算，到点取消剩余任务，走热门 Top200 兜底，并记 `fallbackReason=overall_timeout`。每路的配额、候选数、入选数、耗时与状态都进 `channelTrace`，所以“慢在哪一路”不是靠猜。

四路是：hot（近 7 天加权热榜 Top200）、itemcf（最近 20 个正反馈种子 + 离线 cosine 相似度）、tag（最近 100 条正反馈的标签偏好）、new（14 天内发布的视频）。目标池 200 条，按 **热门 30% / ItemCF 40% / 标签 20% / 新内容 10%** 用最大余数分成 60 / 80 / 40 / 20。融合时跨路按 `videoId` 去重、分数取最高、保留全部来源；某一路失败不重新分配配额——宁可少几条，也不悄悄改变配额语义。

## 为什么不重试

一条召回路超时后，v0.1 不自动重试：重试会把一次慢请求变成两次，延迟预算经不起尾部放大；何况用户已经等过一轮。也不抛错：`fallback=true` 是一个正常的降级结果，用热门榜保住结果，同时把原因写进响应与日志。两轮压测里的 fallback 分别出现 30 / 30,000 与 7 / 30,000 次；一部分来自随机抽到没有正反馈历史的用户，`fallback` 不等于错误。

## 排序与兜底：够用的 v1

排序是一个能解释的线性公式：`finalScore = 0.60×recallScore + 0.25×hotNorm + 0.15×freshness`，其中 `freshness = 0.5^(max(0, now − publishTime) / 30 天)`。先过滤下架与黑名单，再按分数排序；重排做近 7 天已看过滤、标题归一化去重、同作者最多 2 条、同类目最多 4 条，以及长度 3 的窗口打散，最后截断到 `count`。兜底用热门 Top200，四轮放宽：热榜未看 → 其余按播放数 → 热榜含已看 → 其余含已看，后两轮会在 `reason` 里标出“已看放宽”。

这套 v1 的权重是手工设定的，不是学出来的，也没有离线召回指标。200 用户回放里，4 路的占比是 hot 41.9% / itemcf 26.3% / tag 26.3% / new 5.5%，177/200 用户至少碰到 1 条正反馈，平均命中 4.36/20，同类目最长连续 4 条。**这只是检查链路行为是否合理，不是 CTR、准确率或排序质量。**

## 哪些设计留下了，哪些被放弃

| 早期设想 | v0.1 实际 | 原因 |
|---|---|---|
| Redis 热门榜、独立 MySQL | H2 file + 启动时加载的 `InMemoryStore` | 单机可复现优先；先不要 Redis / MySQL 服务与 Docker |
| 5 路召回（含向量） | 4 路，向量与更多通道未实现 | 先把可解释的召回基线跑稳；没有离线评测前，向量只是多一个不可验证的通道 |
| 40 / 50 / 20 / 40 的分段预算 | 单路 20ms + 整体 120ms + 热门兜底 | 实现与观测更直接；单路、整体两级超时都能写测试 |
| JMeter 1000 并发跑 5 分钟 | Python benchmark：1000 QPS × 30s、64 并发；另做 32 并发闭环补测 | 固定速率更接近“单机 1000 QPS”的目标；但要压出容量，还得看闭环与更长时间 |
| LR / LTR 与 A/B | 未实现 | 没有真实流量与离线标注；先把规则排序、已看过滤与打散做对 |
| Redis 命中率 > 95% | 没有这项指标 | 没有用 Redis，不写一个不存在的指标 |

闭环补测（32 并发发满、20 秒、warmup 5 秒）是 2,603.2 QPS、P99 51.03 ms、0 错误、52,093 个请求。它包含排队，和“固定速率 1000 QPS”的验收不是同一种实验，不能把 51.03 与 150 直接比较，也没有继续探更高并发。

## 哪些还没有被证明

- 两轮 30 秒是**同机、localhost、单实例、非独占**的短时测试；只测了 `GET /api/v1/recommend`（包含同步 H2 `rec_log` 写入）。没有测上报写入与读的混合负载、冷启动、内存 / CPU / GC、长时间稳定性、跨机网络或多实例；**不构成生产 SLA**。
- 数据是 MovieLens 1M 加确定性合成的元数据与时间线；没有真实业务分布、AB、CTR、离线 Recall@K / NDCG@K；200 用户回放不是质量结论。
- 单实例、单写者；`InMemoryStore` 启动后不刷新 ItemCF / 热榜；首次导入 1,000,209 条行为约 13.3 秒；`rec_log` 没有保留策略。
- 已看过滤只覆盖近 7 天 `actionType 3..7`；更早看过的可能再次出现；兜底第三、四轮会放宽已看；`count` 可能小于 `requestedCount`。

下一步是先把**离线评测**做出来：RecEval 计划补 Recall@K / NDCG@K、活跃度分桶与 bootstrap 置信区间，但还没写。之后再做跨机器、长稳与混合读写；Redis、MySQL 8、向量召回、学习排序和 A/B 要在有明确需求与评测口径时再上。

## 怎么自己看到这些数字

```bash
git clone https://github.com/mario-ai-mrl/videorec.git
cd videorec
python -m pip install numpy scipy
python scripts/prepare_data.py --reference-time 2026-12-23T12:00:00Z
mvn test
mvn -DskipTests package
java -jar target/videorec-0.1.0.jar --videorec.data-dir=.local
```

然后另开终端：`python scripts/benchmark.py --base-url http://127.0.0.1:8080 --rate 1000 --concurrency 64 --duration 30 --warmup 8 --users 6040 --seed 20261223 --target-qps 1000 --target-p99-ms 150`，以及 `python scripts/eval_replay.py --users 200 --seed 42 --data-dir .local`。原始输出在仓库 `docs/benchmarks/` 与 `docs/replay-200.json`；测试夹具不依赖 MovieLens 或 `.local/`。

**150ms 是预算，12.65 / 6.40 ms 是这两轮在特定条件下的结果；把条件写全，比只留下一个漂亮的数字更有用。**
