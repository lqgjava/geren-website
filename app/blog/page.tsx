"use client"

import { useState } from "react"
import { PostCard } from "@/components/blog/post-card"
import { ProjectFilter } from "@/components/projects/project-filter"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"

// Mock blog posts data
const allPosts = [
  {
    id: "1",
    title: "构建高性能 React 应用的 10 个最佳实践",
    description: "从代码分割到状态管理，全面提升你的 React 应用性能。本文将深入探讨性能优化的各个方面。",
    date: "2024-01-15",
    readingTime: "8 分钟",
    tags: ["React", "性能优化", "前端"],
    category: "技术",
    featured: true,
    slug: "react-performance-best-practices",
  },
  {
    id: "2",
    title: "深入理解 Next.js App Router",
    description: "全面解析 Next.js 13+ 的 App Router 架构和使用技巧，帮助你更好地构建现代 Web 应用。",
    date: "2024-01-08",
    readingTime: "12 分钟",
    tags: ["Next.js", "教程", "React"],
    category: "教程",
    slug: "nextjs-app-router-deep-dive",
  },
  {
    id: "3",
    title: "TypeScript 高级类型体操指南",
    description: "掌握 TypeScript 类型系统的高级技巧，编写更安全的代码，提升开发效率。",
    date: "2024-01-01",
    readingTime: "15 分钟",
    tags: ["TypeScript", "进阶"],
    category: "技术",
    slug: "typescript-advanced-types",
  },
  {
    id: "4",
    title: "微前端架构实践",
    description: "分享我们在大型项目中实施微前端架构的经验，包括技术选型和踩坑记录。",
    date: "2023-12-20",
    readingTime: "10 分钟",
    tags: ["微前端", "架构", "工程化"],
    category: "架构",
    slug: "micro-frontend-practice",
  },
  {
    id: "5",
    title: "AI 时代的开发者：如何与 GPT 协作",
    description: "探讨如何有效利用 AI 工具提升开发效率，以及开发者在这个时代的定位。",
    date: "2023-12-15",
    readingTime: "6 分钟",
    tags: ["AI", "效率", "思考"],
    category: "思考",
    slug: "ai-era-developer",
  },
  {
    id: "6",
    title: "从零搭建设计系统",
    description: "详细介绍如何从零开始构建一套完整的设计系统，包括组件库、设计令牌和文档。",
    date: "2023-12-08",
    readingTime: "20 分钟",
    tags: ["设计系统", "UI/UX", "组件库"],
    category: "设计",
    slug: "building-design-system",
  },
]

export default function BlogPage() {
  const [filteredPosts, setFilteredPosts] = useState(allPosts)

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInOnScroll className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            技术<span className="text-gradient">博客</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            分享前端开发、架构设计和人工智能等领域的技术见解与实践经验
          </p>
        </FadeInOnScroll>

        {/* Filter */}
        <FadeInOnScroll delay={0.1} className="mb-12">
          <ProjectFilter projects={allPosts} onFilterChange={setFilteredPosts} />
        </FadeInOnScroll>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, index) => (
            <FadeInOnScroll key={post.id} delay={index * 0.1}>
              <PostCard post={post} />
            </FadeInOnScroll>
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <FadeInOnScroll className="text-center py-20">
            <p className="text-muted-foreground">没有找到匹配的文章</p>
          </FadeInOnScroll>
        )}
      </div>
    </div>
  )
}
