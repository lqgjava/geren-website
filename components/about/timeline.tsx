"use client"

import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Sparkles } from "lucide-react"
import { GlassCard } from "@/components/shared/glass-card"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"
import { aboutData } from "@/content/data/about"
import { formatDateShort } from "@/lib/utils"

export function Timeline() {
  const allItems = [
    ...aboutData.experiences.map((exp) => ({
      ...exp,
      type: "work" as const,
      date: `${formatDateShort(exp.startDate)} - ${exp.endDate === "至今" ? "至今" : formatDateShort(exp.endDate)}`,
    })),
    ...aboutData.education.map((edu) => ({
      ...edu,
      type: "education" as const,
      company: edu.school,
      position: edu.degree,
      date: `${formatDateShort(edu.startDate)} - ${formatDateShort(edu.endDate)}`,
      achievements: [],
    })),
  ].sort((a, b) => {
    const dateA = new Date(a.startDate)
    const dateB = new Date(b.startDate)
    return dateB.getTime() - dateA.getTime()
  })

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInOnScroll className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            经历<span className="text-gradient">时间轴</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            我的职业发展历程，从学习到工作，每一步都充满挑战与成长
          </p>
        </FadeInOnScroll>

        <div className="max-w-3xl mx-auto">
          {allItems.map((item, index) => (
            <FadeInOnScroll key={item.id} delay={index * 0.1}>
              <div className="relative pl-8 md:pl-0">
                {/* Timeline Line */}
                {index !== allItems.length - 1 && (
                  <div className="absolute left-[11px] md:left-[calc(50%-1px)] top-12 bottom-0 w-0.5 bg-gradient-to-b from-border via-border to-transparent" />
                )}

                <div className="md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 items-start">
                  {/* Left Side (Date for even items) */}
                  <div className={`hidden md:block ${index % 2 === 0 ? "md:text-right" : "md:order-3 md:text-left"}`}>
                    {index % 2 === 0 && (
                      <span className="text-sm text-muted-foreground font-medium">
                        {item.date}
                      </span>
                    )}
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-0 md:relative md:left-auto md:flex md:justify-center md:order-2">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        item.type === "work"
                          ? "bg-blue-500/20 text-blue-500"
                          : "bg-purple-500/20 text-purple-500"
                      }`}
                    >
                      {item.type === "work" ? (
                        <Briefcase className="h-3 w-3" />
                      ) : (
                        <GraduationCap className="h-3 w-3" />
                      )}
                    </motion.div>
                  </div>

                  {/* Content Card */}
                  <div className={`pb-8 md:pb-12 ${index % 2 === 0 ? "md:order-3" : "md:order-1"}`}>
                    <GlassCard className="p-6" glow>
                      {/* Mobile Date */}
                      <div className="md:hidden text-sm text-muted-foreground mb-2">
                        {item.date}
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-semibold mb-1">{item.position}</h3>
                      <p className="text-primary font-medium mb-2">{item.company}</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        {item.description}
                      </p>

                      {/* Achievements */}
                      {item.achievements && item.achievements.length > 0 && (
                        <ul className="space-y-2">
                          {item.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm">
                              <Sparkles className="h-4 w-4 text-yellow-500 mt-0.5 shrink-0" />
                              <span className="text-muted-foreground">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </GlassCard>
                  </div>

                  {/* Right Side (Date for odd items) */}
                  <div className={`hidden md:block ${index % 2 === 0 ? "" : "md:order-1 md:text-right"}`}>
                    {index % 2 !== 0 && (
                      <span className="text-sm text-muted-foreground font-medium">
                        {item.date}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
