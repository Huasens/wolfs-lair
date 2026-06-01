/**
 * 全站内容数据集中管理
 * 后期修改文案 / 增减内容，只改这里即可，无需改动组件。
 */

export type TabKey = "home" | "furry" | "projects" | "hobbies";

export const TABS: { key: TabKey; label: string }[] = [
  { key: "home", label: "主页个人信息" },
  { key: "furry", label: "furry 相关" },
  { key: "projects", label: "vibe coding 项目" },
  { key: "hobbies", label: "兴趣爱好" },
];

/** 侧边栏头部的身份信息 */
export const profile = {
  name: "你的名字",
  handle: "@your_handle",
  role: "全栈开发者 / 创作者",
  avatarText: "ME",
  location: "中国 · 远程",
};

/* ============ 主页：个人信息 ============ */

export const intro = {
  greeting: "你好，我是",
  name: "你的名字",
  tagline: "用代码把想法变成产品，也热爱设计与表达。",
  paragraphs: [
    "我是一名全栈开发者，专注于现代 Web 应用与交互体验。喜欢简洁、有质感的设计，也享受把复杂问题拆解成优雅方案的过程。",
    "工作之外，我活跃在 furry 社群，做一些 vibe coding 的小项目，也保持着摄影、音乐等爱好。",
  ],
};

/** 技能 / 技术栈，按分组展示 */
export const skills = [
  { group: "前端", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { group: "后端", items: ["Node.js", "Python", "PostgreSQL", "Prisma", "Redis"] },
  { group: "工具与其它", items: ["Git", "Docker", "Figma", "Vercel", "Linux"] },
];

/** 核心经历 / 时间线（主页用纵向列表） */
export const experiences = [
  {
    period: "2023 — 至今",
    title: "独立开发者 / 自由职业",
    org: "Freelance",
    desc: "为多个团队构建 Web 产品与设计系统，专注前端体验与工程化。",
  },
  {
    period: "2021 — 2023",
    title: "全栈工程师",
    org: "某科技公司",
    desc: "负责核心业务系统的前后端开发，主导多个从 0 到 1 的项目落地。",
  },
  {
    period: "2017 — 2021",
    title: "计算机科学 · 本科",
    org: "某大学",
    desc: "系统学习计算机基础，期间参与开源项目与多场黑客松。",
  },
];

/** 一些可量化的小数据，主页顶部展示 */
export const stats = [
  { value: "5+", label: "年开发经验" },
  { value: "30+", label: "完成项目" },
  { value: "12", label: "开源仓库" },
];

/** 联系方式 */
export const contacts = [
  { label: "邮箱", value: "hello@example.com", href: "mailto:hello@example.com", icon: "mail" },
  { label: "GitHub", value: "github.com/yourname", href: "https://github.com/", icon: "github" },
  { label: "Twitter", value: "@your_handle", href: "https://twitter.com/", icon: "twitter" },
  { label: "地区", value: "中国 · 远程", href: "", icon: "map" },
];

/* ============ furry 相关 ============ */

export const furry = {
  intro:
    "我是furry圈的一员。喜欢这个充满创造力和善意的社群，也在这里认识了很多有趣的朋友。",
  fursona: {
    name: "兽设名字",
    species: "物种 · 例如 狼 / 狐",
    colors: ["#F97316", "#1F2937", "#E5E5E5"],
    desc: "关于这只兽设的性格与故事的简短描述：开朗、好奇、喜欢深夜写代码。",
  },
  tags: ["兽设", "插画委托", "线下聚会", "社群活动", "毛茸茸"],
};

/* ============ vibe coding 项目（横向时间线） ============ */

export const projects = [
  {
    year: "2024",
    name: "项目 Aurora",
    tagline: "一个实时协作白板",
    desc: "基于 WebSocket 的多人协作工具，支持无限画布与实时光标。",
    stack: ["Next.js", "WebSocket", "Canvas"],
    link: "#",
  },
  {
    year: "2024",
    name: "项目 Echo",
    tagline: "AI 笔记助手",
    desc: "本地优先的笔记应用，集成大模型做摘要与问答。",
    stack: ["React", "SQLite", "LLM"],
    link: "#",
  },
  {
    year: "2023",
    name: "项目 Nimbus",
    tagline: "轻量级监控面板",
    desc: "为个人服务器打造的指标看板，简洁而信息密度高。",
    stack: ["Vue", "Go", "Grafana"],
    link: "#",
  },
  {
    year: "2023",
    name: "项目 Pixel",
    tagline: "像素画社区",
    desc: "面向像素艺术爱好者的分享平台，含在线编辑器。",
    stack: ["Svelte", "Node.js"],
    link: "#",
  },
  {
    year: "2022",
    name: "项目 Seed",
    tagline: "我的第一个开源库",
    desc: "一个小巧的工具函数库，意外收获了不少 star。",
    stack: ["TypeScript"],
    link: "#",
  },
];

/* ============ 兴趣爱好 ============ */

export const hobbies = [
  { emoji: "📷", title: "摄影", desc: "喜欢用镜头捕捉光影与日常的细节。" },
  { emoji: "🎵", title: "音乐", desc: "电子、后摇与 lo-fi 是写代码时的常驻 BGM。" },
  { emoji: "🎮", title: "游戏", desc: "独立游戏爱好者，偏爱叙事与解谜类。" },
  { emoji: "✏️", title: "绘画", desc: "偶尔画一些插画，记录灵感。" },
  { emoji: "📚", title: "阅读", desc: "科幻、设计与技术书籍的长期读者。" },
  { emoji: "🥾", title: "徒步", desc: "周末喜欢到山野里走走，给大脑放个假。" },
];
