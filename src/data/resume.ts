/**
 * Facts transcribed from 马睿隆's Java resume (received 2026-12-23), plus the
 * three public MIT repositories (AI Debug Assistant, VideoRec v0.1, AI 问数
 * v0.1). Nothing here is invented: unclear or private details (phone, age,
 * photo, exact test-team size) are left out. Company and project names from
 * the work history are anonymized at the owner's request; one prior project is
 * omitted and the recent role is described generically in terms of points and
 * channel integration. Result figures and dates keep the resume's wording.
 */
export interface ResumeWork {
  company: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
}

export interface ResumeProject {
  id: string;
  name: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
  href?: string;
  external?: string;
}

export const RESUME = {
  name: '马睿隆',
  nameEn: 'Mario',
  title: 'AI 应用工程师 · Java 后端',
  experience: '7 年+ Java 后端经验',
  location: '深圳',
  availability: '已离职 · 随时可到岗',
  email: '774328384@qq.com',
  github: 'https://github.com/mario-ai-mrl',
  summary:
    '7 年+ Java 后端经验，带过 3 人后端团队；做过酒水零售、宠物电商与研学旅游商城，以及积分、支付分账和权限系统。已开源 3 个 MIT 项目：AI Debug Assistant、VideoRec 与 AI 问数（后两个 v0.1）。',
  highlights: [
    { value: '7 年+', label: 'Java 后端经验' },
    { value: '3 人', label: '带过后端团队' },
    { value: '3 个', label: 'MIT 开源项目' },
  ],
  skills: [
    {
      label: '后端与中间件',
      items: [
        'Java 8 / 11 / 17 / 21',
        'Spring Boot',
        'Spring Cloud Alibaba',
        'Nacos',
        'OpenFeign',
        'Sentinel',
        'Spring Security OAuth2',
        'MyBatis-Plus / JPA / JOOQ',
        'MySQL / PostgreSQL',
        'H2',
        'Redis / Redisson',
        'RocketMQ',
        'Kafka',
        'Elasticsearch',
        'MinIO',
      ],
    },
    {
      label: 'AI 应用',
      items: [
        'IntelliJ Plugin SDK',
        'MCP',
        'DeepSeek',
        'OpenAI-compatible APIs',
        'Ollama',
        'Loki / LogQL',
        'Context Engineering',
        'NL2SQL / 语义层',
        '4 路召回 / 规则排序',
        '只读 SQL 网关',
      ],
    },
    {
      label: '工程与交付',
      items: [
        'Maven',
        'JUnit 5',
        'Docker',
        'Linux',
        'Nginx',
        'Jenkins',
        'GitLab CI',
        'SonarQube',
        'Flyway',
        'SkyWalking',
        'ELK',
        'WeChat Pay V3',
      ],
    },
  ],
  work: [
    {
      company: '某互联网平台公司',
      role: 'Java',
      period: '2024.09–2026.09',
      summary: '积分中控 · 多渠道接入 · 数据安全 · 团队带教',
      points: [
        '主导积分中控核心链路（查询、发放、扣减、回调）；设计多渠道统一接入层与适配器，把新渠道接入周期从 7 天缩短到 3 天。',
        '以 RocketMQ 异步化、幂等与失败补偿，配合定时对账和差错补偿；接入签名验签、防重放、限流与告警，沉淀接入文档和 SDK。',
        '自研基于 MCP 的智能排障工具：自动检索 ELK 日志与数据库记录，按堆栈定位代码片段，交由大模型分析并给出疑似故障点与排查建议。',
        '参与代码评审，指导初级工程师独立完成新渠道接入。',
      ],
    },
    {
      company: '某企业软件服务公司',
      role: 'Java',
      period: '2020.09–2024.09',
      summary: '需求与方案 · 架构与交付 · 性能与集成',
      points: [
        '对接内部业务方与外部客户，独立完成需求梳理、技术方案、排期和核心模块的设计开发。',
        '参与新项目技术选型与架构设计；拆解任务并带领 3 名初级工程师按期交付，沉淀可复用方案。',
        '负责接口性能优化、历史数据迁移、第三方系统对接，以及现有系统的维护、版本迭代、线上问题定位与代码评审。',
      ],
    },
    {
      company: '某音乐教育科技公司',
      role: 'Java',
      period: '2018.06–2020.09',
      summary: '后台系统 · 用户与权限 · 业务接口',
      points: [
        '负责后台管理系统的用户管理、权限配置、业务数据管理等模块，以及用户侧登录鉴权、信息与业务查询接口。',
        '参与数据库表结构设计与 SQL 编写，配合完成数据统计与报表导出，配合产品、测试完成需求上线。',
      ],
    },
  ] as ResumeWork[],
  projects: [
    {
      id: 'ai-debug-assistant',
      name: 'AI Debug Assistant',
      role: '个人项目 · 作者',
      period: '2026.09 公开源码 · 2026.12 MIT 开源',
      summary:
        'IntelliJ IDEA 排障插件：把编辑区代码、堆栈代码片段、Git diff 与 Loki 日志交给所选 LLM，输出疑似故障点与可审阅的补丁建议。',
      points: [
        '支持 DeepSeek、OpenAI、Ollama 或任意 OpenAI 兼容端点，可刷新模型列表；Loki 日志按 LogQL 查询。',
        '先看上下文、再确认发送；补丁以 unified diff 预览，二次确认后才写回。密钥存入 IntelliJ Password Safe。',
        '无自建服务端、无自建遥测；要求 IntelliJ IDEA 2025.1+（build 251+），JDK 21 构建。',
        '已以 MIT License 开源；当前没有自动化测试或量化评测数据，暂未做性能与效果评测。',
      ],
      stack: ['Kotlin', 'IntelliJ Platform', 'Gradle', 'LLM APIs', 'Loki'],
      href: '/projects/ai-debug-assistant/',
      external: 'https://github.com/mario-ai-mrl/ai-debug-assistant',
    },
    {
      id: 'video-rec',
      name: 'VideoRec',
      role: '个人项目 · 作者',
      period: '2026.12 v0.1 · MIT 开源',
      summary:
        '单机可运行的短视频推荐 v0.1：4 路召回并行 → 配额融合 → 规则排序 → 过滤重排 → 热门兜底；MovieLens 1M 公开数据 + 合成回放，不含公司或客户数据。',
      points: [
        '4 路召回并行，单路 20ms 超时、整体 120ms 兜底；200 用户回放 0 fallback。',
        '51 个测试；两轮 1000 QPS × 30s 本机压测 0 错误，P99 12.65 / 6.40 ms；32 并发闭环 2603.2 QPS。短时单实例，非生产 SLA。',
        'H2 持久化；无 Redis / MySQL / 向量召回 / LTR / A/B；仅 GET /recommend 路径，时间线为合成回放。',
      ],
      stack: ['Java 17', 'Spring Boot', 'H2', 'Maven', 'JUnit 5', 'MockMvc'],
      href: '/projects/video-rec/',
      external: 'https://github.com/mario-ai-mrl/videorec',
    },
    {
      id: 'ai-ask-data',
      name: 'AI 问数',
      role: '个人项目 · 作者',
      period: '2026.12 v0.1 · MIT 开源',
      summary:
        '语义层上的离线 ERP 问数 v0.1：中文问题 → 确定性规则规划 → 参数化只读 SQL → H2 执行；不调用 LLM，合成演示数据，不含真实客户数据。',
      points: [
        '22 表 / 9,736 行、22 实体 / 22 指标 / 13 个分组查询；50 题覆盖 40/50，覆盖内 40/40 通过，10 题按预期 UNSUPPORTED。',
        '43 个测试通过，28/28 ANSWERED 经独立 seed SQL 复核；没有 LLM、登录鉴权与多轮，权限由请求自报。',
        '只读 SQL 网关用 JSQLParser 白名单、参数绑定、200 行上限与 3s 超时；未达到 ≥45/50 目标，不硬答。',
      ],
      stack: ['Java 21', 'Spring Boot', 'H2', 'JSQLParser', 'Maven', 'JUnit 5'],
      href: '/projects/ai-ask-data/',
      external: 'https://github.com/mario-ai-mrl/ai-ask-data',
    },
    {
      id: 'pet-commerce',
      name: '某宠物电商小程序',
      role: '后端负责人',
      period: '2023.04–2024.09',
      summary: 'B2C2C 宠物商城，支持个人卖家入驻、拼团、拍卖、直播带货与服务商分账。',
      points: [
        '负责后端架构与技术选型；对接微信支付 V3 完成支付、退款与服务商分账，接入腾讯云直播；设计拍卖与拼团的并发一致性及防超卖方案。',
        '带领 3 人后端团队；支撑 40+ 入驻卖家、约 1 万注册用户，支付与分账链路稳定运行 12 个月、零资损零分账差错；拍卖峰值 80 QPS，未出现超卖。',
      ],
      stack: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'WeChat Pay V3', 'Tencent Cloud Live'],
    },
    {
      id: 'liquor-retail',
      name: '某酒水零售微商城',
      role: '后端负责人',
      period: '2021.06–2023.03',
      summary: '面向酒水零售的 B2C 微商城，覆盖 H5 / 微信小程序 / App 三端，支持商品、订单、营销活动与首页可视化配置，并对接多套 CRM / ERP。',
      points: [
        '作为项目负责人统筹需求与交付节奏，负责架构、商品 / 订单 / 营销活动（砍价、拼团、抽奖）/ 首页配置及多套 CRM / ERP 对接与数据同步。',
        '支撑 5 万注册用户、日均 500+ 单、大促峰值 3000+ 单；营销峰值 300 QPS、P99 < 200ms；新玩法上线 5→2 天，10 万条/日同步成功率 99.9%。',
      ],
      stack: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'CRM / ERP 集成'],
    },
    {
      id: 'study-tour',
      name: '某研学旅游小程序',
      role: 'Java 后端开发',
      period: '2020.10–2021.05',
      summary: '面向研学旅游业务的微信小程序商城，覆盖线路、报名、订单与支付流程，并打通企业 Azure AD。',
      points: [
        '完成既有系统改造与后端接口重构；基于 Spring Security + OAuth2 对接 Azure AD 实现企业级单点登录。',
        '重构按钮级权限模型（用户-角色-资源-按钮）与统一权限校验，清零越权问题；系统改造两个月并顺利上线。',
      ],
      stack: ['Java', 'Spring Boot', 'Spring Security', 'OAuth2', 'Azure AD'],
    },
    {
      id: 'music-education-app',
      name: '某音乐教育 App',
      role: 'Java 开发工程师',
      period: '2018.08–2020.09',
      summary: '推广与普及流行唱法的音乐教育学习平台，后端采用模块化架构，支撑 App 课程学习与后台教学管理。',
      points: [
        '基于 Spring Boot 开发主站、教务管理、老师后台；JOOQ ORM + Flyway；参与 SonarQube 规范检查与 Jenkins + Git 自动部署。',
        '在 Linux 环境下开发调试，参与代码互审与线上问题修复；线上 bug 平均 1 小时内定位修复。',
      ],
      stack: ['Java', 'Spring Boot', 'JOOQ', 'Flyway', 'Jenkins', 'SonarQube'],
    },
  ] as ResumeProject[],
  education: {
    school: '南京工程学院',
    degree: '本科',
    major: '计算机应用技术',
    period: '2015–2019',
  },
} as const;
