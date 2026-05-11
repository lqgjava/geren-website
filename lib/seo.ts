import { Metadata } from 'next'
import { siteConfig } from '@/content/data/site'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  noIndex?: boolean
  type?: 'website' | 'article'
  publishedAt?: string
  updatedAt?: string
  tags?: string[]
}

export function generateSEO({
  title,
  description,
  image,
  url,
  noIndex = false,
  type = 'website',
  publishedAt,
  updatedAt,
  tags,
}: SEOProps = {}): Metadata {
  const seoTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const seoDescription = description || siteConfig.description
  const seoImage = image || siteConfig.ogImage
  const seoUrl = url ? `${siteConfig.url}${url}` : siteConfig.url

  const metadata: Metadata = {
    title: seoTitle,
    description: seoDescription,
    keywords: tags || siteConfig.keywords,
    authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
    creator: siteConfig.author.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: seoUrl,
    },
    openGraph: {
      type,
      locale: 'zh_CN',
      url: seoUrl,
      title: seoTitle,
      description: seoDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: seoImage,
          width: 1200,
          height: 630,
          alt: seoTitle,
        },
      ],
      ...(publishedAt && { publishedTime: publishedAt }),
      ...(updatedAt && { modifiedTime: updatedAt }),
      ...(tags && { tags }),
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [seoImage],
      creator: siteConfig.author.twitter,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: siteConfig.googleVerification,
    },
  }

  return metadata
}

export function generateBlogSEO(slug: string, post: any): Metadata {
  return generateSEO({
    title: post.title,
    description: post.description,
    image: post.image,
    url: `/blog/${slug}`,
    type: 'article',
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    tags: post.tags,
  })
}

export function generateProjectSEO(slug: string, project: any): Metadata {
  return generateSEO({
    title: project.title,
    description: project.description,
    image: project.image,
    url: `/projects/${slug}`,
    type: 'article',
    publishedAt: project.date,
    tags: project.tags,
  })
}
