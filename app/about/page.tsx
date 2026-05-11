import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Download, MapPin, Mail, Github, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/shared/glass-card"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"
import { Timeline } from "@/components/about/timeline"
import { aboutData } from "@/content/data/about"
import { siteConfig } from "@/content/data/site"
import { generateSEO } from "@/lib/seo"

export const metadata: Metadata = generateSEO({
  title: "关于",
  description: "了解更多关于我的经历、技能和职业发展历程",
})

const socialLinks = [
  { name: "GitHub", href: siteConfig.social.github, icon: Github },
  { name: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin },
  { name: "Twitter", href: siteConfig.social.twitter, icon: Twitter },
  { name: "Email", href: `mailto:${siteConfig.social.email}`, icon: Mail },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <FadeInOnScroll direction="left">
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 p-1">
                  <div className="w-full h-full rounded-2xl bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground">个人照片</span>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
              </div>
            </FadeInOnScroll>

            {/* Content */}
            <FadeInOnScroll direction="right">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold mb-6">
                  关于<span className="text-gradient">我</span>
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 mb-6 text-muted-foreground">
                  <span className="flex items-center gap-1 text-sm">
                    <MapPin className="h-4 w-4" />
                    上海，中国
                  </span>
                  <span className="flex items-center gap-1 text-sm">
                    <Mail className="h-4 w-4" />
                    {siteConfig.social.email}
                  </span>
                </div>

                <div className="prose prose-neutral dark:prose-invert max-w-none mb-8">
                  {aboutData.intro.description.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-3 mb-8">
                  {socialLinks.map((social) => (
                    <Button
                      key={social.name}
                      variant="outline"
                      size="icon"
                      asChild
                      className="rounded-full"
                    >
                      <Link href={social.href} target="_blank" rel="noopener noreferrer">
                        <social.icon className="h-4 w-4" />
                        <span className="sr-only">{social.name}</span>
                      </Link>
                    </Button>
                  ))}
                </div>

                <Button asChild className="rounded-full group">
                  <Link href="/resume.pdf" target="_blank">
                    <Download className="mr-2 h-4 w-4" />
                    下载简历
                  </Link>
                </Button>
              </div>
            </FadeInOnScroll>
          </div>
        </section>

        {/* Life Experiences */}
        <section className="mb-24">
          <FadeInOnScroll className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              人生<span className="text-gradient">经历</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              记录成长路上的重要时刻
            </p>
          </FadeInOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutData.lifeExperiences.map((exp, index) => (
              <FadeInOnScroll key={exp.year} delay={index * 0.1}>
                <GlassCard className="p-6 h-full" glow>
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                    {exp.year}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{exp.title}</h3>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                </GlassCard>
              </FadeInOnScroll>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <Timeline />
      </div>
    </div>
  )
}
