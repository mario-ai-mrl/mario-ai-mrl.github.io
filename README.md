# 马睿隆（Mario）· 个人作品集

面向 **AI 应用 / Java 后端 / 全栈** 岗位的中文个人作品集。Astro 7 静态站，内容由 Markdown 与 TypeScript 数据驱动；构建产物 `dist/` 是纯静态文件。网站部署在 **GitHub Pages**：0 服务器、0 数据库、0 API Key、0 统计脚本、0 外部字体，不设表单或 Cookie。

**线上地址：** <https://mario-ai-mrl.github.io/>  
**公开仓库：** <https://github.com/mario-ai-mrl/mario-ai-mrl.github.io>

**当前状态（2026-12-29 更新）：** 公开版 **v1.1**，`SITE.draft = false`。**三个 AI 项目均已以 MIT License 开源**：AI Debug Assistant、VideoRec v0.1、AI 问数 v0.1；自动化测试 **0 / 52 / 43**（按此顺序），上游 PR **0** 个。v1.1 已上线：`e5795b8` 经 run 51325495031 成功部署，线上严格 QA 0 errors / 0 warnings；发布记录见「部署记录」。2026-12-29 新增 VideoRec 在线演示：<https://mario-videorec.onrender.com/>（Render 免费实例；冷启动约 50 秒，偶发召回超时按设计降级）。

## 2026-12-29 更新

- VideoRec 增加原生推荐前台并部署到 Render 免费实例：<https://mario-videorec.onrender.com/>（0.1 CPU / 512 MB，闲置约 15 分钟后休眠，首次访问约 50 秒唤醒；部署环境把召回超时放宽为单路 80ms / 整体 250ms，本地基准仍为 20/120ms）。
- VideoRec 案例页补上线状态、演示入口、前台说明与公开许可边界；测试数更新为 **52/52**（31 单元 + 21 MockMvc 集成）。

## v1.1 更新（2026-12-23）

- **三项目状态翻新**：VideoRec v0.1 与 AI 问数 v0.1 已开源（MIT）；AI Debug Assistant 于 2026.12 改用 MIT（`02d7f55`）。首页、项目、开源贡献、关于、简历、联系、404 与文章中的状态、数字和措辞同步为真实进度。
- **数字统一**：VideoRec **52/52** 测试、两轮 1000 QPS × 30s 实测；AI 问数 **43/43** 测试、50 题覆盖 **40/50**（**未达 ≥45/50** 验收线）；AI Debug Assistant **0** 自动化测试、**0** 量化评测；**0** 上游 PR。
- **脱敏与真实渠道**：工作经历保留 3 段，公司名 / 项目名用行业代称、业绩数字保留简历口径；联系页改为真实 GitHub（`mario-ai-mrl`）与邮箱（`774328384@qq.com`），不显示手机号；原 P0 待确认清单改为 3 条公开说明。
- **交付面**：`robots.txt` 在 `SITE.draft = false` 时 `Allow: /` 并声明 Sitemap；7 张必选截图全部重拍（另新增 2 张项目首屏），README 同步。
- **历史**：v1.0（2026-12-23 18:04 首次上线）是上一个公开版本，已被本版取代；其线上部署记录仍保留在「部署记录」中。

## 这个站现在有什么

- **3 个项目案例**：AI Debug Assistant、VideoRec v0.1、AI 问数 v0.1；每页都分开写目标、验收线、实测与未实现范围。
- **4 篇文章**：
  - `/writing/confirm-send-and-apply/` —《先确认发送，再确认应用：AI Debug Assistant 的边界设计》
  - `/writing/evidence-over-demo/` —《作品集里最贵的不是项目，是能复核的证据》
  - `/writing/latency-budget/` —《150ms 的预算，最后跑出了什么？》
  - `/writing/semantic-layer-first/` —《NL2SQL 的第一道防线，不是 prompt》
- **完整个人材料**：关于页（3 段工作经历、7 个项目、技能与教育、3 条公开说明）、一页 A4 可打印简历、真实邮箱与 GitHub 联系页。
- **开源贡献页**：3 个 MIT 仓库的已发生事实、许可证边界、发布标准、上游目标与贡献阶梯（`#roadmap` / `#license` / `#standards` / `#upstream`）。
- **工程细节**：响应式排版、移动菜单、复制按钮、自定义 404、robots、sitemap、OG / favicon / touch icon、GitHub Actions 自动部署、headless 浏览器 QA。

> **脱敏说明**：工作经历为 3 段行业代称（某互联网平台公司、某企业软件服务公司、某音乐教育科技公司），项目经历保留 3 个开源项目和 4 个脱敏项目（某宠物电商小程序、某酒水零售微商城、某研学旅游小程序、某音乐教育 App）。业绩数字保留简历原始口径，不再与可识别主体关联；不放客户截图。手机号、年龄、性别、证件照不公开。

## 三个开源项目与真实边界

| 项目 | 当前真实状态 | 能核验什么 |
|---|---|---|
| **AI Debug Assistant** | **MIT 开源**。2026.09 公开源码，2026.12 改用 MIT License（`02d7f55`）；构建版本 `0.1.0`，但无 tag / release、无自动化测试、无量化评测，也未上架 Marketplace | [仓库](https://github.com/mario-ai-mrl/ai-debug-assistant)、[LICENSE](https://github.com/mario-ai-mrl/ai-debug-assistant/blob/main/LICENSE.md)、[案例页](https://mario-ai-mrl.github.io/projects/ai-debug-assistant/)；`4 类`上下文、`4 家`模型后端、`0` 自建服务端 |
| **VideoRec** | **v0.1 已开源 · MIT · 已上线**（2026.12） | [仓库](https://github.com/mario-ai-mrl/videorec)、[案例页](https://mario-ai-mrl.github.io/projects/video-rec/)、[在线演示](https://mario-videorec.onrender.com/)；4 路召回并行 + 配额融合 + 规则排序 + 过滤重排 + 热门兜底；**52/52** 测试（31 单元 + 21 MockMvc 集成）；两轮 **1000 QPS × 30s** 本机压测 0 错误，P99 12.65 / 6.40 ms，32 并发闭环 2603.2 QPS；无 Redis / MySQL 服务 / 向量召回 / 学习排序 / A/B / 离线评测，**本机单实例短时实测，不是生产 SLA**；Render 免费实例见案例页部署说明 |
| **AI 问数** | **v0.1 已开源 · MIT**（2026.12） | [仓库](https://github.com/mario-ai-mrl/ai-ask-data)、[案例页](https://mario-ai-mrl.github.io/projects/ai-ask-data/)；语义层 + 确定性规则规划 + 参数化只读 SQL + H2；22 表 / 9,736 行 / 22 指标 / 13 分组查询；50 题覆盖 **40/50**（覆盖内 40/40，10 题 UNSUPPORTED，28 题给出数据答案）；**43/43** 测试 + 28/28 seed oracle；**未达 ≥45/50 验收线**；不调用 LLM，无登录鉴权 / 多轮 |

**成熟度并不相同**：VideoRec 与 AI 问数明确是 v0.1；AI Debug Assistant 的构建版本是 `0.1.0`，但当前没有 release / tag、没有自动化测试与量化评测，仓库 README 也没有称它为 v0.1。页面已按这个口径写：三个项目都已 MIT 开源，其中两个（VideoRec、AI 问数）已有可运行的 v0.1；本文按仓库事实区分，不把它写成与另两项同等成熟度的发布版。

**开源进度**：当前 **0 个上游 PR**。下一步（`EVIDENCE_CHAIN` 全部 `planned`、`BUILD_LOG` 标为「待排期」，均未开始，不写成已完成）：

- 从两个 v0.1 拆 `SafeSQL Guard`（SQL AST 校验、组织隔离与越权测试集）与 `RecEval`（Recall@K / NDCG@K、活跃度分桶、bootstrap 置信区间）；
- 把 VideoRec 的固定 seed MovieLens 1M 复现补成跨机器、长稳、混合读写的 public benchmark 2.0；
- 围绕真实问题向 Spring AI、LangChain4j、RecBole 提交 2–3 个有测试的小 PR。

## 预览截图

截图来自 2026-12-23 的 v1.1 构建（`SITE.draft = false`，不含草稿提示条）。文件在 `docs/screenshots/`，不参与构建。

| 首页首屏 · 桌面（1440×900） | 首页首屏 · 手机（375×812） |
|:---:|:---:|
| [![首页桌面首屏：马睿隆 / Mario，标题“三个 AI 项目，都已 MIT 开源”，右侧 AI Debug Assistant 的 4 类上下文卡与 GitHub / License 链接](docs/screenshots/home-desktop.png)](docs/screenshots/home-desktop.png) | [![首页手机首屏：三个 AI 项目都已 MIT 开源、7 年+ Java 后端简介与三个 CTA](docs/screenshots/home-mobile.png)](docs/screenshots/home-mobile.png) |

| 项目列表 · 桌面整页（1440×4901） | AI Debug Assistant 案例 · 首屏（1440×900） |
|:---:|:---:|
| [![项目列表整页：AI Debug Assistant、VideoRec v0.1、AI 问数 v0.1 三张项目卡与下一步路线](docs/screenshots/projects-desktop.png)](docs/screenshots/projects-desktop.png) | [![AI Debug Assistant 案例首屏：MIT 开源徽标、排障上下文标题与项目档案](docs/screenshots/project-ai-debug.png)](docs/screenshots/project-ai-debug.png) |

| VideoRec 案例 · 首屏（1440×900） | AI 问数案例 · 首屏（1440×900） |
|:---:|:---:|
| [![VideoRec v0.1 案例首屏：4 路召回、两轮 1000 QPS 实测与 52/52 测试](docs/screenshots/project-video-rec.png)](docs/screenshots/project-video-rec.png) | [![AI 问数 v0.1 案例首屏：40/50 题覆盖、43/43 测试、22 表 9,736 行](docs/screenshots/project-ai-ask-data.png)](docs/screenshots/project-ai-ask-data.png) |

| 关于页 · 首屏（1440×900） | 联系页 · 桌面整页（1440×3581） |
|:---:|:---:|
| [![关于页首屏：把系统落地，把数字说清；PROFILE CARD 与当前状态](docs/screenshots/about-desktop.png)](docs/screenshots/about-desktop.png) | [![联系页整页：GitHub 与邮箱两个真实渠道、招聘开场模板、公开说明与三条隐私约定](docs/screenshots/contact-desktop.png)](docs/screenshots/contact-desktop.png) |

| 一页简历 · A4 打印预览（1240×1754） | 首页 OG 分享图（1200×630） |
|:---:|:---:|
| [![简历 A4 单页打印预览：三个开源项目、三段脱敏工作经历、技能与教育](docs/screenshots/resume-print.png)](docs/screenshots/resume-print.png) | [![首页 OG 分享图：马睿隆 · 三个 AI 项目都已 MIT 开源](public/og.png)](public/og.png) |

## 本地运行

在 **`personal-website/`** 目录下执行：

```powershell
cd personal-website

npm install              # 首次安装；CI 使用 npm ci
npm run dev              # 本地开发服务器
npm run build            # 构建 dist/
npm run preview          # 预览 dist/，默认 http://localhost:4321
npm run check            # Astro / TypeScript / 内容校验
npm run assets           # 重新生成 public/og.png 与 apple-touch-icon.png（需本机 Edge/Chrome）
npm run qa               # headless 浏览器 QA（检查 dist/）
```

- Node 需满足 `engines.node >= 22.19.0`；`.nvmrc` 与 CI 使用 Node 24。
- 依赖：`astro ^7.5.3`；开发依赖 `@astrojs/check`、`playwright-core`、`typescript`。没有 UI 框架。
- `npm run preview` 需要先 `npm run build`。`npm run qa` 默认在 `dist/` 上起临时静态服务器；`npm run qa -- --url http://localhost:4321` 可检查已运行的 preview。
- `dist/`、`.astro/`、`node_modules/`、`content-drafts/`、`.resume-tmp/`、`.qa/`、`PLAN.md`、`.env*` 已在 `.gitignore` 中。

### 验证（2026-12-23，v1.1 工作树）

| 检查 | 结果 |
|---|---|
| `npm run check` | **0 errors、0 warnings、4 hints**：3 个 Zod `.url()` 弃用提示（`src/content.config.ts:32–34`）与 1 个 `document.execCommand` 弃用提示（`src/pages/contact.astro:206`）；无类型错误 |
| `npm run build` | 成功；**15 page(s) built in 1.55s**（14 条内容路由 + `404.html`），另生成 `robots.txt`、`sitemap.xml` |
| `npm run qa -- --strict` | **通过：0 errors、0 warnings**（15 页；期望路由 14 个 + `/404.html`；520 条内部链接；17 个同源资源 / URL；8 个外链未请求；sitemap 14 条全部匹配） |
| `npm run qa -- --external` | 通过：0 errors；warnings 全部是 Node fetch 访问 GitHub 的网络超时 / fetch failed（两次运行分别为 3 条、8 条），不是死链。另用直接 HTTP HEAD 复核 8/8 个外链均 200（三仓、个人主页、AI Debug LICENSE、Spring AI、LangChain4j、RecBole） |
| 简历打印 | Chromium print-to-PDF：**1 页 A4**（594.96×841.92 pt，3611 字符）→ 150dpi 渲染为 `docs/screenshots/resume-print.png`（1240×1754）；无截断 |
| 截图表 | 7 张必选图全部重拍；`home-desktop` / `home-mobile` 已换为三项目新版；新增 `project-video-rec.png`、`project-ai-ask-data.png` 两张可选首屏；`projects-desktop` 1440×4901、`contact-desktop` 1440×3581 |
| 仓库 / 外链 | 三个项目仓库、GitHub 个人主页、AI Debug LICENSE 与三个 upstream 仓库均 200；三仓当前均无 tag、无 release |
| 移动端 | QA 的 375×812 横向溢出检查通过；新 `home-mobile` 375×812 人工目检通过 |
| Actions | 截至 v1.1 内容上线，`Deploy to GitHub Pages` 已成功部署 6 次；v1.1 由 `e5795b8` / run [51325495031](https://github.com/mario-ai-mrl/mario-ai-mrl.github.io/actions/runs/51325495031) 上线（success，2026-12-23 19:52 CST 开始） |
| 线上复核 | `npm run qa -- --url https://mario-ai-mrl.github.io --strict`：**通过，0 errors、0 warnings**（15 页；520 条内部链接；17 个同源资源；sitemap 14/14）。首次运行出现一次 `/og.png` fetch failed；手工 HEAD / GET 确认 `200 image/png`、273362B 后重跑通过 |

**内容扫描**：旧姓名、旧邮箱、占位邮箱、手机号、旧许可措辞与旧计划状态均已清除；`#needed`、`#fill`、`OPEN_CONFIRMATIONS` 无残留。仅两类有意保留的历史语境：`UPSTREAM_TARGETS` 的 3 个目标标为“尚未开始”（上游贡献确实尚未开始），以及文章里对比旧方案时列的“5 路召回”一行。`DraftBar` 组件保留，但 `SITE.draft = false` 时不渲染。

**验证边界**：本地 QA 使用无头 Edge 检查 `dist/`，视口 1440×900 与 375×812；未覆盖 Safari / Firefox、真实微信内置浏览器与人工可访问性审查。v1.1 的线上复核通过（见上表），但线上 QA 的首次运行出现过一次请求级的 `/og.png` fetch failed，属网络瞬态；该资源手工 HEAD / GET 均为 200，重跑通过。`--external` 的 GitHub 超时同属网络瞬态 / 限流，以手工 HEAD 200 为人工复核依据。

## 站点结构

### 路由

`trailingSlash: 'always'`，除 `/404.html` 外均为带结尾 `/` 的目录式 URL。构建共 15 个 HTML 页面：

| 地址 | 来源 | 说明 |
|---|---|---|
| `/` | `src/pages/index.astro` | 首页：三项目、工作方式、构建日志、简介、文章与联系 |
| `/projects/` | `src/pages/projects/index.astro` | 项目总览：三个 MIT 开源项目与下一步 |
| `/projects/ai-debug-assistant/` | `src/content/projects/ai-debug-assistant.md` | AI Debug Assistant 案例（MIT；构建版本 0.1.0；无 release、0 测试） |
| `/projects/video-rec/` | `src/content/projects/video-rec.md` | VideoRec v0.1 案例（MIT；52/52；1000 QPS 实测） |
| `/projects/ai-ask-data/` | `src/content/projects/ai-ask-data.md` | AI 问数 v0.1 案例（MIT；40/50 覆盖；43/43） |
| `/writing/` | `src/pages/writing/index.astro` | 文章列表（按日期动态排序，4 篇） |
| `/writing/confirm-send-and-apply/` | `src/content/posts/confirm-send-and-apply.md` | AI Debug Assistant 的边界设计复盘 |
| `/writing/evidence-over-demo/` | `src/content/posts/evidence-over-demo.md` | 作品集里最贵的是能复核的证据 |
| `/writing/latency-budget/` | `src/content/posts/latency-budget.md` | VideoRec 的 150ms 预算与实测 |
| `/writing/semantic-layer-first/` | `src/content/posts/semantic-layer-first.md` | NL2SQL 的语义层与只读边界 |
| `/contributions/` | `src/pages/contributions.astro` | 开源贡献：三个 MIT 仓库、许可证、发布标准与上游目标（`#roadmap` / `#license` / `#standards` / `#upstream`） |
| `/about/` | `src/pages/about.astro` | 关于：`#intro`、`#how-i-work`、`#stack`、`#experience`、`#public-notes` |
| `/resume/` | `src/pages/resume.astro` | 一页 A4 可打印简历（`#print-resume`） |
| `/contact/` | `src/pages/contact.astro` | 真实邮箱与 GitHub、招聘开场模板、公开说明（`#public-notes`）与三条隐私约定 |
| `/404.html` | `src/pages/404.astro` | 自定义 404，始终 `noindex` |

另有 `/robots.txt`（`src/pages/robots.txt.ts`）与 `/sitemap.xml`（`src/pages/sitemap.xml.ts`）。`SITE.draft = false` 时 robots 为 `Allow: /` 并声明 Sitemap；sitemap 由同一组静态路由与 collections 生成 14 条 `<loc>`。全部站内链接使用根绝对路径，适配 `mario-ai-mrl.github.io` 用户站根域。

### 目录

| 路径 | 作用 |
|---|---|
| `src/data/site.ts` | 身份、真实邮箱 / GitHub、导航、`SITE.draft`、城市 / 到岗状态、`PAGE_INDEX`、`draftNotice` |
| `src/data/resume.ts` | 结构化简历：3 段脱敏工作经历、**7 个项目**（3 个开源 + 4 个脱敏项目）、技能、教育 |
| `src/data/content.ts` | `PRINCIPLES`、`EVIDENCE_CHAIN`（4 项，均 `planned` / 待排期）、`BUILD_LOG`（3 条已完成 + 2 条待排期）、`STACK_GROUPS`、`UPSTREAM_TARGETS`（3 个，尚未开始）、`CONTRIBUTION_LADDER`、`OPEN_SOURCE_REPOS`、`PUBLIC_NOTES`、`ABOUT_FACTS` |
| `src/content/projects/*.md` | 项目案例（3 篇） |
| `src/content/posts/*.md` | 文章（4 篇） |
| `src/content.config.ts` | 两个 content collection 的 schema（Zod） |
| `src/pages/` | 首页、项目、文章、贡献、关于、简历、联系、404、robots 与 sitemap 端点 |
| `src/layouts/BaseLayout.astro` | title / description / canonical / OG / robots / JSON-LD / 导航与页脚 |
| `src/components/` | `Header`、`Footer`、`DraftBar`、`ProjectCard`、`ProjectMotif` |
| `src/styles/global.css` | 设计 token 与响应式样式（纸色 / 墨绿 / 橙；系统字体） |
| `scripts/qa.mjs` | headless QA：路由、链接 / 锚点、资源、sitemap、robots、draft、移动端溢出、占位词 |
| `scripts/make-assets.mjs`、`scripts/assets/` | 用 Edge / Chrome 渲染 `public/og.png`（1200×630）与 `public/apple-touch-icon.png`（180×180） |
| `public/` | `favicon.svg`、`apple-touch-icon.png`、`og.png`、`noise.svg` |
| `docs/screenshots/` | README 预览截图（9 张）；不参与构建 |
| `.github/workflows/pages.yml` | GitHub Actions → GitHub Pages 自动构建部署 |
| `.nvmrc` | Node 24 |

本地资料（不进公开仓库）：`PLAN.md`（建站前计划）、`content-drafts/`、`.resume-tmp/`（含原始简历、截图 / 打印脚本与中间产物）；`.gitignore` 已忽略它们，`.resume-tmp` 下的脚本和 PDF 均不入库。

## 如何改内容

- **身份 / 联系 / 导航 / 状态**：`src/data/site.ts`。`socials`、`nav`、`focus`、`targetRoles`、`targetCities`、`availabilityDetail`、`draft`、`draftNotice` 都从这里读；Header、Footer、BaseLayout、首页与联系页会跟随。`draft = true` 会恢复草稿提示条、`noindex` 与 robots Disallow，只在重新评审时使用。
- **简历**：`src/data/resume.ts` 的 `RESUME` 驱动 `/resume/` 与 `/about/`；改完请重跑打印与 QA，必要时更新 `docs/screenshots/resume-print.png`。
- **首页 / 贡献 / 简介 / 项目状态**：`src/data/content.ts`。当前 `BUILD_LOG` 为 3 条已完成（AI Debug Assistant、VideoRec v0.1、AI 问数 v0.1）+ 2 条待排期；`EVIDENCE_CHAIN` 全部是待排期；`UPSTREAM_TARGETS` 的 3 个目标状态是“尚未开始”；`PUBLIC_NOTES` 是 3 条公开说明。
- **项目**：在 `src/content/projects/` 新增 `<slug>.md` 即生成 `/projects/<slug>/`。字段以 `src/content.config.ts` 的 schema 为准（含 `title`、`summary`、`order`、`kind`、`theme`、`status`、`statusLabel`、`featured`、`role`、`period`、`readingTime`、`stack`、`metrics`、`repo` / `demo`、`highlights` 等）；没有链接就留空，不填占位链接。
- **文章**：在 `src/content/posts/` 新增 `<slug>.md`；必填 `title`、`description`、`date`，可选 `updated`、`series`、`readingTime`、`order`、`relatedProject`、`seoDescription`。写作页按日期动态排序；当前 4 篇。
- **静态资源**：改 `scripts/assets/og-card.html` 或 `icon.html` 后运行 `npm run assets`；`public/favicon.svg` 为手写 SVG。`docs/screenshots/` 需手动重拍：桌面 1440×900、手机 375×812；整页图用 fullPage；A4 简历用 Chromium print-to-PDF（确认 1 页）后按 150dpi 渲染（当前 1240×1754），**不要用 1440px 长截图充当打印预览**。
- **链接与锚点**：改路由或锚点时同步改 `src/data/site.ts` 的 `nav`、Footer、sitemap 的静态路径与 `scripts/qa.mjs` 的 `REQUIRED_ANCHORS`。当前跨页锚点有 `/about/#how-i-work`、`/about/#experience`、`/about/#public-notes`、`/contact/#public-notes`、`/contributions/#license`、`/contributions/#roadmap`、`/contributions/#standards`、`/contributions/#upstream`。
- **构建地址**：`astro.config.mjs` 的 `site` 读取 `SITE_URL`，未设置时回退 `https://mario-ai-mrl.github.io`；Actions 中 `SITE_URL` 来自 `actions/configure-pages` 的 `base_url`（见下）。本地模拟线上构建：`$env:SITE_URL = 'https://mario-ai-mrl.github.io'; npm run build`。

### 内容口径（不要改掉的边界）

- **目标、验收线、实测分开写**。VideoRec 的 150ms 是设计预算；v0.1 的两轮 1000 QPS × 30s、0 错误、P99 12.65 / 6.40 ms 是本机单实例、短时、非独占实测，不是生产 SLA。AI 问数的 ≥45/50 是验收线，v0.1 全量覆盖 40/50 **未达线**；覆盖内 40/40 不能写成全量 40/40。28 道 ANSWERED 有独立 seed SQL 复核（28/28），但 10 题 UNSUPPORTED；6 道 REJECTED 也不能写成“零越权已达成”（v0.1 没有登录鉴权，`orgIds` 与 `permissions` 由请求自报）。
- **AI Debug Assistant 的已完成事实**：2026.09 公开源码、2026.12 改用 MIT（`02d7f55`）；仓库有源码、README、LICENSE 与 Gradle 构建（版本 `0.1.0`），但 **0 自动化测试、0 量化评测、无 release / tag、未上架 Marketplace**。别把“已改用 MIT”写成“2026.09 起就是 MIT”，也别把它写成与另两项同等的 v0.1 发布版。
- **VideoRec v0.1 的边界**：有 4 路召回、52/52 测试（31 单元 + 21 MockMvc 集成）、两轮 1000 QPS × 30s 本机实测、MovieLens 1M 固定 seed 复现与 200 用户回放；**没有** Redis / MySQL 服务 / 向量召回 / 学习排序 / A/B / 离线 Recall·NDCG·CTR 评测。150ms 预算的内部分配是设计目标，不当作实测结果。2026-12-29 起有 Render 免费实例在线演示（0.1 CPU / 512 MB，冷启动约 50 秒；部署环境放宽超时为 80/250ms，偶发 timeout 按设计降级）。
- **AI 问数 v0.1 的边界**：有 22 表 / 9,736 行 / 22 指标 / 13 分组查询、43/43 测试（6 个测试类）、28/28 seed oracle、50 题覆盖 40/50；**没有** LLM、登录鉴权、多轮、审计落表或生产存储；只在 H2 内存库的 MySQL 模式下验证。
- **上游贡献 0**：`UPSTREAM_TARGETS` 的 3 个目标状态都是“尚未开始”；`EVIDENCE_CHAIN` 中的 SafeSQL Guard、RecEval、Public benchmark 2.0、Upstream contributions 都是 `planned` / 待排期，不能写成已完成。`BUILD_LOG` 中“待排期”的两条也不能写成已发生。
- **脱敏与隐私**：公开内容不出现原雇主名、客户名、品牌名或真实项目名；使用“某…”与行业代称。不发布手机号、年龄、性别、证件照、住址、身份证、薪资期望；联系只走公开邮箱与 GitHub。没有统计、Cookie、外部字体或第三方嵌入。
- **与简历一致**：`/resume/` 以 2026-12-23 用户确认的简历为事实来源；公司 / 项目名已脱敏，数字保留原口径。修改任何经历或数字时，请同步 `src/data/resume.ts`、`resume.astro`、`about.astro` 与相关案例、截图与 README。

## 本地 QA 脚本

`npm run qa` 启动临时静态服务器，用无头 Edge / Chrome 实际打开 `dist/`。检查：

- 14 个预期路由 + `/404.html` 全部可达；站内链接与页内锚点存在；同源资源不 404；图片有 alt 等基础可访问性。
- `sitemap.xml` 与已抓取页面一致；`robots.txt` 与 `SITE.draft` 一致；草稿页带 `noindex` 与提示条；未知地址返回 404。
- 必检锚点：`/about/` 的 `how-i-work`、`experience`、`public-notes`；`/contact/` 的 `public-notes`。
- 375×812 横向溢出；canonical / `og:url` 同源；可见文案中的占位词（`待填`、`待确认`、`待开始`、`待补`、`占位`、`example.com`、`yourname.github.io`）列为警告。
- 外链默认不请求；`npm run qa -- --external` 才实际访问（可能因网络限流超时，只记为警告）。

| 命令 | 用途 |
|---|---|
| `npm run qa` | 检查 `dist/`（不存在时会先构建） |
| `npm run qa -- --build` | 重新构建后检查 |
| `npm run qa -- --url http://localhost:4321` | 检查已运行的 preview（`/404.html` 的 HTTP 404 视为正常） |
| `npm run qa -- --external` | 额外检查外链 |
| `npm run qa -- --strict` | 警告也当失败 |

退出码：0 通过；1 有错误（或 `--strict` 下有警告）；2 环境 / 脚本错误（如找不到浏览器）。`QA_BROWSER` / `CHROME_PATH` 可指定浏览器。最后一步检查的是本地 `dist/` 与静态服务器；不验证 GitHub Actions 远端运行、HTTPS、真实手机 / 微信与人工可访问性。

## 部署到 GitHub Pages

站点已上线：<https://mario-ai-mrl.github.io/>；公开仓库 <https://github.com/mario-ai-mrl/mario-ai-mrl.github.io>（`main` 分支）。Pages 的 Source 是 **GitHub Actions**（不是 Deploy from a branch）。

**部署记录（截至 v1.1 内容上线，2026-12-23 19:54 CST）**：6 次 `Deploy to GitHub Pages` workflow 运行全部成功：

| # | commit | run | 结果 |
|---|---|---|---|
| 1 | `2cf8275` Launch v1.0 | [51304958699](https://github.com/mario-ai-mrl/mario-ai-mrl.github.io/actions/runs/51304958699) | success |
| 2 | `d62630d` Document live deployment and verification | [51305823839](https://github.com/mario-ai-mrl/mario-ai-mrl.github.io/actions/runs/51305823839) | success |
| 3 | `ccd385f` Refresh experience narrative | [51307757562](https://github.com/mario-ai-mrl/mario-ai-mrl.github.io/actions/runs/51307757562) | success |
| 4 | `20aeb24` Record updated deployment and resume print details | [51308450022](https://github.com/mario-ai-mrl/mario-ai-mrl.github.io/actions/runs/51308450022) | success |
| 5 | `04e8bbe` Clarify deployment record wording | [51308733646](https://github.com/mario-ai-mrl/mario-ai-mrl.github.io/actions/runs/51308733646) | success |
| 6 | `e5795b8` Feature VideoRec and AI Ask Data v0.1 across portfolio（**v1.1 内容上线**） | [51325495031](https://github.com/mario-ai-mrl/mario-ai-mrl.github.io/actions/runs/51325495031) | success |

- **部署状态（截至 2026-12-23 19:54 CST）**：`https://mario-ai-mrl.github.io/` 线上内容为 **v1.1**；`e5795b8` 的 run 51325495031 于 2026-12-23 19:52:37 CST 开始（11:52:37Z）并成功，线上首页与项目页 200、sitemap 14 条，`qa --url https://mario-ai-mrl.github.io --strict` 0 errors / 0 warnings。README 的部署记录同步提交只改文档，仍会由同一 workflow 再部署一次，不改变站点内容；以 Actions 最新一次 `Deploy to GitHub Pages` 的记录为准。
- **旧失败记录**：首次推送时，GitHub 曾按默认 “Deploy from a branch（main /）” 自动跑过一次 `pages-build-deployment`（run 51304946492，Jekyll）并失败。那是一次性记录；Source 改为 GitHub Actions 后不再走该路径，不是站点构建失败，也不是 v1.1 的部署结果。
- **触发**：向 `main` 推送，或 Actions 页面手动 `workflow_dispatch`。`.github/workflows/pages.yml` 依次执行 `actions/checkout@v4` → `actions/setup-node@v4`（Node 24 + npm 缓存）→ `actions/configure-pages@v5`（`enablement: true`）→ `npm ci` → `npm run build`（`SITE_URL` 取 `steps.pages.outputs.base_url`）→ `actions/upload-pages-artifact@v3`（`dist`）→ `actions/deploy-pages@v4`。
- **权限**：`contents: read`、`pages: write`、`id-token: write`；无手写密钥；`concurrency: pages`、`cancel-in-progress: false`；`github-pages` environment 指向部署 URL。
- **日常更新**：改内容 → `npm run check` → `npm run build` → `npm run qa -- --strict`（必要时 `--external`）→ 重拍截图并更新 README / 记录 → `git add` → `git commit` → `git push`。推送后到 Actions 看 `Build with Astro` 与 `Deploy to GitHub Pages` 是否变绿。
- **仓库首次配置（已完成）**：创建 public 仓库 `mario-ai-mrl.github.io`；首次推送后 GitHub Pages Source 设为 **GitHub Actions**；`github-pages` environment 由 workflow 建立。若重建仓库：先推送 `main`，再到 Settings → Pages → Source 选择 GitHub Actions；`configure-pages@v5` 的 `enablement: true` 会尝试启用 Pages，但仍需确认 Source 不是 “Deploy from a branch”。
- **域名**：当前使用 GitHub Pages 用户站根域名 `https://mario-ai-mrl.github.io/`，无需付费域名；HTTPS 由 GitHub Pages 自动提供。`SITE_URL` 由 `configure-pages` 的 `base_url` 注入；若使用自定义域名，在 Settings → Pages 配置 DNS，`site` 会跟随 `SITE_URL`。当前代码按根路径设计，不直接支持 `/<repo>/` 子路径。

### 0 元费用与边界

| 用途 | 本方案 | 免费边界 |
|---|---|---|
| 代码托管 | GitHub 公开仓库 | 公开仓库免费；所有提交文件都会公开 |
| 网站托管 | GitHub Pages 用户站 | 发布站点 ≤1GB、软带宽约 100GB/月；个人作品集远低于此 |
| 构建部署 | GitHub Actions | 公开仓库 standard hosted runners 免费；workflow 只在 push / 手动触发 |
| 域名 | `mario-ai-mrl.github.io` | 0 元；自定义域名约 ¥50–150/年，是可选支出 |
| 运行时 | 纯静态 `dist/` | 无服务器、数据库、AI API、统计脚本、外部字体、Cookie |

本站不需要任何 API Key、付费服务或后端。`npm run assets` 与 `npm run qa` 需本机 Edge / Chrome。以后如果加在线 AI 演示、统计或表单，需要重新核对免费额度与隐私边界；不要给主站引入“没有付费额度就不能用”的核心依赖。

参考：[GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)、[GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)、[Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)。

## 隐私与脱敏

- 公开仓库只包含：姓名、公开邮箱（`774328384@qq.com`）、GitHub（`mario-ai-mrl`）、目标岗位 / 城市 / 到岗状态、脱敏后的工作与项目经历、公开项目链接，以及站点源码。
- **公司名、项目名已脱敏**：3 段工作经历与 4 个商城 / App 项目使用行业代称；业绩数字保留简历口径，但不再与可识别雇主 / 客户同时出现。详情见上文「脱敏说明」与 `/about/#public-notes`。
- **不公开**：手机号、年龄、性别、证件照、住址、身份证、薪资期望；联系页不放微信、手机号或表单。联系只通过公开邮箱与 GitHub。
- **不进仓库**：`PLAN.md`（前期选题与投递计划，含个人策略，仅本地）、`content-drafts/`、`.resume-tmp/`（含原始简历、PDF、脚本与临时验证）、`dist/`、`node_modules/`、`.astro/`、`.qa/`、`.env*` 均在 `.gitignore` 中。
- **无追踪**：没有统计、Cookie、外部字体或第三方嵌入；联系仅通过 `mailto:`（`774328384@qq.com`）与 GitHub 链接。以后如果加统计或表单，请同步更新联系页与隐私说明。
- 公开仓库里不出现公司内部代码 / 截图 / 表结构 / 客户数据或密钥；业务成果只写已确认可公开且已脱敏的口径。

## 相关文档

- 线上站点：<https://mario-ai-mrl.github.io/>（首页 / 项目 / 开源贡献 / 关于 / 文章 / 简历 / 联系）
- AI Debug Assistant：<https://github.com/mario-ai-mrl/ai-debug-assistant>（MIT，2026.12 起）
- VideoRec：<https://github.com/mario-ai-mrl/videorec>（v0.1，MIT）
- AI 问数：<https://github.com/mario-ai-mrl/ai-ask-data>（v0.1，MIT）
- `docs/screenshots/`：README 使用的最终截图（9 张）
- `.github/workflows/pages.yml`：GitHub Pages 自动部署
- `PLAN.md`：建站前的完整计划（**本地文件，已加入 `.gitignore`，不随公开仓库发布**），其中 v1.0 之前的早期假设已被真实简历与 v1.1 状态取代，以本 README 和线上页面为准。

最后更新：2026-12-23（公开版 v1.1；三个 AI 项目已开源）。
