# Alex Chen - 个人网站

一个现代化、高级感、具有科技感的个人网站，采用 Apple / Linear / Vercel 风格设计。

## 技术栈

- **框架**: [Next.js 15](https://nextjs.org/) (App Router)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **样式**: [TailwindCSS](https://tailwindcss.com/)
- **UI 组件**: [shadcn/ui](https://ui.shadcn.com/)
- **动画**: [Framer Motion](https://www.framer.com/motion/)
- **内容**: MDX + Contentlayer
- **部署**: [Vercel](https://vercel.com)

## 功能特性

### 页面

- **首页**: Hero 区域、精选项目、最新博客、技能预览
- **关于**: 个人简介、时间轴、工作经历、教育经历
- **项目**: 项目展示、分类筛选、搜索功能
- **博客**: MDX 支持、代码高亮、目录导航、阅读时间
- **技能**: 技能图谱、进度条、技术栈展示
- **联系**: 联系表单、社交媒体、微信二维码

### 设计特点

- 深色/浅色模式切换
- 动态渐变背景
- 毛玻璃效果
- 流畅的页面过渡动画
- 响应式设计
- SEO 优化

## 本地开发

```bash
# 克隆项目
git clone https://github.com/alexchen/personal-website.git
cd personal-website

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

## 构建部署

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 项目结构

```
app/                    # Next.js App Router
├── (main)/            # 主布局组
├── api/               # API 路由
├── globals.css        # 全局样式
├── layout.tsx         # 根布局
├── page.tsx           # 首页
├── about/             # 关于页面
├── projects/          # 项目页面
├── blog/              # 博客页面
├── skills/            # 技能页面
├── contact/           # 联系页面
components/            # 组件
├── ui/               # shadcn/ui 组件
├── layout/           # 布局组件
├── home/             # 首页组件
├── about/            # 关于组件
├── projects/         # 项目组件
├── blog/             # 博客组件
├── skills/           # 技能组件
├── contact/          # 联系组件
└── shared/           # 共享组件
content/               # 内容数据
├── data/             # 静态数据
├── projects/         # 项目 MDX
└── blog/             # 博客 MDX
lib/                   # 工具函数
public/                # 静态资源
```

## 自定义配置

### 站点信息

编辑 `content/data/site.ts` 修改站点基本信息。

### 关于页面

编辑 `content/data/about.ts` 修改个人经历和教育背景。

### 技能数据

编辑 `content/data/skills.ts` 修改技能列表和分类。

## 许可证

MIT License
