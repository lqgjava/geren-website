"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Loader2, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
    toast.success("消息已发送！我会尽快回复您。")

    // Reset form after 2 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", subject: "", message: "" })
    }, 2000)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">姓名</Label>
          <Input
            id="name"
            name="name"
            placeholder="您的姓名"
            value={formData.name}
            onChange={handleChange}
            required
            className="rounded-lg"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">邮箱</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            required
            className="rounded-lg"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">主题</Label>
        <Input
          id="subject"
          name="subject"
          placeholder="消息主题"
          value={formData.subject}
          onChange={handleChange}
          required
          className="rounded-lg"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">消息</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="请输入您的消息..."
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="rounded-lg resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting || isSubmitted}
        className="w-full rounded-lg group"
        size="lg"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            发送中...
          </>
        ) : isSubmitted ? (
          <>
            <CheckCircle className="mr-2 h-4 w-4" />
            发送成功
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            发送消息
          </>
        )}
      </Button>
    </motion.form>
  )
}
