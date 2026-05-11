import { Hero } from "@/components/home/hero"
import { SkillsPreview } from "@/components/home/skills-preview"
import { FeaturedProjects } from "@/components/home/featured-projects"
import { LatestPosts } from "@/components/home/latest-posts"
import { DynamicBackground } from "@/components/home/dynamic-background"

export default function Home() {
  return (
    <>
      <DynamicBackground />
      <Hero />
      <SkillsPreview />
      <FeaturedProjects />
      <LatestPosts />
    </>
  )
}
