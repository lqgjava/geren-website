"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/shared/glass-card"
import { TechBadgeGroup } from "@/components/shared/tech-badge"

interface ProjectCardProps {
  project: {
    id: string
    title: string
    description: string
    image?: string
    tags: string[]
    github?: string
    demo?: string
    slug: string
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <GlassCard className="group h-full flex flex-col" glow>
      {/* Image */}
      <Link href={`/projects/${project.slug}`} className="block relative aspect-video overflow-hidden rounded-t-2xl">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
        <div className="absolute inset-0 bg-muted flex items-center justify-center">
          <span className="text-muted-foreground text-sm">{project.title}</span>
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-center justify-center gap-4">
          {project.demo && (
            <Button size="sm" variant="secondary" asChild className="rounded-full">
              <Link href={project.demo} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                <ExternalLink className="h-4 w-4 mr-2" />
                预览
              </Link>
            </Button>
          )}
          {project.github && (
            <Button size="sm" variant="outline" asChild className="rounded-full">
              <Link href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                <Github className="h-4 w-4 mr-2" />
                源码
              </Link>
            </Button>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <Link href={`/projects/${project.slug}`}>
          <h3 className="text-xl font-semibold mb-2 group-hover:text-gradient transition-all">
            {project.title}
          </h3>
        </Link>
        <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-3">
          {project.description}
        </p>
        <TechBadgeGroup tags={project.tags} maxTags={4} />
      </div>
    </GlassCard>
  )
}
