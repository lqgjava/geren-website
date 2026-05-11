"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SkillProgressProps {
  name: string
  level: number
  color?: string
  delay?: number
}

export function SkillProgress({ name, level, color, delay = 0 }: SkillProgressProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color || "hsl(var(--primary))" }}
        />
      </div>
    </div>
  )
}

interface SkillCardProps {
  category: {
    id: string
    name: string
    icon: string
    description: string
    skills: { name: string; level: number; color: string }[]
  }
  index: number
}

export function SkillCard({ category, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm"
    >
      <h3 className="text-lg font-semibold mb-2">{category.name}</h3>
      <p className="text-sm text-muted-foreground mb-6">{category.description}</p>
      <div className="space-y-4">
        {category.skills.map((skill, skillIndex) => (
          <SkillProgress
            key={skill.name}
            name={skill.name}
            level={skill.level}
            color={skill.color}
            delay={index * 0.1 + skillIndex * 0.1}
          />
        ))}
      </div>
    </motion.div>
  )
}
