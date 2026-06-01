# 个人网站 · Personal Website

基于 Next.js 的个人网站，采用左侧垂直选项卡 + 右侧内容区的布局，深色橙调风格。

## 技术栈

- **Next.js 14**（App Router）
- **Tailwind CSS** — 样式
- **shadcn 风格组件** — UI 基础组件
- **Framer Motion** — 页面切换与入场动画
- **lucide-react** — 图标
- **TypeScript**

## 功能

- 左侧固定侧边栏，四个选项卡：主页个人信息、furry 相关、vibe coding 项目、兴趣爱好
- 当前选项卡有橙色竖条标识，内容区平滑切换
- vibe coding 项目页采用横向滚动时间线
- 移动端侧边栏可收起为抽屉

## 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)。

## 其它命令

```bash
npm run build   # 生产构建
npm run start   # 启动生产服务器（需先 build）
npm run lint    # 代码检查
```

## 修改内容

所有文案数据集中在 `lib/data.ts`，修改个人信息、技能、项目、爱好等内容只需编辑这个文件，无需改动组件。

## 目录结构

```
personal-website/
├─ app/                  # 页面入口、布局、全局样式
│  ├─ layout.tsx
│  ├─ page.tsx           # 主控：state 切换 + 动画
│  └─ globals.css
├─ components/
│  ├─ sidebar.tsx        # 侧边栏
│  ├─ section-shell.tsx  # 入场动画包装
│  ├─ sections/          # 四个页面内容
│  └─ ui/                # 基础组件（card/badge/button 等）
└─ lib/
   ├─ data.ts            # 内容数据
   └─ utils.ts           # 工具函数
```
