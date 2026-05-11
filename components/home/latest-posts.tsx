"use client"

import Link from "next/link"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/shared/glass-card"
import { TechBadge } from "@/components/shared/tech-badge"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"
import { formatDate } from "@/lib/utils"

const latestPosts = [
  {
    id: "1",
    title: "构建高性能 React 应用的 10 个最佳实践",
    description: "从代码分割到状态管理，全面提升你的 React 应用性能",
    date: "2024-01-15",
    readingTime: "8 分钟",
    tags: ["React", "性能优化"],
    slug: "react-performance-best-practices",
  },
  {
    id: "2",
    title: "深入理解 Next.js App Router",
    description: "全面解析 Next.js 13+ 的 App Router 架构和使用技巧",
    date: "2024-01-08",
    readingTime: "12 分钟",
    tags: ["Next.js", "教程"],
    slug: "nextjs-app-router-deep-dive",
  },
  {
    id: "3",
    title: "TypeScript 高级类型体操指南",
    description: "掌握 TypeScript 类型系统的高级技巧，编写更安全的代码",
    date: "2024-01-01",
    readingTime: "15 分钟",
    tags: ["TypeScript", "进阶"],
    slug: "typescript-advanced-types",
  },
]

export function LatestPosts() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInOnScroll className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              最新<span className="text-gradient">博客</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              分享技术见解、开发经验和学习心得
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-full group w-fit">
            <Link href="/blog">
              查看全部
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </FadeInOnScroll>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post, index) => (
            <FadeInOnScroll key={post.id} delay={index * 0.1}>
              <Link href={`/blog/${post.slug}`}>
                <GlassCard className="group h-full p-6" hover>
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-gradient transition-all line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {post.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <TechBadge key={tag} name={tag} />
                    ))}
                  </div>
                </GlassCard>
              </Link>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
