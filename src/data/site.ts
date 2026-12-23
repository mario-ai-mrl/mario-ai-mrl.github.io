/**
 * One place for who you are, how to reach you and what the site says.
 * Facts are filled from the resume supplied on 2026-12-23. The public version
 * anonymizes company and project names while keeping resume-stated results.
 */
export const SITE = {
  draft: false,
  draftNotice: '公开版 v1.1 · 三个 AI 项目已开源，公司与项目名称已脱敏',
  updatedAt: '2026-12-23',
  name: '马睿隆',
  nameEn: 'Mario',
  initials: 'M',
  role: 'AI 应用工程师 · Java 后端',
  location: '深圳',
  targetCities: '深圳 · 一线城市均可',
  availability: '已离职 · 随时可到岗',
  availabilityDetail: 'AI 应用 / Java 后端 / 全栈 · 深圳 / 一线城市均可',
  email: '774328384@qq.com',
  emailIsPlaceholder: false,
  nav: [
    { label: '项目', href: '/projects/' },
    { label: '开源贡献', href: '/contributions/' },
    { label: '关于', href: '/about/' },
    { label: '文章', href: '/writing/' },
    { label: '简历', href: '/resume/' },
  ],
  socials: [
    {
      label: 'GitHub',
      handle: 'mario-ai-mrl',
      href: 'https://github.com/mario-ai-mrl',
    },
    {
      label: '邮箱',
      handle: '774328384@qq.com',
      href: 'mailto:774328384@qq.com',
    },
  ],
  focus: ['AI 应用工程', 'Java 后端', '全栈开发'],
  targetRoles: ['AI 应用（RAG / NL2SQL / IDE 工具）', 'Java 后端 / 全栈开发'],
  current: '已开源 AI Debug Assistant、VideoRec v0.1 与 AI 问数 v0.1（均 MIT）；下一步拆可复用组件与上游 PR',
  closing: '如果你正在招 AI 应用或 Java 后端方向的人，欢迎聊聊怎么把系统落地。',
} as const;

export const PAGE_INDEX: Record<string, { no: string; en: string; zh: string }> = {
  '/projects/': { no: '01', en: 'Selected work', zh: '项目' },
  '/contributions/': { no: '02', en: 'Open source', zh: '开源贡献' },
  '/about/': { no: '03', en: 'About', zh: '关于' },
  '/writing/': { no: '04', en: 'Notes', zh: '文章' },
  '/resume/': { no: '05', en: 'Resume', zh: '简历' },
  '/contact/': { no: '06', en: 'Contact', zh: '联系' },
};
