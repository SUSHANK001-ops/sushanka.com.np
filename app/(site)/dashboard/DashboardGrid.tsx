'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import {
  BarChart3,
  Wrench,
  Award,
  FileText,
  GraduationCap,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react'
import {
  dailyTools,
  certifications,
  currentlyLearning,
} from '@/data/config'
import GithubCard from './cards/GithubCard'
import SpotifyCard from './cards/SpotifyCard'
import ClockCard from './cards/ClockCard'
import { useGsapReveal } from '../../ui/useGsapReveal'

function formatDate(iso: string) {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

interface UmamiStats {
  totalViews: string
  uniqueVisitors: string
  totalVisits: string
  shareUrl: string
}

interface LatestPost {
  title: string
  date: string
  excerpt: string
  href: string
}

const DashboardGrid = ({ latest }: { latest: LatestPost }) => {
  const gridRef = useGsapReveal<HTMLDivElement>({ stagger: 0.08, y: 24 })
  const { data: session } = useSession()
  const isAdmin = Boolean(session?.user?.isAdmin)

  // Live analytics from Umami (public share), showing dashes until available.
  const [stats, setStats] = useState<UmamiStats>({
    totalViews: '—',
    uniqueVisitors: '—',
    totalVisits: '—',
    shareUrl: 'https://cloud.umami.is/share/kraP5kOntalF4dZ3',
  })
  useEffect(() => {
    fetch('/api/umami')
      .then((r) => r.json())
      .then((d) => {
        if (d && d.ok) setStats(d)
      })
      .catch(() => {})
  }, [])

  return (
    <>
      {/* Admin Panel button — only for allowlisted admin emails. */}
      {isAdmin && (
        <div className="mb-6 flex justify-end">
          <Link
            href="/admin/dashboard"
            data-click-sound
            className="pop-btn inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background"
          >
            <ShieldCheck size={15} /> Admin Panel
          </Link>
        </div>
      )}

      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
      {/* Card 1 — GitHub (2 cols) */}
      <div className="md:col-span-2">
        <GithubCard />
      </div>

      {/* Card 3 — Clock (2 cols) */}
      <div className="md:col-span-2">
        <ClockCard />
      </div>

      {/* Card 2 — Spotify */}
      <div className="md:col-span-2 lg:col-span-1">
        <SpotifyCard />
      </div>

      {/* Card 5 — Tech stack daily */}
      <div className="rounded-2xl border border-border bg-surface p-6 md:col-span-2 lg:col-span-1">
        <div className="mb-5 flex items-center gap-2 text-muted">
          <Wrench size={16} />
          <span className="font-mono text-xs uppercase tracking-widest">Daily Tools</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {dailyTools.map((tool) => (
            <span
              key={tool}
              className="rounded-lg border border-border px-2.5 py-1 font-mono text-xs text-foreground/80"
              title={tool}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Card 6 — Certifications quick view */}
      <div className="rounded-2xl border border-border bg-surface p-6 md:col-span-2 lg:col-span-1">
        <div className="mb-5 flex items-center gap-2 text-muted">
          <Award size={16} />
          <span className="font-mono text-xs uppercase tracking-widest">Certifications</span>
        </div>
        <ul className="space-y-3">
          {certifications.slice(0, 3).map((c) => (
            <li key={c.name}>
              <p className="text-sm font-medium text-foreground">{c.name}</p>
              <p className="font-mono text-xs text-muted">{c.issuer}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/certifications"
          className="mt-4 inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-accent"
        >
          View all <ArrowUpRight size={12} />
        </Link>
      </div>

      {/* Card 7 — Latest blog post */}
      <div className="rounded-2xl border border-border bg-surface p-6 md:col-span-2 lg:col-span-1">
        <div className="mb-5 flex items-center gap-2 text-muted">
          <FileText size={16} />
          <span className="font-mono text-xs uppercase tracking-widest">Latest Post</span>
        </div>
        <p className="text-sm font-semibold text-foreground">{latest.title}</p>
        <p className="mt-1 font-mono text-xs text-muted">{formatDate(latest.date)}</p>
        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">{latest.excerpt}</p>
        <Link
          href={latest.href}
          className="mt-4 inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-foreground"
        >
          Read <ArrowUpRight size={12} />
        </Link>
      </div>

      {/* Card 8 — Currently learning */}
      <div className="flex flex-col justify-center rounded-2xl border border-border bg-surface p-6 md:col-span-2 lg:col-span-1">
        <div className="mb-3 flex items-center gap-2 text-muted">
          <GraduationCap size={16} />
          <span className="font-mono text-xs uppercase tracking-widest">Currently Learning</span>
        </div>
        <p className="text-lg font-bold leading-snug text-accent">{currentlyLearning}</p>
      </div>

      {/* Card 4 — Analytics (full width) — powered by Umami */}
      <div className="rounded-2xl border border-border bg-surface p-6 md:col-span-2">
        <div className="mb-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-muted">
            <BarChart3 size={16} />
            <span className="font-mono text-xs uppercase tracking-widest">Site Analytics</span>
          </div>
          <a
            href={stats.shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted transition-colors hover:text-accent"
          >
            Umami <ArrowUpRight size={12} />
          </a>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <p className="text-3xl font-extrabold text-foreground">{stats.totalViews}</p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Page Views</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-foreground">{stats.uniqueVisitors}</p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Unique Visitors
            </p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-foreground">{stats.totalVisits}</p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Total Visits</p>
          </div>
        </div>
        <p className="mt-4 font-mono text-[0.7rem] text-muted">Last 12 months · via Umami</p>
      </div>
      </div>
    </>
  )
}

export default DashboardGrid
