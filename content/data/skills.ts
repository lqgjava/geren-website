export const skillsData = {
  categories: [
    {
      id: "frontend",
      name: "前端开发",
      icon: "Layout",
      description: "构建现代化的用户界面",
      skills: [
        { name: "React", level: 95, color: "#61DAFB" },
        { name: "Next.js", level: 92, color: "#000000" },
        { name: "TypeScript", level: 90, color: "#3178C6" },
        { name: "Vue.js", level: 85, color: "#4FC08D" },
        { name: "TailwindCSS", level: 95, color: "#06B6D4" },
        { name: "Framer Motion", level: 88, color: "#FF4D4D" },
      ],
    },
    {
      id: "backend",
      name: "后端开发",
      icon: "Server",
      description: "构建稳定的服务端应用",
      skills: [
        { name: "Node.js", level: 88, color: "#339933" },
        { name: "Python", level: 82, color: "#3776AB" },
        { name: "PostgreSQL", level: 80, color: "#336791" },
        { name: "MongoDB", level: 78, color: "#47A248" },
        { name: "GraphQL", level: 85, color: "#E10098" },
        { name: "Redis", level: 75, color: "#DC382D" },
      ],
    },
    {
      id: "devops",
      name: "DevOps",
      icon: "Cloud",
      description: "自动化部署与运维",
      skills: [
        { name: "Docker", level: 85, color: "#2496ED" },
        { name: "Kubernetes", level: 75, color: "#326CE5" },
        { name: "AWS", level: 80, color: "#FF9900" },
        { name: "Vercel", level: 92, color: "#000000" },
        { name: "GitHub Actions", level: 88, color: "#2088FF" },
        { name: "Terraform", level: 70, color: "#7B42BC" },
      ],
    },
    {
      id: "design",
      name: "设计与工具",
      icon: "Palette",
      description: "设计与协作工具",
      skills: [
        { name: "Figma", level: 90, color: "#F24E1E" },
        { name: "Adobe XD", level: 82, color: "#FF61F6" },
        { name: "Git", level: 95, color: "#F05032" },
        { name: "VS Code", level: 98, color: "#007ACC" },
        { name: "Jest", level: 85, color: "#C21325" },
        { name: "Cypress", level: 80, color: "#17202C" },
      ],
    },
  ],
  stats: [
    { label: "年开发经验", value: "8+", suffix: "年" },
    { label: "完成项目", value: "50+", suffix: "个" },
    { label: "代码提交", value: "10K+", suffix: "次" },
    { label: "技术文章", value: "100+", suffix: "篇" },
  ],
  techStack: [
    {
      category: "核心框架",
      items: ["React", "Next.js", "Vue.js", "Node.js"],
    },
    {
      category: "编程语言",
      items: ["TypeScript", "JavaScript", "Python", "Go"],
    },
    {
      category: "样式方案",
      items: ["TailwindCSS", "Styled Components", "Sass", "CSS Modules"],
    },
    {
      category: "状态管理",
      items: ["Zustand", "Redux", "Jotai", "React Query"],
    },
    {
      category: "后端技术",
      items: ["Express", "Fastify", "Prisma", "PostgreSQL"],
    },
    {
      category: "部署平台",
      items: ["Vercel", "AWS", "Docker", "Kubernetes"],
    },
  ],
}
