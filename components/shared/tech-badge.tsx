"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TechBadgeProps {
  name: string
  color?: string
  className?: string
}

export function TechBadge({ name, color, className }: TechBadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
        "bg-muted/50 border border-border/50",
        "text-muted-foreground hover:text-foreground",
        "transition-colors cursor-default",
        className
      )}
      style={color ? { borderColor: `${color}40`, color } : undefined}
    >
      {name}
    </motion.span>
  )
}

interface TechBadgeGroupProps {
  tags: string[]
  className?: string
  maxTags?: number
}

export function TechBadgeGroup({ tags, className, maxTags = 5 }: TechBadgeGroupProps) {
  const displayTags = tags.slice(0, maxTags)
  const remainingCount = tags.length - maxTags

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {displayTags.map((tag) => (
        <TechBadge key={tag} name={tag} />
      ))}
      {remainingCount > 0 && (
        <span className="text-xs text-muted-foreground px-2 py-1">
          +{remainingCount}
        </span>
      )}
    </div>
  )
}
