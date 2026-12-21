import React from 'react'
import Link from 'next/link'
import { getJourney } from '@/lib/journey'
import Timeline from './_sections/Timeline'
import type { Metadata } from 'next'
import Hero from './_sections/Hero'
import AboutBento from './_sections/AboutBento'
import ProjectsGrid from './_sections/ProjectsGrid'
import Services from './_sections/Services'
import LatestBlog from './_sections/LatestBlog'
import BlogQuote from './_sections/BlogQuote'
import Experience from './_sections/Experience'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'Sushanka Lamichhane – DevOps Engineer & Full-Stack Developer',
  description:
    'DevOps Engineer and Full-Stack Developer from Nepal. AWS · Docker · Kubernetes · Terraform · CI/CD · Red Hat Certified.',
}

// Revalidate the homepage every 60s so newly published blog posts appear in the
// "Latest from the blog" section without a full rebuild.
export const revalidate = 60

function Divider() {
  return (
    <div className="editorial-page my-14">
      <div className="wavy-divider" />
    </div>
  )
}

export default async function HomePage() {
  const recent = (await getJourney()).filter(item => item.kind !== 'Writing').slice(0, 3)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Sushanka Lamichhane',
    url: 'https://sushanka.com.np/',
    author: { '@type': 'Person', name: 'Sushanka Lamichhane', url: 'https://sushanka.com.np/about' },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Hero />
      <div className="editorial-page mt-5 flex gap-5 text-sm text-link">
        <Link href="/now" className="link-quiet">What I’m doing now</Link>
        <Link href="/life" className="link-quiet">My journey</Link>
      </div>
      <Divider />
      <AboutBento />
      <Divider />
      <ProjectsGrid />
      <Divider />
      <section className="editorial-page">
        <p className="eyebrow eyebrow-dot mb-3">Life in progress</p>
        <h2 className="serif-title serif-section mb-7">Along the way</h2>
        <Timeline entries={recent} />
        <div className="mt-6 flex gap-5 text-sm text-link">
          <Link className="link-quiet" href="/life">Full timeline</Link>
          <Link className="link-quiet" href="/journal">Journal</Link>
        </div>
      </section>
      <Divider />
      <LatestBlog />
      <BlogQuote />
      <Divider />
      <Experience />
      <Divider />
      <Services />
      <div className="pb-12" />
    </>
  )
}
