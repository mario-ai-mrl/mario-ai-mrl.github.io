export interface Principle {
  number: string;
  title: string;
  body: string;
  tag: string;
  href: string;
}

export const PRINCIPLES: Principle[] = [
  {
    number: '01',
    title: '先把上下文凑齐，再让模型判断。',
    body: 'AI Debug Assistant 的取舍：把当前文件、堆栈、Git diff 和相关 Loki 日志放在同一个问题里；发送前由我确认，补丁先看 diff，再决定是否应用。上下文不完整，模型只会更快地猜错。',
    tag: 'AI Debug Assistant / MIT 开源',
    href: '/projects/ai-debug-assistant/',
  },
  {
    number: '02',
    title: '先让链路稳定，再谈 AI 加成。',
    body: '某宠物电商小程序的支付与分账链路，用的是最朴素的工程手段：幂等、对账、并发控制与失败补偿。拍卖单场峰值 80 QPS 未超卖，支付与分账连续 12 个月零资损，靠的不是模型，是把一致性和边界做进系统里。',
    tag: '某宠物电商小程序 / 12 个月 · 零资损',
    href: '/resume/',
  },
  {
    number: '03',
    title: '先承认边界，再写下一步。',
    body: 'VideoRec 和 AI 问数还没开始，只有设计目标：150ms、45/50、零越权都是计划里要验证的线，不是实测结果。先把边界和验收标准写清楚，再决定做不做、怎么做。',
    tag: '计划项目 / 目标与结果分开',
    href: '/projects/',
  },
];

export interface EvidenceItem {
  id: string;
  name: string;
  kind: string;
  description: string;
  status: 'building' | 'queued' | 'planned';
  when: string;
  tags: string[];
}

export const EVIDENCE_CHAIN: EvidenceItem[] = [
  {
    id: 'E-01',
    name: 'SafeSQL Guard',
    kind: '开源组件',
    description: '把 AI 问数里最难复用的安全部分单独拆出来：只读 SQL、租户行级过滤、超时与行数上限，外加一套越权测试集。',
    status: 'planned',
    when: '待排期',
    tags: ['SQL AST', '租户隔离', '越权测试集'],
  },
  {
    id: 'E-02',
    name: 'RecEval',
    kind: '开源组件',
    description: '面向推荐系统的离线评测小工具：Recall@K、NDCG@K、按用户活跃度分桶，以及 bootstrap 置信区间。',
    status: 'planned',
    when: '待排期',
    tags: ['离线评测', '分桶分析', '置信区间'],
  },
  {
    id: 'E-03',
    name: 'Public benchmark',
    kind: '公开复现',
    description: '用公开数据集跑通一条可复现 baseline，把数据切分、随机种子、超参和指标完整写进 README。',
    status: 'planned',
    when: '待排期',
    tags: ['MovieLens', '可复现', 'Baseline'],
  },
  {
    id: 'E-04',
    name: 'Upstream contributions',
    kind: '上游贡献',
    description: '围绕实际踩到的问题，向 Spring AI、LangChain4j、RecBole 等提交 2–3 个有测试的小 PR，而不是为了头像墙刷 commit。',
    status: 'planned',
    when: '待排期',
    tags: ['Spring AI', 'LangChain4j', 'RecBole'],
  },
];

export const BUILD_LOG = [
  {
    date: '2026.09',
    phase: 'MIT 开源',
    title: 'AI Debug Assistant：先让排障上下文完整',
    detail: 'IntelliJ IDEA 插件：代码、堆栈、Git diff 与 Loki 日志交给所选 LLM；补丁先看 diff，再确认应用。已以 MIT License 开源；当前没有自动化测试或量化评测数据。',
    state: 'done',
  },
  {
    date: '待排期',
    phase: '计划',
    title: 'VideoRec：从 0 开始，先把 5 路召回链路跑通',
    detail: '尚未开始，没有代码、仓库或实测数据。设计目标：5 路召回 → 粗排 → 重排 → 降级，P99 < 150ms、单机 1000 QPS。',
    state: 'next',
  },
  {
    date: '待排期',
    phase: '计划',
    title: 'AI 问数：50 道题先于漂亮界面',
    detail: '尚未开始。计划围绕 22 张模拟表、10 类脏数据坑与只读 SQL 守卫，目标 ≥45/50 且零越权。',
    state: 'later',
  },
  {
    date: '待排期',
    phase: '计划',
    title: '可复用组件与上游 PR',
    detail: '规划中：拆出 SafeSQL Guard、RecEval，再围绕真实踩到的问题向上游提交小而完整的修复。',
    state: 'later',
  },
  {
    date: '待排期',
    phase: '计划',
    title: '公开复现与复盘',
    detail: '规划中：公开数据集 baseline、失败案例与一份诚实的项目复盘。',
    state: 'later',
  },
];

export const STACK_GROUPS = [
  {
    label: '后端与数据',
    items: ['Java 8 / 11', 'Spring Boot', 'Spring Cloud Alibaba', 'MySQL', 'PostgreSQL', 'Redis / Redisson', 'RocketMQ', 'Kafka', 'Elasticsearch'],
  },
  {
    label: 'AI 与工具',
    items: ['IntelliJ Plugin SDK', 'MCP', 'DeepSeek', 'OpenAI-compatible APIs', 'Ollama', 'Loki / LogQL', 'Claude Code', 'Cursor'],
  },
  {
    label: '工程与交付',
    items: ['Docker', 'Linux', 'Nginx', 'Jenkins', 'GitLab CI', 'SonarQube', 'Flyway', 'SkyWalking', 'ELK', 'JOOQ', 'MyBatis-Plus'],
  },
];

export const UPSTREAM_TARGETS = [
  {
    repo: 'spring-projects/spring-ai',
    url: 'https://github.com/spring-projects/spring-ai',
    why: 'AI 问数会用 Spring AI Alibaba 的抽象；从文档缺口、可复现 bug 和测试开始。',
    direction: '文档 / 测试 / 小修复',
    status: '尚未开始',
  },
  {
    repo: 'langchain4j/langchain4j',
    url: 'https://github.com/langchain4j/langchain4j',
    why: 'Java 生态里最活跃的 LLM 应用框架之一；关注 SQL / RAG 相关的边界行为。',
    direction: '边界 case / 测试',
    status: '尚未开始',
  },
  {
    repo: 'RUCAIBox/RecBole',
    url: 'https://github.com/RUCAIBox/RecBole',
    why: '公开复现会直接用到；优先修文档与可复现性问题，再考虑模型或评测扩展。',
    direction: '复现问题 / 评测脚本',
    status: '尚未开始',
  },
];

export const CONTRIBUTION_LADDER = [
  {
    step: '01',
    title: '先公开一个能用的东西',
    body: 'AI Debug Assistant 已以 MIT License 开源：README 写清功能、安装、配置和边界。当前还没有自动化测试或量化评测数据，这些缺口同样写在明面上。',
  },
  {
    step: '02',
    title: '把复用边界讲清楚',
    body: '下一步补测试、issue 模板和 release note，让代码真正能被别人使用。MIT 允许修改与再分发；没有测试、说不清边界的 PR 仍然会被拒绝。',
  },
  {
    step: '03',
    title: '再拆组件、报上游',
    body: 'VideoRec 和 AI 问数尚未开始。若启动，再把可复用部分拆成 SafeSQL Guard、RecEval，围绕真实问题向 Spring AI / LangChain4j / RecBole 提交小 PR。现在没有上游 PR。',
  },
];

export const ABOUT_FACTS = [
  { label: '现在', value: '已开源 1 个 AI 项目（MIT），2 个计划中' },
  { label: '方向', value: 'AI 应用 · Java 后端 · 全栈' },
  { label: '地点', value: '深圳 · 一线城市均可' },
  { label: '状态', value: '已离职 · 随时可到岗' },
];

/** Facts about the one real public repository, now released under the MIT License. */
export const AI_DEBUG_REPO = {
  name: 'AI Debug Assistant',
  repo: 'https://github.com/mario-ai-mrl/ai-debug-assistant',
  href: '/projects/ai-debug-assistant/',
  projectId: 'ai-debug-assistant',
  status: 'MIT 开源',
  license: 'MIT License · OSI 开源',
  summary:
    'IntelliJ IDEA 排障插件：把编辑区代码、堆栈代码片段、Git diff 与 Loki 日志交给所选 LLM，输出疑似故障点与 unified diff 修复建议。',
  facts: [
    { value: '4 类', label: '上下文', note: '代码 / 堆栈 / Git diff / Loki' },
    { value: '4 家', label: '模型后端', note: 'DeepSeek / OpenAI / Ollama / 自定义' },
    { value: '0', label: '自建服务端', note: '无账号系统，无自建遥测' },
  ],
};

/** Public notes shown on /about/ now that the launch checklist is resolved. */
export const PUBLIC_NOTES = [
  {
    no: '01',
    title: '公司名与项目名已脱敏',
    detail:
      '工作经历中的公司名与项目名按要求以行业代称显示；业绩数字保留简历原始口径，不放截图，可在面试中进一步说明。',
  },
  {
    no: '02',
    title: '项目进度如实标注',
    detail:
      'AI Debug Assistant 已以 MIT 开源；VideoRec 与 AI 问数尚未开始，只有设计方案，没有代码、仓库或实测数据。',
  },
  {
    no: '03',
    title: '城市与到岗时间',
    detail:
      '现居深圳，一线城市均可；已离职，可随时到岗。',
  },
];
