# 个人网站项目结构

```
geren/
├── app/                          # Next.js App Router
│   ├── (main)/                   # 主布局组
│   │   ├── layout.tsx            # 主布局
│   │   ├── page.tsx              # 首页
│   │   ├── about/
│   │   │   └── page.tsx          # 关于页面
│   │   ├── projects/
│   │   │   ├── page.tsx          # 项目列表
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # 项目详情
│   │   ├── blog/
│   │   │   ├── page.tsx          # 博客列表
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # 博客详情
│   │   ├── skills/
│   │   │   └── page.tsx          # 技能页面
│   │   └── contact/
│   │       └── page.tsx          # 联系页面
│   ├── api/                      # API 路由
│   │   └── contact/
│   │       └── route.ts          # 联系表单 API
│   ├── layout.tsx                # 根布局
│   ├── globals.css               # 全局样式
│   └── sitemap.ts                # 动态 sitemap
├── components/                   # 组件
│   ├── ui/                       # shadcn/ui 组件
│   ├── layout/                   # 布局组件
│   │   ├── navbar.tsx            # 导航栏
│   │   ├── footer.tsx            # 页脚
│   │   ├── mobile-nav.tsx        # 移动端导航
│   │   └── container.tsx         # 容器组件
│   ├── home/                     # 首页组件
│   │   ├── hero.tsx              # Hero 区域
│   │   ├── featured-projects.tsx # 精选项目
│   │   ├── latest-posts.tsx      # 最新博客
│   │   ├── skills-preview.tsx    # 技能预览
│   │   └── dynamic-background.tsx # 动态背景
│   ├── about/                    # 关于页面组件
│   │   ├── timeline.tsx          # 时间轴
│   │   ├── experience.tsx        # 工作经历
│   │   └── education.tsx         # 教育经历
│   ├── projects/                 # 项目组件
│   │   ├── project-card.tsx      # 项目卡片
│   │   ├── project-grid.tsx      # 项目网格
│   │   └── project-filter.tsx    # 项目筛选
│   ├── blog/                     # 博客组件
│   │   ├── post-card.tsx         # 文章卡片
│   │   ├── post-list.tsx         # 文章列表
│   │   ├── toc.tsx               # 目录
│   │   └── mdx-components.tsx    # MDX 组件
│   ├── skills/                   # 技能组件
│   │   ├── skill-card.tsx        # 技能卡片
│   │   ├── skill-chart.tsx       # 技能图表
│   │   └── skill-category.tsx    # 技能分类
│   ├── contact/                  # 联系组件
│   │   ├── contact-form.tsx      # 联系表单
│   │   └── social-links.tsx      # 社交链接
│   └── shared/                   # 共享组件
│       ├── motion/               # 动画组件
│       │   ├── fade-in.tsx       # 淡入动画
│       │   ├── slide-in.tsx      # 滑入动画
│       │   └── stagger.tsx       # 交错动画
│       ├── gradient-text.tsx     # 渐变文字
│       ├── glass-card.tsx        # 毛玻璃卡片
│       └── tech-badge.tsx        # 技术标签
├── content/                      # 内容数据
│   ├── projects/                 # 项目数据
│   │   └── *.mdx                 # 项目 MDX 文件
│   ├── blog/                     # 博客数据
│   │   └── *.mdx                 # 博客 MDX 文件
│   └── data/                     # 静态数据
│       ├── about.ts              # 关于页面数据
│       ├── skills.ts             # 技能数据
│       └── site.ts               # 站点配置
├── lib/                          # 工具函数
│   ├── utils.ts                  # 通用工具
│   ├── mdx.ts                    # MDX 处理
│   └── seo.ts                    # SEO 工具
├── hooks/                        # 自定义 Hooks
│   ├── use-scroll.ts             # 滚动监听
│   ├── use-theme.ts              # 主题切换
│   └── use-media-query.ts        # 媒体查询
├── types/                        # TypeScript 类型
│   ├── index.ts                  # 主类型
│   ├── project.ts                # 项目类型
│   └── blog.ts                   # 博客类型
├── public/                       # 静态资源
│   ├── images/                   # 图片
│   │   ├── projects/             # 项目截图
│   │   ├── blog/                 # 博客封面
│   │   └── avatar/               # 头像
│   ├── resume.pdf                # 简历
│   └── wechat-qr.png             # 微信二维码
├── styles/                       # 样式
│   └── prism.css                 # 代码高亮
├── next.config.js                # Next.js 配置
├── tailwind.config.ts            # Tailwind 配置
├── tsconfig.json                 # TypeScript 配置
├── contentlayer.config.ts        # Contentlayer 配置
└── package.json                  # 依赖
```

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS
- **UI**: shadcn/ui
- **动画**: Framer Motion
- **内容**: MDX + Contentlayer
- **部署**: Vercel

## 设计特点

1. **极简科技风格** - 类似 Apple / Linear / Vercel
2. **深色模式** - 优雅的深色主题
3. **动态渐变** - 流动的渐变背景
4. **毛玻璃效果** - Glassmorphism 设计
5. **流畅动画** - 微交互和页面过渡
6. **响应式设计** - 完美适配所有设备
