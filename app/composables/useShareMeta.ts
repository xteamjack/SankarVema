// Share tags (Open Graph + Twitter card) for a content page, so a pasted link
// shows a title, summary and image on LinkedIn, WhatsApp, Slack and others.
// Crawlers need absolute URLs, so everything is built from the public siteUrl
// (NUXT_PUBLIC_SITE_URL, default https://guildtrek.com/sankarvema), not from
// the request host or the GitHub Pages copy.
export function useShareMeta(doc: Ref<any>, fallbackTitle: string, type: 'article' = 'article') {
  const route = useRoute()
  const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/+$/, '')

  const abs = (p?: string) => {
    if (!p) return undefined
    if (/^https?:\/\//i.test(p)) return p
    return `${siteUrl}/${p.replace(/^\/+/, '')}`
  }

  const title = computed(() => strip(doc.value?.title) || fallbackTitle)
  const description = computed(() => strip(doc.value?.excerpt) || undefined)
  const image = computed(() => abs(doc.value?.image))
  const url = computed(() => abs(route.path))

  useSeoMeta({
    title: () => title.value,
    description: () => description.value,
    ogType: type,
    ogTitle: () => title.value,
    ogDescription: () => description.value,
    ogUrl: () => url.value,
    ogImage: () => image.value,
    ogImageWidth: () => (image.value ? 1200 : undefined),
    ogImageHeight: () => (image.value ? 627 : undefined),
    ogImageAlt: () => (image.value ? strip(doc.value?.imageAlt) || title.value : undefined),
    twitterCard: () => (image.value ? 'summary_large_image' : 'summary'),
    twitterTitle: () => title.value,
    twitterDescription: () => description.value,
    twitterImage: () => image.value,
  })

  useHead({
    link: () => (url.value ? [{ rel: 'canonical', href: url.value }] : []),
  })
}

function strip(s?: string) {
  return (s ?? '').replace(/&mdash;/g, ', ').replace(/<[^>]*>/g, '')
}
