# 马睿隆（Mario）· 个人作品集

面向 **AI 应用 / Java 后端 / 全栈** 岗位的中文个人作品集。Astro 7 静态站，内容由 Markdown 与 TypeScript 数据驱动；构建产物 `dist/` 是纯静态文件。网站部署在 **GitHub Pages**，0 服务器、0 数据库、0 API Key、0 统计脚本、0 外部字体，也不设表单或 Cookie。

**线上地址：** <https://mario-ai-mrl.github.io/>  
**公开仓库：** <https://github.com/mario-ai-mrl/mario-ai-mrl.github.io>

**当前状态（2026-12-23）：** 公开版 **v1.0**，`SITE.draft = false`，已上线。工作经历中的公司名和项目名按用户要求使用行业代称；业绩数字保留原简历口径，但不再与可识别的公司或客户名称关联。手机号、年龄、性别、证件照不公开。

## 这个站现在有什么

| 项目 | 当前真实状态 | 能核验什么 |
|---|---|---|
| **AI Debug Assistant** | **MIT 开源**。2026.09 公开源码，2026.12 改用 MIT License（`02d7f55`） | [仓库](https://github.com/mario-ai-mrl/ai-debug-assistant)、[LICENSE](https://github.com/mario-ai-mrl/ai-debug-assistant/blob/main/LICENSE.md)、案例页；暂无自动化测试、量化评测、正式 release 或 Marketplace 上架 |
| **VideoRec** | **规划中 · 尚未开始**，只有设计方案 | 目标与验收线：150ms 延迟预算、1000 QPS、>95% Redis 命中率；没有代码、仓库或实测数据 |
| **AI 问数** | **规划中 · 尚未开始**，只有设计方案 | 22 张模拟表、语义层、只读守卫与 50 道题的设计；≥45/50、零越权等均为目标；没有建表 / 造数脚本或实测 |

“足量的开源 AI 项目支撑”目前是 **1 个已开源的 AI 工具 + 一条明确的建设路线**：2 个计划中的旗舰、2 个计划中的可复用组件（SafeSQL Guard、RecEval）、1 个公开复现与 2–3 个上游 PR。上游贡献目前为 0，没有把计划写成已完成。

站内共有：

- **3 个项目案例**：AI Debug Assistant 的源码级复盘，以及 VideoRec、AI 问数的方案拆解与边界。
- **4 篇文章**：`confirm-send-and-apply`（AI Debug Assistant 的边界设计复盘）、`evidence-over-demo`、`latency-budget`、`semantic-layer-first`。
- **完整个人材料**：关于页（3 段工作经历、5 个项目、技能与教育）、一页 A4 可打印简历、公开邮箱与 GitHub 联系页。
- **开源路线页**：MIT 已发生的事、许可证允许 / 不允许什么、发布标准、上游计划（`#roadmap` / `#license` / `#standards` / `#upstream`）。
- **工程细节**：响应式排版、移动菜单、复制按钮、自定义 404、robots、sitemap、OG / favicon / touch icon、GitHub Actions 自动部署、headless 浏览器 QA。

> **脱敏说明**：商城类项目以“某宠物电商小程序 / 某酒水零售微商城 / 某研学旅游小程序”等代称展示；最近一段工作经历按要求仅保留通用描述（“某互联网平台公司”，积分中控 / 多渠道接入），不展示具体业务与项目名称。其余两位雇主写作“某企业软件服务公司 / 某音乐教育科技公司”。业绩数字保留简历原始口径。若需要进一步模糊数字，请改 `src/data/resume.ts` 并同步页面。

## 预览截图

截图来自 2026-12-23 最终构建（`SITE.draft = false`，不含草稿提示条）。文件在 `docs/screenshots/`，不参与构建。

| 首页首屏 · 桌面（1440×900） | 首页首屏 · 手机（375×812） |
|:---:|:---:|
| [![首页桌面首屏：MARIO / 马睿隆、AI Debug Assistant MIT 开源卡与简历导览](docs/screenshots/home-desktop.png)](docs/screenshots/home-desktop.png) | [![首页手机首屏：姓名、主标题、已离职随时到岗与 AI Debug Assistant MIT 卡](docs/screenshots/home-mobile.png)](docs/screenshots/home-mobile.png) |

| 项目列表 · 桌面整页（1440×4525） | AI Debug Assistant 案例 · 首屏（1440×900） |
|:---:|:---:|
| [![项目列表：1 个 MIT 开源 AI 项目、2 个计划中旗舰与开源路线](docs/screenshots/projects-desktop.png)](docs/screenshots/projects-desktop.png) | [![AI Debug Assistant 案例：MIT 开源、来源可核验与项目档案](docs/screenshots/project-ai-debug.png)](docs/screenshots/project-ai-debug.png) |

| 一页简历 · A4 打印预览（1242×1756） | 联系页 · 桌面整页（1440×3524） |
|:---:|:---:|
| [![简历 A4 单页打印预览：脱敏后的工作经历、项目、技能与教育](docs/screenshots/resume-print.png)](docs/screenshots/resume-print.png) | [![联系页：真实邮箱与 GitHub、招聘开场模板与公开说明](docs/screenshots/contact-desktop.png)](docs/screenshots/contact-desktop.png) |

另有[关于页首屏](docs/screenshots/about-desktop.png)与[首页 OG 分享图（1200×630）](public/og.png)。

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
- `dist/`、`.astro/`、`node_modules/`、`content-drafts/`、`.resume-tmp/`、`.qa/`、`.env*` 已在 `.gitignore` 中。

### 验证（本地 + 线上，2026-12-23）

| 检查 | 结果 |
|---|---|
| `npm run check` | **0 errors、0 warnings、4 hints**（3 个 Zod `.url()` 弃用提示、1 个 `document.execCommand` 弃用提示；无类型错误） |
| `npm run build` | 成功；**15 page(s) built**（14 条内容路由 + `404.html`），另生成 `robots.txt`、`sitemap.xml` |
| `npm run qa -- --strict` | **通过：0 errors、0 warnings**（15 页；510 条内部链接；17 个同源资源 / URL；sitemap 14 条均匹配） |
| `npm run qa -- --url http://127.0.0.1:4321` | 通过：preview 模式下 `/404.html` 的预期 HTTP 404 也被正确识别 |
| `npm run qa -- --url https://mario-ai-mrl.github.io --strict` | **通过：0 errors、0 warnings**，检查对象是线上 GitHub Pages 站点（同一组 15 页 / 510 链接 / 17 资源 / sitemap 14 条） |
| `npm run qa -- --url https://mario-ai-mrl.github.io --external` | 6 个外部链接全部检查；0 errors、1 warning（一次 `robots.txt` 的 Node fetch 瞬态失败，随后不带 `--external` 的 strict 重跑为 0/0） |
| Actions 部署 | `Deploy to GitHub Pages` workflow **成功**（`2cf8275`，run 51304958699）；GH Pages Source 已设为 **GitHub Actions**，`github-pages` environment 部署成功。后续 `d62630d`（部署验证文档）与 `ccd385f`（商城项目主线更新）也部署成功，其中商城主线更新 run 为 51307757562 |
| 简历打印 | Chromium print-to-PDF：**1 页 A4**（595.92×842.88 pt，2835 字符），渲染为 `docs/screenshots/resume-print.png`；无截断 |
| 移动端 | 375×812 无横向溢出；1440×900 下已逐页目检关键页面 |
| 内容扫描 | `src/` 无旧姓名 / 上海 / 占位邮箱 / 手机号 / 年龄 / `#needed` / `#fill` / 旧草稿用词；`DraftBar` 组件仍在但 `SITE.draft = false` 时不渲染 |

**线上抽查**：`https://mario-ai-mrl.github.io/`、`/projects/ai-debug-assistant/`、`/resume/`、`/robots.txt`、`/sitemap.xml` 均返回 200；未知路径 `/no-such-page/` 返回 HTTP 404 且内容为自定义 404（含 `noindex`）；`http://mario-ai-mrl.github.io/` 301 跳转到 HTTPS；`robots.txt` 为 `Allow: /` 并指向 `https://mario-ai-mrl.github.io/sitemap.xml`，sitemap 14 条 `<loc>`。

**验证边界**：本地 QA 使用无头 Edge / Chromium 检查桌面与 375px 视口；未覆盖 Safari / Firefox、真实微信内置浏览器与人工可访问性审查。站点真机 HTTPS 已验证，但未在真实手机上做视觉走查。外部 6 个链接已由 `--external` 检查通过；一次 `robots.txt` fetch 因本机瞬态网络失败给过 1 条 warning，重跑 strict 为 0/0。

## 站点结构

### 路由

`trailingSlash: 'always'`，除 `/404.html` 外均为带结尾 `/` 的目录式 URL。构建共 15 个 HTML 页面：

| 地址 | 来源 | 说明 |
|---|---|---|
| `/` | `src/pages/index.astro` | 首页：三项目、工作方式、构建日志、简介、文章与联系 |
| `/projects/` | `src/pages/projects/index.astro` | 项目总览：1 个 MIT 开源 + 2 个计划中 |
| `/projects/ai-debug-assistant/` | `src/content/projects/ai-debug-assistant.md` | AI Debug Assistant 案例 |
| `/projects/video-rec/` | `src/content/projects/video-rec.md` | VideoRec 方案（planned） |
| `/projects/ai-ask-data/` | `src/content/projects/ai-ask-data.md` | AI 问数方案（planned） |
| `/writing/` | `src/pages/writing/index.astro` | 文章列表（按日期动态排序，4 篇） |
| `/writing/confirm-send-and-apply/` | `src/content/posts/confirm-send-and-apply.md` | AI Debug Assistant 的边界设计复盘 |
| `/writing/evidence-over-demo/` | `src/content/posts/evidence-over-demo.md` | 证据优先：作品集里最贵的是什么 |
| `/writing/latency-budget/` | `src/content/posts/latency-budget.md` | VideoRec 的 150ms 预算怎么分 |
| `/writing/semantic-layer-first/` | `src/content/posts/semantic-layer-first.md` | NL2SQL 的语义层与只读边界 |
| `/contributions/` | `src/pages/contributions.astro` | 开源路线：`#roadmap`、`#license`、`#standards`、`#upstream` |
| `/about/` | `src/pages/about.astro` | 关于：`#intro`、`#how-i-work`、`#experience`、`#public-notes` |
| `/resume/` | `src/pages/resume.astro` | 一页 A4 可打印简历（`#print-resume`） |
| `/contact/` | `src/pages/contact.astro` | 邮箱、GitHub、开场模板、公开说明（`#public-notes`）与隐私约定 |
| `/404.html` | `src/pages/404.astro` | 自定义 404，始终 `noindex` |

另有 `/robots.txt`（`src/pages/robots.txt.ts`）与 `/sitemap.xml`（`src/pages/sitemap.xml.ts`）。`SITE.draft = false` 时 robots 为 `Allow: /` 并声明 Sitemap；sitemap 由同一组路由与 collections 生成 14 条 `<loc>`。

### 目录

| 路径 | 作用 |
|---|---|
| `src/data/site.ts` | 身份、联系方式、导航、`SITE.draft`、城市 / 到岗状态、`PAGE_INDEX` |
| `src/data/resume.ts` | 结构化简历：3 段脱敏工作经历、5 个项目、技能、教育 |
| `src/data/content.ts` | 原则、证据链、`BUILD_LOG`、技术栈、`UPSTREAM_TARGETS`、`CONTRIBUTION_LADDER`、`AI_DEBUG_REPO`、`PUBLIC_NOTES` |
| `src/content/projects/*.md` | 项目案例（3 篇） |
| `src/content/posts/*.md` | 文章（4 篇） |
| `src/layouts/BaseLayout.astro` | title / description / canonical / OG / robots / JSON-LD |
| `src/components/` | Header、Footer、DraftBar、ProjectCard、ProjectMotif |
| `src/styles/global.css` | 设计 token 与响应式样式（纸色 / 墨绿 / 橙、系统字体） |
| `scripts/qa.mjs` | headless QA：路由、链接 / 锚点、资源、sitemap、robots、draft、移动端溢出、占位词 |
| `scripts/make-assets.mjs`、`scripts/assets/` | 用 Edge / Chrome 渲染 `public/og.png`（1200×630）与 `public/apple-touch-icon.png`（180×180） |
| `public/` | `favicon.svg`、`apple-touch-icon.png`、`og.png`、`noise.svg` |
| `docs/screenshots/` | README 预览截图；不参与构建 |
| `.github/workflows/pages.yml` | GitHub Actions → GitHub Pages 自动构建部署 |

本地资料（不进公开仓库）：`PLAN.md`（建站前完整计划，已加入 `.gitignore`，留作后续执行与投递参考）、`content-drafts/`、`.resume-tmp/`。

## 如何改内容

- **身份 / 联系 / 导航**：`src/data/site.ts`。`socials`、`nav`、`focus`、`targetRoles`、`targetCities`、`availabilityDetail` 都从这里读；Header、Footer、BaseLayout、首页与联系页会跟随。`draft` 只在需要重新评审时改回 `true`；它会恢复草稿提示条、`noindex` 与 `robots Disallow`。
- **简历**：`src/data/resume.ts` 的 `RESUME` 同时驱动 `/resume/` 与 `/about/`。改完请重跑打印检查（见下）。
- **首页 / 贡献 / 简介文案**：`src/data/content.ts`。`BUILD_LOG` 当前 5 条（1 条已开源 + 4 条计划）；`UPSTREAM_TARGETS` 状态为“尚未开始”；`EVIDENCE_CHAIN` 中 VideoRec 与 AI 问数为 `planned`。
- **项目**：在 `src/content/projects/` 新增 `<slug>.md` 即生成 `/projects/<slug>/`。schema（`src/content.config.ts`）支持 `title`、`cardTitle`、`subtitle`、`eyebrow`、`summary`、`heroMark`、`order`、`kind`（`recommendation` / `llm` / `component`）、`theme`（`dark` / `peach` / `paper`）、`status`（`building` / `shipped` / `planned`）、`statusLabel`、`featured`、`draftNote`、`role`、`period`、`readingTime`、`stack`、`metrics[{value,label,note?}]`、`repo` / `demo` / `video`、`highlights`、`seoDescription`。没有链接就留空，不填占位链接。
- **文章**：在 `src/content/posts/` 新增 `<slug>.md`；必填 `title`、`description`、`date`；可选 `updated`、`series`、`readingTime`、`order`、`relatedProject`、`seoDescription`。写作页会按日期动态生成。
- **静态资源**：改 `scripts/assets/og-card.html` 或 `icon.html` 后运行 `npm run assets`；`public/favicon.svg` 为手写 SVG。`docs/screenshots/` 需手动更新。
- **链接与锚点**：站内链接使用根绝对路径（适配 `mario-ai-mrl.github.io` 用户站）。目前跨页锚点有 `/about/#experience`、`/about/#how-i-work`、`/about/#public-notes`、`/contact/#public-notes`、`/contributions/#license`、`/contributions/#roadmap`、`/contributions/#standards`、`/contributions/#upstream`。改路由或锚点时同步改 `src/data/site.ts` 的 `nav`、Footer、sitemap 的静态路径与 QA 的 `REQUIRED_ANCHORS`。

### 内容口径（不要改掉的边界）

- **目标不是实测**：VideoRec 的 `<150ms`、1000 QPS、>95% Redis 命中率，以及 AI 问数的 `≥45/50`、0 越权、22 表等，全部是设计目标 / 验收线。写实测前必须有环境、数据、口径、命令与日期。
- **已开源是已完成的事实，不是夸大**：AI Debug Assistant 于 2026.09 公开源码、2026.12 改为 MIT（commit `02d7f55`）；仓库现在仍是 0 个正式 release、没有自动化测试、没有量化评测、没有上架 JetBrains Marketplace。别把“已改用 MIT”写成“2026.09 起就是 MIT”。
- **计划中就是计划中**：VideoRec 与 AI 问数尚未开始，没有代码、建表 / 造数脚本、仓库或实测；那两个项目的任何页面都不应出现“已有 / 当前已”之类的进度暗示。
- **公司 / 项目名已脱敏**：公开内容不出现原雇主名、客户名、品牌名或真实项目名；使用“某…”与行业代称。业绩数字保留原口径；不要再把数字与真实主体绑定。`resume.ts` 的 `note` 和页面页脚说明了这一点。
- **隐私**：不发布手机号、年龄、性别、证件照、住址、身份证或薪资期望；不添加微信、手机号或表单。联系只走公开邮箱与 GitHub。没有统计、Cookie、外部字体或第三方嵌入。
- **原简历与站点一致性**：`/resume/` 以 2026-12-23 提供的 PDF 简历为事实来源重排；电话号码、年龄、性别、照片及原公司/项目名称已移除。修改任何经历 / 数字时请同步 `src/data/resume.ts`、`resume.astro`、`about.astro` 与相关案例。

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

退出码：0 通过；1 有错误（或 `--strict` 下有警告）；2 环境 / 脚本错误（如找不到浏览器）。`QA_BROWSER` / `CHROME_PATH` 可指定浏览器。

## 部署到 GitHub Pages

已上线：<https://mario-ai-mrl.github.io/>；公开仓库 <https://github.com/mario-ai-mrl/mario-ai-mrl.github.io>（`main` 分支）。

**部署记录**：首次推送 `2cf8275` 后，`Deploy to GitHub Pages` workflow 成功，run <https://github.com/mario-ai-mrl/mario-ai-mrl.github.io/actions/runs/51304958699>，Pages 站点已生效（自定义 404、HTTPS、robots 与 sitemap 均已线上核对）。仓库 Settings → Pages 的 Source 现为 **GitHub Actions**。首次启用时 GitHub 曾按默认 “Deploy from a branch (main /)” 自动跑过一次 `pages-build-deployment`（Jekyll）并失败；那是一次性历史记录，Source 改为 GitHub Actions 后不再走该路径。若 Actions 列表仍显示它失败，不是站点构建失败。

- **触发**：向 `main` 推送，或 Actions 页面手动 `workflow_dispatch`。`.github/workflows/pages.yml` 依次执行 `actions/configure-pages@v5`（带 `enablement: true`）→ Node 24 + `npm ci` → `npm run build`（`SITE_URL` 取 `base_url`）→ `actions/upload-pages-artifact@v3` → `actions/deploy-pages@v4`。
- **权限**：`contents: read`、`pages: write`、`id-token: write`；无手写密钥；`concurrency: pages`。
- **更新**：改内容后运行 `npm run check && npm run build && npm run qa -- --strict`，然后 `git add` → `git commit` → `git push`。推送后到 Actions 看 `build` / `deploy` 是否变绿。
- **域名**：当前为 GitHub Pages 用户站根域名 `https://mario-ai-mrl.github.io/`，无需付费域名；HTTPS 由 GitHub Pages 自动提供。若使用自定义域名，在仓库 Settings → Pages 配置 DNS；`configure-pages` 的 `base_url` 会随环境更新。当前代码按根路径设计，不直接支持 `/<repo>/` 子路径。
- **仓库首次配置**：创建 public 仓库 `mario-ai-mrl.github.io`（不勾选 README / .gitignore / license）→ 推送 `main` → 在 Settings → Pages → Source 选择 **GitHub Actions**。`configure-pages@v5` 的 `enablement: true` 会尝试启用 Pages，但还需确认 Source 不是 “Deploy from a branch”；后者会用 Jekyll 直接处理仓库根目录并失败（仓库里没有 Jekyll 站点，也不该让它构建）。若 Source 已是 GitHub Actions，之后只需正常 push 或手动 `workflow_dispatch`。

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

- 公开仓库只包含：姓名、公开邮箱、GitHub、目标岗位 / 城市 / 到岗状态、脱敏后的工作与项目经历、公开项目链接，以及站点源码。
- **公司名、项目名已脱敏**：见上文的代称映射；业绩数字保留简历口径，但不再与可识别的雇主 / 客户名称同时出现。若要进一步模糊数字，改 `src/data/resume.ts` 后重新构建并更新截图。
- **不公开**：手机号、年龄、性别、证件照、住址、身份证、薪资期望；联系页不放微信、手机号或表单。`src/` 已做旧身份 / 占位 / 手机号扫描。
- **不进仓库**：`PLAN.md`（前期选题与投递计划，含个人策略，仅在本地）、`content-drafts/`、`.resume-tmp/`（含简历原始 PDF / 解析 / 临时验证）、`dist/`、`node_modules/`、`.astro/`、`.qa/`、`.env*` 均在 `.gitignore`。公开仓库 `.gitignore` 也会阻止它们被误提交。
- 没有统计、Cookie、外部字体或嵌入内容；联系仅通过 `mailto:` 与 GitHub 链接。以后如果加统计或表单，请同步更新联系页与隐私说明。
- 公开仓库里不要出现公司内部代码 / 截图 / 表结构 / 客户数据或密钥；业务成果只写已确认可公开且已脱敏的口径。

## 相关文档

- 线上站点：<https://mario-ai-mrl.github.io/>（首页 / 项目 / 开源贡献 / 关于 / 文章 / 简历 / 联系）。
- AI Debug Assistant：<https://github.com/mario-ai-mrl/ai-debug-assistant>（MIT，2026.12 起）。
- `docs/screenshots/`：README 使用的最终截图。
- `PLAN.md`：建站前的完整计划（**本地文件，已加入 `.gitignore`，不随公开仓库发布**），保留为后续建设与投递的参考；其中早期“3–5 年 / 推荐工程优先 / Freeware / 两个旗舰都还未公开”等假设已经被真实履历与当前状态取代，以本 README 和线上页面为准。

最后更新：2026-12-23（公开版 v1.0，已上线）。
