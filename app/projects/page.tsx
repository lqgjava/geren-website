"use client"

import { useState } from "react"
import { Metadata } from "next"
import { ProjectCard } from "@/components/projects/project-card"
import { ProjectFilter } from "@/components/projects/project-filter"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"

// Mock projects data - in real app, this would come from contentlayer
const allProjects = [
  {
    id: "1",
    title: "AI 智能助手平台",
    description: "基于 GPT-4 的智能对话平台，支持多模态交互、知识库管理和自定义 AI 工作流。采用微服务架构，支持高并发访问。",
    tags: ["Next.js", "TypeScript", "OpenAI", "Prisma", "TailwindCSS"],
    category: "Web 应用",
    github: "https://github.com/alexchen/ai-assistant",
    demo: "https://ai-assistant-demo.vercel.app",
    slug: "ai-assistant",
  },
  {
    id: "2",
    title: "实时协作白板",
    description: "支持多人实时协作的在线白板工具，具有无限画布、丰富的绘图工具和版本历史。使用 WebSocket 实现实时同步。",
    tags: ["React", "Socket.io", "Canvas API", "Node.js", "Redis"],
    category: "Web 应用",
    github: "https://github.com/alexchen/collab-whiteboard",
    demo: "https://whiteboard-demo.vercel.app",
    slug: "collab-whiteboard",
  },
  {
    id: "3",
    title: "电商数据分析平台",
    description: "为电商企业提供的数据可视化和分析平台，支持实时数据监控和智能报表生成。集成多种数据源。",
    tags: ["Vue.js", "D3.js", "Python", "FastAPI", "PostgreSQL"],
    category: "Web 应用",
    github: "https://github.com/alexchen/ecommerce-analytics",
    demo: "https://analytics-demo.vercel.app",
    slug: "ecommerce-analytics",
  },
  {
    id: "4",
    title: "React 组件库",
    description: "一套现代化的 React UI 组件库，包含 50+ 组件，支持主题定制和暗色模式。完全使用 TypeScript 编写。",
    tags: ["React", "TypeScript", "Rollup", "Storybook", "Jest"],
    category: "开源项目",
    github: "https://github.com/alexchen/react-ui-kit",
    demo: "https://ui-kit-demo.vercel.app",
    slug: "react-ui-kit",
  },
  {
    id: "5",
    title: "任务管理 App",
    description: "跨平台移动任务管理应用，支持离线模式、推送通知和团队协作。使用 React Native 开发。",
    tags: ["React Native", "Expo", "Firebase", "Redux", "TypeScript"],
    category: "移动端",
    github: "https://github.com/alexchen/task-manager",
    demo: "https://task-manager-demo.vercel.app",
    slug: "task-manager",
  },
  {
    id: "6",
    title: "CLI 开发工具",
    description: "提升开发效率的命令行工具集，包含项目脚手架、代码生成器和自动化脚本。",
    tags: ["Node.js", "TypeScript", "Commander.js", "Inquirer", "Chalk"],
    category: "工具",
    github: "https://github.com/alexchen/dev-cli",
    slug: "dev-cli",
  },
]

export default function ProjectsPage() {
  const [filteredProjects, setFilteredProjects] = useState(allProjects)

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInOnScroll className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            项目<span className="text-gradient">作品</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            探索我开发的各类项目，从 Web 应用到移动应用，从开源项目到开发工具
          </p>
        </FadeInOnScroll>

        {/* Filter */}
        <FadeInOnScroll delay={0.1} className="mb-12">
          <ProjectFilter projects={allProjects} onFilterChange={setFilteredProjects} />
        </FadeInOnScroll>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <FadeInOnScroll key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} />
            </FadeInOnScroll>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <FadeInOnScroll className="text-center py-20">
            <p className="text-muted-foreground">没有找到匹配的项目</p>
          </FadeInOnScroll>
        )}
      </div>
    </div>
  )
}
