import Link from 'next/link'
import { getWriting } from '@/lib/journey'
import Timeline from '../_sections/Timeline'

export const metadata = {
  title: 'Journal · Sushanka Lamichhane',
  description: 'Personal notes on learning, studying IT and building software in Pokhara.',
  alternates: { canonical: '/journal' },
}
export const revalidate = 60

export default async function Journal() {
  const posts = (await getWriting()).filter(post => post.kind === 'Journal')
  return (
    <div className="editorial-page pt-32 pb-20">
      <Link className="link-quiet text-sm text-link" href="/life">Life in progress</Link>
      <h1 className="display-serif mt-4 text-4xl md:text-5xl">Journal</h1>
      <p className="my-6 max-w-xl leading-relaxed text-muted">
        I used to think about a project in terms of the things someone could click.
        Now I find myself wondering what happens after a file expires, what a container
        needs to start, or how I’ll know when a service is down. Those questions are
        how I found my way from web development into infrastructure.
      </p>
      {posts.length > 0 && <Timeline entries={posts} />}
      <div className="mt-10 flex gap-6 border-t border-border pt-6 text-sm text-link">
        <Link href="/now">Current focus</Link><Link href="/blog">Technical writing</Link>
      </div>
    </div>
  )
}
