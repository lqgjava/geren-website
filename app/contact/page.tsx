"use client"

import Link from "next/link"
import { Mail, Github, Linkedin, Twitter, MessageCircle, MapPin } from "lucide-react"
import { GlassCard } from "@/components/shared/glass-card"
import { ContactForm } from "@/components/contact/contact-form"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"
import { siteConfig } from "@/content/data/site"

const contactMethods = [
  {
    name: "邮箱",
    value: siteConfig.social.email,
    href: `mailto:${siteConfig.social.email}`,
    icon: Mail,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "GitHub",
    value: "@alexchen",
    href: siteConfig.social.github,
    icon: Github,
    color: "from-gray-600 to-gray-800",
  },
  {
    name: "LinkedIn",
    value: "Alex Chen",
    href: siteConfig.social.linkedin,
    icon: Linkedin,
    color: "from-blue-600 to-blue-800",
  },
  {
    name: "Twitter",
    value: "@alexchen",
    href: siteConfig.social.twitter,
    icon: Twitter,
    color: "from-sky-400 to-sky-600",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInOnScroll className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            联系<span className="text-gradient">我</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            有项目合作意向或技术交流？欢迎随时联系我
          </p>
        </FadeInOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <FadeInOnScroll>
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold mb-6">发送消息</h2>
              <ContactForm />
            </GlassCard>
          </FadeInOnScroll>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <FadeInOnScroll delay={0.1}>
              <h2 className="text-2xl font-bold mb-6">联系方式</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactMethods.map((method, index) => (
                  <FadeInOnScroll key={method.name} delay={0.2 + index * 0.1}>
                    <Link
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GlassCard className="p-4 group" hover>
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center`}
                          >
                            <method.icon className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              {method.name}
                            </p>
                            <p className="font-medium group-hover:text-gradient transition-all">
                              {method.value}
                            </p>
                          </div>
                        </div>
                      </GlassCard>
                    </Link>
                  </FadeInOnScroll>
                ))}
              </div>
            </FadeInOnScroll>

            {/* Location */}
            <FadeInOnScroll delay={0.3}>
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">工作地点</h3>
                    <p className="text-muted-foreground text-sm">
                      中国，上海
                    </p>
                    <p className="text-muted-foreground text-sm mt-2">
                      可接受远程工作机会
                    </p>
                  </div>
                </div>
              </GlassCard>
            </FadeInOnScroll>

            {/* WeChat QR */}
            <FadeInOnScroll delay={0.4}>
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shrink-0">
                    <MessageCircle className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">微信</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      扫码添加微信，备注来意
                    </p>
                    <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center">
                      <span className="text-xs text-muted-foreground text-center px-2">
                        微信二维码
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </FadeInOnScroll>
          </div>
        </div>
      </div>
    </div>
  )
}
