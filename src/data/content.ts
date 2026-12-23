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
    body: 'VideoRec v0.1 没有先追模型分数：4 路召回并行，单路 20ms 超时、整体 120ms 兜底，失败时回退热门 Top200。两轮 1000 QPS × 30s 压测 0 错误，P99 12.65 / 6.40 ms——本机单实例、短时、非独占实测，不是生产 SLA。',
    tag: 'VideoRec / 1000 QPS × 30s 实测',
    href: '/projects/video-rec/',
  },
  {
    number: '03',
    title: '先承认边界，再写下一步。',
    body: 'AI 问数 v0.1 没把 50 题说成 50 题全过：40 题有覆盖且 40/40 通过，剩余 10 题如实返回 UNSUPPORTED；没有 LLM，也没有登录鉴权，orgIds 与 permissions 由请求自报。边界写清楚，再谈下一步。',
    tag: 'AI 问数 / 覆盖 40/50 · 不硬答',
    href: '/projects/ai-ask-data/',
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
    description: 'AI 问数 v0.1 已经内建只读 SQL 校验、表 / 列白名单与参数绑定；下一步把 AST 检查、组织过滤和越权测试集拆成独立组件。',
    status: 'planned',
    when: '待排期',
    tags: ['SQL AST', '组织隔离', '越权测试集'],
  },
  {
    id: 'E-02',
    name: 'RecEval',
    kind: '开源组件',
    description: 'VideoRec v0.1 已有压测与 200 用户回放脚本；下一步把 Recall@K、NDCG@K、活跃度分桶与 bootstrap 置信区间抽成通用评测小工具。',
    status: 'planned',
    when: '待排期',
    tags: ['离线评测', '分桶分析', '置信区间'],
  },
  {
    id: 'E-03',
    name: 'Public benchmark 2.0',
    kind: '公开复现',
    description: 'VideoRec 已有固定 seed 的 MovieLens 1M 复现实验与原始结果；下一步补跨机器复现、长稳与混合读写，把步骤整理成可复用 baseline。',
    status: 'planned',
    when: '待排期',
    tags: ['MovieLens', '跨机器', '长稳'],
  },
  {
    id: 'E-04',
    name: 'Upstream contributions',
    kind: '上游贡献',
    description: '围绕两个 v0.1 里真实踩到的问题，向 Spring AI、LangChain4j、RecBole 等提交 2–3 个有测试的小 PR；目前仍为 0。',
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
    date: '2026.12',
    phase: 'v0.1 已开源',
    title: 'VideoRec：4 路召回跑到 1000 QPS',
    detail: '两轮 1000 QPS × 30s 本机压测 0 错误，P99 12.65 / 6.40 ms；200 用户回放 0 兜底。没有 Redis、向量召回或学习排序。短时、单实例、非独占实测，不是生产 SLA。',
    state: 'done',
  },
  {
    date: '2026.12',
    phase: 'v0.1 已开源',
    title: 'AI 问数：50 题里，40 题有答案',
    detail: '22 表 / 9,736 行、22 个实体与指标、13 个分组查询；覆盖 40/50（覆盖内 40/40），10 题如实返回 UNSUPPORTED；43 个测试通过，28 个 ANSWERED 有独立 seed SQL 复核。没有 LLM，也没有登录鉴权。',
    state: 'done',
  },
  {
    date: '待排期',
    phase: '下一步',
    title: '可复用组件与上游 PR',
    detail: '从两个 v0.1 里拆 SafeSQL Guard、RecEval，并向 Spring AI / LangChain4j / RecBole 提交小而完整的修复；目前上游 PR 为 0。',
    state: 'later',
  },
  {
    date: '待排期',
    phase: '之后',
    title: '更长的稳定性与公开复盘',
    detail: '在现有短时压测和 200 用户回放之外，补跨机器复现、长稳、混合读写，以及一次把失败也写清楚的复盘。',
    state: 'later',
  },
];

export const STACK_GROUPS = [
  {
    label: '后端与数据',
    items: ['Java 8 / 11 / 17 / 21', 'Spring Boot 3', 'Spring Cloud Alibaba', 'MySQL / H2', 'PostgreSQL', 'Redis / Redisson', 'RocketMQ', 'Kafka', 'Elasticsearch', 'Maven', 'JUnit 5'],
  },
  {
    label: 'AI 与工具',
    items: ['IntelliJ Plugin SDK', 'MCP', 'DeepSeek', 'OpenAI-compatible APIs', 'Ollama', 'Loki / LogQL', 'NL2SQL / 语义层', 'Claude Code', 'Cursor'],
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
    why: 'AI 问数 v0.1 还没接入 LLM；后续接入 Spring AI 时，从文档缺口、可复现 bug 和测试开始。',
    direction: '文档 / 测试 / 小修复',
    status: '尚未开始',
  },
  {
    repo: 'langchain4j/langchain4j',
    url: 'https://github.com/langchain4j/langchain4j',
    why: 'Java 生态里最活跃的 LLM 应用框架之一；关注 SQL / RAG 相关的边界行为，先报问题再写 PR。',
    direction: '边界 case / 测试',
    status: '尚未开始',
  },
  {
    repo: 'RUCAIBox/RecBole',
    url: 'https://github.com/RUCAIBox/RecBole',
    why: 'VideoRec v0.1 的召回是自研的，没有使用 RecBole；看它的离线评测与复现问题，作为后续公开复现的参考。',
    direction: '复现问题 / 评测脚本',
    status: '尚未开始',
  },
];

export const CONTRIBUTION_LADDER = [
  {
    step: '01',
    title: '先公开一个能用的东西',
    body: 'AI Debug Assistant、VideoRec v0.1 与 AI 问数 v0.1 都以 MIT License 开源。README 写清 Quick start、实测、限制和许可证；不是只放截图。',
  },
  {
    step: '02',
    title: '把复用边界讲清楚',
    body: '测试、README、许可证与已知限制要跟代码同仓。三个项目目前分别有 0 / 51 / 43 个自动化测试——AI Debug Assistant 的测试缺口也写在明面上。',
  },
  {
    step: '03',
    title: '再拆组件、报上游',
    body: '从两个 v0.1 里拆 SafeSQL Guard、RecEval，围绕真实问题向 Spring AI / LangChain4j / RecBole 提交小 PR。当前没有上游 PR。',
  },
];

export const ABOUT_FACTS = [
  { label: '现在', value: '已开源 3 个 AI 项目（均 MIT）' },
  { label: '方向', value: 'AI 应用 · Java 后端 · 全栈' },
  { label: '地点', value: '深圳 · 一线城市均可' },
  { label: '状态', value: '已离职 · 随时可到岗' },
];

/** Facts about the IntelliJ plugin, released under the MIT License. */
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

/** Facts about the runnable VideoRec v0.1 recommendation service. */
export const VIDEOREC_REPO = {
  name: 'VideoRec',
  repo: 'https://github.com/mario-ai-mrl/videorec',
  href: '/projects/video-rec/',
  projectId: 'video-rec',
  status: 'v0.1 已开源',
  license: 'MIT License · OSI 开源',
  summary:
    '单机可运行的短视频推荐 MVP：4 路召回并行、配额融合、规则排序、过滤重排与热门兜底，H2 持久化，带 51 个测试和可复现压测。',
  facts: [
    { value: '1000 QPS', label: '两轮 × 30s 实测', note: '0 错误 · P99 12.65 / 6.40 ms' },
    { value: '51/51', label: '自动化测试', note: 'JUnit 5 + MockMvc' },
    { value: '4 路', label: '召回', note: 'hot / itemcf / tag / new' },
  ],
};

/** Facts about the runnable AI 问数 v0.1 semantic-layer NL2SQL service. */
export const AI_ASK_REPO = {
  name: 'AI 问数',
  repo: 'https://github.com/mario-ai-mrl/ai-ask-data',
  href: '/projects/ai-ask-data/',
  projectId: 'ai-ask-data',
  status: 'v0.1 已开源',
  license: 'MIT License · OSI 开源',
  summary:
    '语义层上的离线 ERP 问数 v0.1：中文问题 → 确定性规则规划 → 参数化只读 SQL → H2 执行。22 张表、40/50 题有覆盖，不调用 LLM。',
  facts: [
    { value: '40/50', label: '覆盖', note: '覆盖内 40/40 · 10 题 UNSUPPORTED' },
    { value: '22 表', label: 'ERP 数据', note: '9,736 行 · 22 个指标' },
    { value: '43/43', label: '自动化测试', note: '另有 28/28 seed oracle 复核' },
  ],
};

export const OPEN_SOURCE_REPOS = [AI_DEBUG_REPO, VIDEOREC_REPO, AI_ASK_REPO];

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
      'AI Debug Assistant、VideoRec 与 AI 问数均已以 MIT 开源。VideoRec 与 AI 问数都是 v0.1：功能、未实现范围与实测限制都写在项目页与仓库 README。',
  },
  {
    no: '03',
    title: '城市与到岗时间',
    detail:
      '现居深圳，一线城市均可；已离职，可随时到岗。',
  },
];
