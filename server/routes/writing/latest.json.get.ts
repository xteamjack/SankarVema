/**
 * Public feed of the latest published writing (blogs + white papers), read by
 * the GuildTrek mentor page (mainSite /mentors/sankarvema).
 *
 *   GET <baseURL>writing/latest.json?limit=5
 *   -> { site, items: [{ title, type, date, excerpt, tags, href, url, image }] }
 *
 * Served at /sankarvema/writing/latest.json behind the guildtrek gateway (Nitro
 * prefixes app.baseURL), so a page on the same origin fetches it with no CORS.
 * `href` is origin-relative (base path included) and works on any gateway host
 * (guildtrek.lab, guildtrek.com); `url` is the canonical absolute link.
 * Drafts (draft: true) are never listed.
 */
export default defineEventHandler(async (event) => {
  const limit = Math.min(Math.max(Number(getQuery(event).limit) || 5, 1), 20)
  const base = String(useRuntimeConfig().app.baseURL || '/').replace(/\/+$/, '')
  const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/+$/, '')

  const rows = await queryCollection(event, 'writing')
    .select('title', 'path', 'date', 'excerpt', 'tags', 'draft', 'image')
    .order('date', 'DESC')
    .all()

  const items = rows
    .filter((r: any) => !r.draft)
    .slice(0, limit)
    .map((r: any) => {
      const path = String(r.path || '')
      return {
        title: strip(r.title),
        type: path.startsWith('/writing/papers/') ? 'paper' : 'blog',
        date: isoDay(r.date),
        excerpt: strip(r.excerpt),
        tags: r.tags ?? [],
        href: `${base}${path}`,
        url: siteUrl ? `${siteUrl}${path}` : `${base}${path}`,
        image: r.image ? (siteUrl ? `${siteUrl}${r.image}` : `${base}${r.image}`) : null,
      }
    })

  setResponseHeaders(event, {
    'cache-control': 'public, max-age=600',
    'access-control-allow-origin': '*',
  })
  return { site: siteUrl || base, items }
})

function strip(s?: string) {
  return (s ?? '').replace(/&mdash;/g, ', ').replace(/<[^>]*>/g, '').trim()
}

function isoDay(d: unknown) {
  if (!d) return null
  const date = new Date(d as any)
  return Number.isNaN(date.getTime()) ? String(d) : date.toISOString().slice(0, 10)
}
