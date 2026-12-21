import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getWriting } from '@/lib/journey'
import { displayDate } from './Timeline'

const LatestBlog = async () => {
  const posts = (await getWriting()).filter(post => post.kind === 'Writing').slice(0, 3)
  if (!posts.length) return null

  return (
    <div className="editorial-page">
      <p className="eyebrow eyebrow-dot mb-3">Writing</p>
      <h2 className="serif-title serif-section mb-6">Latest from the blog</h2>

      {/* Stacked-paper cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {posts.map((post) => {
          const href = post.href
          return (
            <Link
              key={post.id}
              href={href}
              data-click-sound
              className="paper-card group block"
            >
              {displayDate(post.date) && (
                <span className="font-mono text-[0.65rem] text-muted">
                  {displayDate(post.date)}
                </span>
              )}
              <h3 className="mt-2 serif-title text-base leading-snug text-foreground group-hover:text-link">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
                {post.text}
              </p>
            </Link>
          )
        })}
      </div>

      <Link
        href="/blog"
        data-click-sound
        className="group mt-8 inline-flex items-center gap-1.5 text-sm text-link"
      >
        <span className="link-quiet">Read the blog</span>
        <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  )
}

export default LatestBlog
