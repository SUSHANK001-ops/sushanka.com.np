import Link from 'next/link'
import { focus, cloudRepo } from '@/data/journey'
import { getWriting } from '@/lib/journey'
import { displayDate } from '../_sections/Timeline'

export const metadata = {
  title: 'Now · Sushanka Lamichhane',
  description: 'What I am building, sharing and learning in Pokhara.',
  alternates: { canonical: '/now' },
}
export const revalidate = 60

async function projectUpdate() {
  try {
    const response = await fetch('https://api.github.com/repos/SUSHANK001-ops/CloudNativeOps', {
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(3000),
    })
    if (!response.ok) return null
    const { pushed_at } = await response.json()
    return typeof pushed_at === 'string' && Number.isFinite(Date.parse(pushed_at)) ? pushed_at : null
  } catch {
    return null
  }
}

export default async function Now() {
  const [pushed, [post]] = await Promise.all([projectUpdate(), getWriting()])
  return (
    <div className="editorial-page pt-32 pb-20">
      <p className="eyebrow eyebrow-dot mb-3">Pokhara, Nepal</p>
      <h1 className="display-serif text-4xl md:text-5xl">What I’m doing now</h1>
      <p className="mt-4 font-mono text-xs text-muted">Written {displayDate(focus.updated)}</p>
      <div className="my-10 space-y-9">
        <section>
          <h2 className="serif-title text-2xl">Building</h2>
          <p className="my-3 leading-relaxed text-muted">{focus.building}</p>
          <a className="link-quiet text-sm text-link" href={cloudRepo}>CloudNativeOps on GitHub</a>
          {pushed && <span className="ml-2 inline-block text-xs text-muted">Last push · {displayDate(pushed)}</span>}
        </section>
        <section>
          <h2 className="serif-title text-2xl">Learning in public</h2>
          <p className="mt-3 leading-relaxed text-muted">{focus.sharing}</p>
        </section>
        <section>
          <h2 className="serif-title text-2xl">A question I’m exploring</h2>
          <p className="mt-3 leading-relaxed text-muted">{focus.question}</p>
        </section>
        {post && <section>
          <h2 className="serif-title mb-3 text-2xl">Latest writing</h2>
          <Link href={post.href} className="link-quiet text-link">{post.title}</Link>
        </section>}
      </div>
      <div className="flex flex-wrap gap-6 border-t border-border pt-6 text-sm text-link">
        <Link href="/life">Full timeline</Link><Link href="/dashboard">Activity</Link><Link href="/journal">Journal</Link>
      </div>
    </div>
  )
}
