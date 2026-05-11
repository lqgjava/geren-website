import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Twitter, Linkedin, Link2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/shared/glass-card"
import { TechBadge } from "@/components/shared/tech-badge"
import { TableOfContents } from "@/components/blog/toc"
import { FadeInOnScroll } from "@/components/shared/motion/fade-in"
import { formatDate } from "@/lib/utils"

// Mock blog posts data
const posts = [
  {
    id: "1",
    title: "构建高性能 React 应用的 10 个最佳实践",
    description: "从代码分割到状态管理，全面提升你的 React 应用性能",
    content: `
## 引言

React 是目前最流行的前端框架之一，但随着应用规模的增长，性能问题也逐渐显现。本文将分享 10 个经过实践验证的性能优化技巧。

## 1. 使用 React.memo 避免不必要的重渲染

\`\`\`jsx
const ExpensiveComponent = React.memo(({ data }) => {
  // 组件逻辑
});
\`\`\`

React.memo 可以对组件进行浅比较，避免在 props 没有变化时重新渲染。

## 2. 合理使用 useMemo 和 useCallback

\`\`\`jsx
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
const memoizedCallback = useCallback(() => doSomething(a, b), [a, b]);
\`\`\`

注意：不要滥用这些 Hook，它们本身也有开销。

## 3. 代码分割和懒加载

\`\`\`jsx
const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <LazyComponent />
    </Suspense>
  );
}
\`\`\`

## 4. 虚拟列表处理大数据

对于长列表，使用 react-window 或 react-virtualized 只渲染可视区域内的元素。

## 5. 优化 Context 使用

避免在 Context 中存储频繁变化的数据，可以使用多个 Context 进行拆分。

## 6. 图片优化

- 使用 WebP 格式
- 实现懒加载
- 使用适当的图片尺寸

## 7. 使用生产环境构建

确保在生产环境使用优化后的构建版本：

\`\`\`bash
npm run build
\`\`\`

## 8. 启用 React DevTools Profiler

使用 Profiler 分析组件渲染性能，找出瓶颈。

## 9. 避免内联函数和对象

\`\`\`jsx
// 避免
<button onClick={() => handleClick()}>Click</button>

// 推荐
<button onClick={handleClick}>Click</button>
\`\`\`

## 10. 使用 Web Workers

对于复杂的计算任务，考虑使用 Web Workers 避免阻塞主线程。

## 总结

性能优化是一个持续的过程，需要根据实际场景选择合适的优化策略。记住：过早优化是万恶之源，先测量，再优化。
    `,
    date: "2024-01-15",
    readingTime: "8 分钟",
    wordCount: 2500,
    tags: ["React", "性能优化", "前端"],
    category: "技术",
    slug: "react-performance-best-practices",
  },
]

// Extract headings for TOC
function extractHeadings(content: string) {
  const headings: { id: string; text: string; level: number }[] = []
  const lines = content.split('\n')
  
  lines.forEach((line) => {
    const match = line.match(/^(#{2,3})\s+(.+)$/)
    if (match) {
      const level = match[1].length
      const text = match[2].trim()
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
      headings.push({ id, text, level })
    }
  })
  
  return headings
}

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = posts.find((p) => p.slug === params.slug)
  if (!post) {
    return {
      title: "文章未找到",
    }
  }
  return {
    title: post.title,
    description: post.description,
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = posts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  const tocItems = extractHeadings(post.content)

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
          {/* Main Content */}
          <div>
            {/* Back Button */}
            <FadeInOnScroll>
              <Button variant="ghost" asChild className="mb-8 group">
                <Link href="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  返回博客
                </Link>
              </Button>
            </FadeInOnScroll>

            {/* Header */}
            <FadeInOnScroll className="mb-8">
              <span className="text-sm text-muted-foreground mb-2 block">
                {post.category}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readingTime}
                </span>
                <span>{post.wordCount} 字</span>
              </div>
            </FadeInOnScroll>

            {/* Tags */}
            <FadeInOnScroll delay={0.1} className="mb-8">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <TechBadge key={tag} name={tag} />
                ))}
              </div>
            </FadeInOnScroll>

            {/* Content */}
            <FadeInOnScroll delay={0.2}>
              <GlassCard className="p-8 mb-8">
                <article className="prose prose-neutral dark:prose-invert max-w-none mdx-content">
                  {post.content.split('\n').map((line, index) => {
                    // Handle headings
                    if (line.startsWith('## ')) {
                      const text = line.replace('## ', '')
                      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
                      return <h2 key={index} id={id}>{text}</h2>
                    }
                    if (line.startsWith('### ')) {
                      const text = line.replace('### ', '')
                      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
                      return <h3 key={index} id={id}>{text}</h3>
                    }
                    // Handle code blocks
                    if (line.startsWith('```')) {
                      return null
                    }
                    // Handle inline code
                    if (line.includes('`')) {
                      return (
                        <p key={index} dangerouslySetInnerHTML={{
                          __html: line.replace(/`([^`]+)`/g, '<code>$1</code>')
                        }} />
                      )
                    }
                    // Handle empty lines
                    if (line.trim() === '') {
                      return null
                    }
                    // Regular paragraphs
                    return <p key={index}>{line}</p>
                  })}
                </article>
              </GlassCard>
            </FadeInOnScroll>

            {/* Share */}
            <FadeInOnScroll delay={0.3}>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">分享文章：</span>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Link2 className="h-4 w-4" />
                </Button>
              </div>
            </FadeInOnScroll>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <TableOfContents items={tocItems} />
          </aside>
        </div>
      </div>
    </div>
  )
}
