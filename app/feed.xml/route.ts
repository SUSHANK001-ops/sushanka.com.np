import { getJourney } from '@/lib/journey'

export const revalidate = 60
const origin = 'https://sushanka.com.np'
function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export async function GET() {
  const entries = (await getJourney()).slice(0, 30)
  const items = entries.map(item => {
    const url = new URL(item.href, origin).href
    const date = item.date.length >= 10 ? '<pubDate>' + new Date(item.date).toUTCString() + '</pubDate>' : ''
    return '<item><title>' + escapeXml(item.title) + '</title><link>' + escapeXml(url) +
      '</link><guid isPermaLink="false">' + escapeXml(origin + '/life#' + item.id) +
      '</guid><description>' + escapeXml(item.text) + '</description>' + date + '</item>'
  })
  const xml = '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>' +
    '<title>Sushanka Lamichhane — Life in progress</title><link>' + origin +
    '/life</link><description>Writing, projects and milestones</description>' +
    items.join('') + '</channel></rss>'
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
