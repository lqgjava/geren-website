import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink, Github, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/shared/glass-card"
import { TechBadgeGroup } from "@/components/shared/tech-badge"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"
import { formatDate } from "@/lib/utils"

// Mock project data - in real app, this would come from contentlayer
const projects = [
  {
    id: "1",
    title: "AI 智能助手平台",
    description: "基于 GPT-4 的智能对话平台，支持多模态交互、知识库管理和自定义 AI 工作流。",
    content: `
## 项目概述

这是一个企业级的 AI 智能助手平台，旨在帮助团队提高工作效率。平台集成了最先进的 GPT-4 模型，并提供了丰富的功能：

### 核心功能

- **智能对话**：基于 GPT-4 的自然语言交互
- **知识库管理**：支持上传文档、网页等内容构建专属知识库
- **多模态支持**：文本、图片、语音等多种输入方式
- **工作流编排**：可视化界面自定义 AI 工作流程
- **团队协作**：支持多用户、权限管理

### 技术栈

- **前端**：Next.js 14, TypeScript, TailwindCSS, Framer Motion
- **后端**：Node.js, Express, Prisma ORM
- **数据库**：PostgreSQL, Redis
- **AI**：OpenAI API, LangChain
- **部署**：Docker, Kubernetes, AWS

### 项目亮点

1. 实现了流式响应，提供流畅的对话体验
2. 采用微服务架构，支持水平扩展
3. 实现了 RAG（检索增强生成）系统
4. 完整的用户认证和权限管理
    `,
    image: "/images/projects/ai-assistant.jpg",
    tags: ["Next.js", "TypeScript", "OpenAI", "Prisma", "TailwindCSS"],
    category: "Web 应用",
    github: "https://github.com/alexchen/ai-assistant",
    demo: "https://ai-assistant-demo.vercel.app",
    slug: "ai-assistant",
    date: "2024-01-15",
  },
]

interface ProjectPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) {
    return {
      title: "项目未找到",
    }
  }
  return {
    title: project.title,
    description: project.description,
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <FadeInOnScroll>
          <Button variant="ghost" asChild className="mb-8 group">
            <Link href="/projects">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              返回项目列表
            </Link>
          </Button>
        </FadeInOnScroll>

        {/* Header */}
        <FadeInOnScroll className="mb-12">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <span className="text-sm text-muted-foreground mb-2 block">
                {project.category}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                {project.title}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              {project.github && (
                <Button variant="outline" asChild className="rounded-full">
                  <Link href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    源码
                  </Link>
                </Button>
              )}
              {project.demo && (
                <Button asChild className="rounded-full">
                  <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    在线预览
                  </Link>
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(project.date)}
            </span>
          </div>
        </FadeInOnScroll>

        {/* Image */}
        <FadeInOnScroll delay={0.1} className="mb-12">
          <div className="aspect-video rounded-2xl overflow-hidden bg-muted">
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-muted-foreground">{project.title} 截图</span>
            </div>
          </div>
        </FadeInOnScroll>

        {/* Tags */}
        <FadeInOnScroll delay={0.2} className="mb-12">
          <TechBadgeGroup tags={project.tags} />
        </FadeInOnScroll>

        {/* Content */}
        <FadeInOnScroll delay={0.3}>
          <GlassCard className="p-8">
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <div className="whitespace-pre-wrap">{project.content}</div>
            </div>
          </GlassCard>
        </FadeInOnScroll>
      </div>
    </div>
  )
}
