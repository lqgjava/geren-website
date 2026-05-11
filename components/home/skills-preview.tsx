"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Code2, Palette, Server, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/shared/glass-card"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"
import { skillsData } from "@/content/data/skills"

const iconMap: Record<string, React.ElementType> = {
  Layout: Code2,
  Server: Server,
  Cloud: Wrench,
  Palette: Palette,
}

export function SkillsPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInOnScroll className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            技术<span className="text-gradient">能力</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            精通现代 Web 开发技术栈，从前端到后端，从设计到部署
          </p>
        </FadeInOnScroll>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skillsData.categories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code2
            return (
              <FadeInOnScroll key={category.id} delay={index * 0.1}>
                <GlassCard className="p-6 h-full" glow>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{category.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill.name}
                        className="text-xs px-2 py-1 rounded-full bg-muted/50"
                      >
                        {skill.name}
                      </span>
                    ))}
                    {category.skills.length > 3 && (
                      <span className="text-xs px-2 py-1 rounded-full bg-muted/50 text-muted-foreground">
                        +{category.skills.length - 3}
                      </span>
                    )}
                  </div>
                </GlassCard>
              </FadeInOnScroll>
            )
          })}
        </div>

        {/* CTA */}
        <FadeInOnScroll className="text-center">
          <Button asChild variant="outline" className="rounded-full group">
            <Link href="/skills">
              查看全部技能
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </FadeInOnScroll>
      </div>
    </section>
  )
}
