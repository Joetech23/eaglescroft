import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { posts, getPost, formatDate } from '@/lib/posts'
import FinalCTA from '@/components/sections/FinalCTA'
import JsonLd from '@/components/seo/JsonLd'
import { siteConfig } from '@/lib/site'

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params
  const post = getPost(params.slug)
  if (!post) return { title: 'Insight' }
  return { title: post.title, description: post.excerpt }
}

export default async function PostPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params
  const post = getPost(params.slug)
  if (!post) notFound()

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en',
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    author: { '@type': 'Organization', name: siteConfig.legalName, url: siteConfig.url },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      logo: { '@type': 'ImageObject', url: `${siteConfig.url}/brand/logo-a.png` },
    },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: `${siteConfig.url}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${siteConfig.url}/blog/${post.slug}` },
    ],
  }

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
      <article className="relative">
        <header className="relative overflow-hidden bg-brand-deep pb-16 pt-36 text-white md:pt-44">
          <div className="pointer-events-none absolute inset-0 bg-brand-glow" />
          <div className="container-x relative max-w-3xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-gold-300">
              <ArrowLeft className="h-4 w-4" /> All insights
            </Link>
            <div className="mt-7 flex items-center gap-3 text-xs text-white/60">
              <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-gold-300">{post.category}</span>
              <span>{formatDate(post.date)}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="mt-5 font-display font-semibold leading-tight tracking-tight" style={{ fontSize: 'clamp(2rem,4.5vw,3.1rem)' }}>{post.title}</h1>
          </div>
        </header>

        <div className="container-x max-w-3xl py-16">
          <div className="space-y-6">
            <p className="text-lg font-medium leading-relaxed text-navy/80">{post.excerpt}</p>
            {post.body.map((para, i) => (
              <p key={i} className="leading-relaxed text-navy/70">{para}</p>
            ))}
          </div>
        </div>
      </article>

      <FinalCTA />
    </>
  )
}
