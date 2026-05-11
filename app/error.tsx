"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { RefreshCcw, Home } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-destructive mb-4">出错啦</h1>
        <h2 className="text-2xl font-semibold mb-4">发生了一些错误</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          抱歉，页面加载时出现了问题。请尝试刷新页面或返回首页。
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="outline" onClick={reset} className="rounded-full">
            <RefreshCcw className="mr-2 h-4 w-4" />
            重试
          </Button>
          <Button asChild className="rounded-full">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              回到首页
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
