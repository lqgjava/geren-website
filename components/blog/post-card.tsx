"use client"

import Link from "next/link"
import { Calendar, Clock, ArrowUpRight } from "lucide-react"
import { GlassCard } from "@/components/shared/glass-card"
import { TechBadge } from "@/components/shared/tech-badge"
import { formatDate } from "@/lib/utils"

interface PostCardProps {
  post: {
    id: string
    title: string
    description: string
    date: string
    readingTime: string
    tags: string[]
    slug: string
    featured?: boolean
  }
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <GlassCard className="group h-full p-6" hover glow={post.featured}>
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
        <h3 className="text-lg font-semibold mb-2 group-hover:text-gradient transition-all line-clamp-2 flex items-start gap-2">
          {post.title}
          <ArrowUpRight className="h-4 w-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all shrink-0" />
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
  )
}
