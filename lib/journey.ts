import { cache } from 'react'
import BlogModel from '@/model/blogModel'
import { milestones, type Entry } from '@/data/journey'

type Post = {
  title: string
  slug: string
  category?: string
  Titledescription?: string
  dateposted?: Date
  createdAt?: Date
}

export const getWriting = cache(async (): Promise<Entry[]> => {
  try {
    if (!process.env.MONGODB_URI) return []
    const { default: connectDB } = await import('@/lib/db')
    await connectDB()
    const posts = await BlogModel.find({ published: { $ne: false } })
      .select('title slug category Titledescription dateposted createdAt')
      .lean<Post[]>()
    return posts.flatMap<Entry>((post) => {
      const date = new Date(post.dateposted || post.createdAt || '')
      if (!post.slug || !post.title || !Number.isFinite(date.getTime()) || date.getTime() > Date.now()) return []
      return [{
        id: 'post-' + encodeURIComponent(post.slug),
        date: date.toISOString(),
        kind: post.category?.trim().toLowerCase() === 'journal' ? 'Journal' : 'Writing',
        title: post.title, text: post.Titledescription || '',
        href: '/blog/' + encodeURIComponent(post.slug), action: 'Read entry',
      }]
    }).sort(newest)
  } catch {
    console.warn('Journey: published writing is temporarily unavailable')
    return []
  }
})

function newest(a: Entry, b: Entry) {
  return b.date.localeCompare(a.date)
}

export async function getJourney() {
  return [...milestones, ...await getWriting()].sort(newest)
}
