"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TOCItem {
  id: string
  text: string
  level: number
}

interface TOCProps {
  items: TOCItem[]
}

export function TableOfContents({ items }: TOCProps) {
  const [activeId, setActiveId] = useState<string>("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: "-100px 0px -66%" }
    )

    items.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [items])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  if (items.length === 0) return null

  return (
    <nav className="sticky top-24">
      <h4 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wider">
        目录
      </h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              className={cn(
                "block text-sm transition-colors hover:text-foreground",
                activeId === item.id
                  ? "text-primary font-medium"
                  : "text-muted-foreground",
                item.level === 2 && "pl-0",
                item.level === 3 && "pl-4"
              )}
            >
              <span className="relative">
                {activeId === item.id && (
                  <motion.span
                    layoutId="toc-indicator"
                    className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-primary"
                  />
                )}
                {item.text}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
