<script setup lang="ts">
// One writing entry in "abstract" form, like a paper listing: meta line, title,
// the one-line hook, then a labelled Abstract paragraph and a read link.
//
// The abstract is the `abstract` frontmatter field when a post sets one.
// Otherwise it is taken from the post's opening paragraphs (up to the first
// heading, about 70 words, cut at a sentence end). Posts whose body opens with
// a component (e.g. an infographic) fall back to the excerpt.
const props = defineProps<{ item: any }>()

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const dateLabel = computed(() => {
  const d = props.item?.date
  if (!d) return null
  const date = new Date(d)
  if (Number.isNaN(date.getTime())) return String(d)
  return `${String(date.getDate()).padStart(2, '0')} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
})

function textOf(node: any): string {
  if (typeof node === 'string') return node
  if (!Array.isArray(node)) return ''
  return node.slice(2).map(textOf).join('')
}

const nodes = computed<any[]>(() => {
  const v = props.item?.body?.value
  return Array.isArray(v) ? v : []
})

const words = computed(() =>
  nodes.value.map(textOf).join(' ').split(/\s+/).filter(Boolean).length,
)
const readMins = computed(() => Math.max(1, Math.round(words.value / 220)))

const abstract = computed(() => {
  if (props.item?.abstract) return { text: String(props.item.abstract), cut: false }
  const paras: string[] = []
  for (const n of nodes.value) {
    if (!Array.isArray(n)) continue
    if (/^h[1-6]$/.test(n[0])) break
    if (n[0] === 'p') paras.push(textOf(n).replace(/\s+/g, ' ').trim())
    if (paras.join(' ').split(' ').length >= 70) break
  }
  const all = paras.join(' ').trim()
  if (!all) return null
  const w = all.split(' ')
  if (w.length <= 80) return { text: all, cut: false }
  const head = w.slice(0, 70).join(' ')
  const end = head.search(/[.!?](?=[^.!?]*$)/)
  return end > 120 ? { text: head.slice(0, end + 1), cut: true } : { text: `${head}…`, cut: true }
})
</script>

<template>
  <article class="group border-b border-[var(--color-hair)] py-8 first:pt-0 last:border-b-0">
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-[family-name:var(--font-mono)] text-xs text-[var(--color-fg-faint)]">
      <time v-if="dateLabel">{{ dateLabel }}</time>
      <span v-if="words">· {{ readMins }} min read</span>
      <span v-if="item.status" class="uppercase tracking-wider text-[var(--color-warm)]">{{ item.status }}</span>
    </div>

    <NuxtLink :to="item.path" class="mt-2 block">
      <h3
        class="font-[family-name:var(--font-display)] text-2xl leading-snug tracking-tight text-[var(--color-fg)] transition-colors group-hover:text-[var(--color-accent-soft)]"
        v-html="item.title"
      />
    </NuxtLink>
    <p v-if="item.excerpt" class="mt-2 text-[15px] leading-relaxed text-[var(--color-fg)]/85" v-html="item.excerpt" />

    <div
      v-if="abstract"
      class="mt-4 border-l-2 border-[color:color-mix(in_oklab,var(--color-accent)_45%,transparent)] pl-4"
    >
      <p class="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-[var(--color-accent)]">Abstract</p>
      <p class="mt-1.5 text-sm leading-relaxed text-[var(--color-fg-muted)]">{{ abstract.text }}</p>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <NuxtLink :to="item.path" class="text-sm font-semibold text-[var(--color-accent)] hover:underline underline-offset-4">
        Read the essay →
      </NuxtLink>
      <div v-if="item.tags?.length" class="flex flex-wrap gap-1.5">
        <span v-for="t in item.tags" :key="t" class="tag">#{{ t }}</span>
      </div>
    </div>
  </article>
</template>
