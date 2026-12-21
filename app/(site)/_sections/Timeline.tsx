import Link from 'next/link'
import type { Entry } from '@/data/journey'

export function displayDate(value: string) {
  if (value.length === 4) return value
  return new Date(value).toLocaleDateString('en-GB', {
    timeZone: 'Asia/Kathmandu', month: 'short', year: 'numeric',
    day: value.length > 7 ? 'numeric' : undefined,
  })
}

export default function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="ml-1 border-l border-border">
      {entries.map(entry => (
        <li key={entry.id} id={entry.id} className="relative scroll-mt-28 pb-8 pl-5 last:pb-0 sm:pl-8">
          <span aria-hidden className="absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-link ring-4 ring-background" />
          <div className="flex flex-wrap gap-2 font-mono text-xs text-muted">
            <time dateTime={entry.date}>{displayDate(entry.date)}</time> · {entry.kind}
          </div>
          <h2 className="serif-title mt-2 text-xl leading-snug">{entry.title}</h2>
          <p className="mt-2 line-clamp-3 text-[0.96rem] leading-relaxed text-muted">{entry.text}</p>
          <Link className="link-quiet mt-2 inline-block text-sm text-link" href={entry.href}>{entry.action}</Link>
        </li>
      ))}
    </ol>
  )
}
