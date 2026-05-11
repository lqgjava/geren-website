"use client"

import { motion } from "framer-motion"
import { Code2, Server, Cloud, Palette } from "lucide-react"
import { GlassCard } from "@/components/shared/glass-card"
import { SkillCard, SkillProgress } from "@/components/skills/skill-progress"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"
import { skillsData } from "@/content/data/skills"

const iconMap: Record<string, React.ElementType> = {
  Layout: Code2,
  Server: Server,
  Cloud: Cloud,
  Palette: Palette,
}

export default function SkillsPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInOnScroll className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            技术<span className="text-gradient">技能</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            多年积累的技术栈，涵盖前端、后端、DevOps 和设计等多个领域
          </p>
        </FadeInOnScroll>

        {/* Stats */}
        <FadeInOnScroll delay={0.1} className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skillsData.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="text-center p-6 rounded-2xl border border-border/50 bg-card/50"
              >
                <div className="text-3xl sm:text-4xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </FadeInOnScroll>

        {/* Skills Grid */}
        <section className="mb-16">
          <FadeInOnScroll className="mb-8">
            <h2 className="text-2xl font-bold">技能掌握度</h2>
          </FadeInOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillsData.categories.map((category, index) => (
              <SkillCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section>
          <FadeInOnScroll className="mb-8">
            <h2 className="text-2xl font-bold">技术栈</h2>
          </FadeInOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsData.techStack.map((stack, index) => (
              <FadeInOnScroll key={stack.category} delay={index * 0.1}>
                <GlassCard className="p-6 h-full">
                  <h3 className="text-lg font-semibold mb-4">{stack.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {stack.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 text-sm rounded-full bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </FadeInOnScroll>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
