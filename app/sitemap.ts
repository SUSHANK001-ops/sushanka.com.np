import type { MetadataRoute } from 'next'
import { getWriting } from '@/lib/journey'

export const revalidate = 3600
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ['/', '/about', '/projects', '/blog', '/guestbook', '/dashboard', '/contact',
    '/certifications', '/manifest', '/uses', '/books', '/life', '/journal', '/now']
  return [...routes, ...(await getWriting()).map(post => post.href)]
    .map(path => ({ url: 'https://sushanka.com.np' + path }))
}
