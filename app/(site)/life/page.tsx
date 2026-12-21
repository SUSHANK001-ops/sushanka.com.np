import Link from 'next/link'
import { getJourney } from '@/lib/journey'
import Timeline from '../_sections/Timeline'

export const metadata = {
  title: 'Life in progress · Sushanka Lamichhane',
  description: 'My journey from IT classes to shipping software, with notes from the work along the way.',
  alternates: { canonical: '/life' },
}
export const revalidate = 60

export default async function Life({ searchParams }: {
  searchParams: Promise<{ show?: string }>
}) {
  const { show } = await searchParams
  const filters = ['All', 'Life', 'Build', 'Writing', 'Journal']
  const active = filters.find(kind => kind.toLowerCase() === show) || 'All'
  const entries = (await getJourney()).filter(item => active === 'All' || item.kind === active)
  return (
    <div className="editorial-page pt-32 pb-20">
      <p className="eyebrow eyebrow-dot mb-3">From Pokhara</p>
      <h1 className="display-serif text-4xl md:text-5xl">Life in progress</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted">
        I started with web pages. These days I’m curious about everything that happens after I push to GitHub.
      </p>
      <div className="my-5 flex flex-wrap gap-5 text-sm text-link">
        <Link href="/now" className="link-quiet">What I’m doing now</Link>
        <Link href="/journal" className="link-quiet">Journal</Link>
        <Link href="/books" className="link-quiet">Bookshelf</Link>
        <a href="/feed.xml" className="link-quiet">RSS</a>
      </div>
      <nav aria-label="Filter timeline" className="mb-9 flex flex-wrap gap-2 border-t border-border pt-6">
        {filters.map(kind => (
          <Link key={kind} scroll={false} href={kind === 'All' ? '/life' : '/life?show=' + kind.toLowerCase()}
            aria-current={kind === active ? 'page' : undefined}
            className={'rounded-full border border-border px-3 py-2 text-sm ' +
              (kind === active ? 'bg-foreground text-background' : 'hover:bg-surface')}>
            {kind}
          </Link>
        ))}
      </nav>
      {entries.length ? <Timeline entries={entries} /> : <p className="text-muted">No entries to show here yet. <Link className="text-link" href="/life">See all chapters</Link></p>}
    </div>
  )
}
