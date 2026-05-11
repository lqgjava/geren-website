import { siteConfig } from "@/content/data/site"

export async function GET() {
  const posts = [
    {
      title: "构建高性能 React 应用的 10 个最佳实践",
      description: "从代码分割到状态管理，全面提升你的 React 应用性能",
      slug: "react-performance-best-practices",
      date: "2024-01-15",
    },
    {
      title: "深入理解 Next.js App Router",
      description: "全面解析 Next.js 13+ 的 App Router 架构和使用技巧",
      slug: "nextjs-app-router-deep-dive",
      date: "2024-01-08",
    },
  ]

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteConfig.name}</title>
    <link>${siteConfig.url}</link>
    <description>${siteConfig.description}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteConfig.url}/rss.xml" rel="self" type="application/rss+xml"/>
    ${posts
      .map(
        (post) => `
    <item>
      <title>${post.title}</title>
      <link>${siteConfig.url}/blog/${post.slug}</link>
      <guid>${siteConfig.url}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${post.description}</description>
    </item>`
      )
      .join("")}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
    },
  })
}
