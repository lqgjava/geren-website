"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/shared/glass-card"
import { TechBadgeGroup } from "@/components/shared/tech-badge"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"

const featuredProjects = [
  {
    id: "1",
    title: "AI 智能助手平台",
    description: "基于 GPT-4 的智能对话平台，支持多模态交互、知识库管理和自定义 AI 工作流。",
    image: "/images/projects/ai-assistant.jpg",
    tags: ["Next.js", "TypeScript", "OpenAI", "Prisma", "TailwindCSS"],
    github: "https://github.com/alexchen/ai-assistant",
    demo: "https://ai-assistant-demo.vercel.app",
  },
  {
    id: "2",
    title: "实时协作白板",
    description: "支持多人实时协作的在线白板工具，具有无限画布、丰富的绘图工具和版本历史。",
    image: "/images/projects/whiteboard.jpg",
    tags: ["React", "Socket.io", "Canvas API", "Node.js", "Redis"],
    github: "https://github.com/alexchen/collab-whiteboard",
    demo: "https://whiteboard-demo.vercel.app",
  },
  {
    id: "3",
    title: "电商数据分析平台",
    description: "为电商企业提供的数据可视化和分析平台，支持实时数据监控和智能报表生成。",
    image: "/images/projects/analytics.jpg",
    tags: ["Vue.js", "D3.js", "Python", "FastAPI", "PostgreSQL"],
    github: "https://github.com/alexchen/ecommerce-analytics",
    demo: "https://analytics-demo.vercel.app",
  },
]

export function FeaturedProjects() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInOnScroll className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              精选<span className="text-gradient">项目</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              探索我最近完成的一些项目，涵盖人工智能、实时协作和数据可视化等领域
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-full group w-fit">
            <Link href="/projects">
              查看全部
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </FadeInOnScroll>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <FadeInOnScroll key={project.id} delay={index * 0.1}>
              <GlassCard className="group h-full flex flex-col" glow>
                {/* Image */}
                <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
                  <div className="absolute inset-0 bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">项目截图</span>
                  </div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-center justify-center gap-4">
                    <Button size="sm" variant="secondary" asChild className="rounded-full">
                      <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        预览
                      </Link>
                    </Button>
                    <Button size="sm" variant="outline" asChild className="rounded-full">
                      <Link href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        源码
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-gradient transition-all">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">
                    {project.description}
                  </p>
                  <TechBadgeGroup tags={project.tags} maxTags={4} />
                </div>
              </GlassCard>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
