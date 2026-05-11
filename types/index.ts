export interface NavItem {
  name: string
  href: string
}

export interface SocialLink {
  name: string
  href: string
  icon: string
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  description: string
  achievements: string[]
}

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  startDate: string
  endDate: string
  description: string
}

export interface LifeExperience {
  year: string
  title: string
  description: string
}

export interface Skill {
  name: string
  level: number
  color: string
}

export interface SkillCategory {
  id: string
  name: string
  icon: string
  description: string
  skills: Skill[]
}

export interface Project {
  title: string
  description: string
  date: string
  image?: string
  tags?: string[]
  category?: string
  github?: string
  demo?: string
  featured?: boolean
  published?: boolean
}

export interface BlogPost {
  title: string
  description: string
  publishedAt: string
  updatedAt?: string
  image?: string
  tags?: string[]
  category?: string
  featured?: boolean
  published?: boolean
}

export interface SiteConfig {
  name: string
  title: string
  description: string
  url: string
  ogImage: string
  keywords: string[]
  author: {
    name: string
    email: string
    twitter: string
    github: string
    linkedin: string
  }
  nav: NavItem[]
  social: {
    github: string
    linkedin: string
    twitter: string
    email: string
    wechat: string
  }
}
