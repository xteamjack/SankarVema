<script setup lang="ts">
const { data: items } = await useAsyncData('papers-index', () =>
  queryCollection('writing').where('path', 'LIKE', '/writing/papers/%').order('date', 'DESC').all(),
)

// Only published papers are listed. Drafts (draft: true) stay hidden until they
// are flipped to draft: false; the paper page itself still opens by direct URL.
const visible = computed(() => (items.value ?? []).filter((i: any) => !i.draft))

useSeoMeta({
  title: 'White papers',
  description:
    'Long-form, source-checked analysis of AI research and what it means for enterprise technology leaders.',
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="White papers"
      title="The full analysis, with every number checked."
      subtitle="Long-form papers on AI research and what it means for the enterprise. The short versions live in Writing."
    />

    <div class="wrap py-16">
      <div v-if="visible.length" class="mb-9 flex items-baseline gap-1.5 border-b border-[var(--color-hair)] pb-6">
        <span class="font-[family-name:var(--font-display)] text-3xl leading-none text-[var(--color-fg)]">{{ visible.length }}</span>
        <span class="text-sm text-[var(--color-fg-muted)]">{{ visible.length === 1 ? 'paper' : 'papers' }}</span>
        <NuxtLink to="/writing" class="link-underline ml-auto text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]">All writing</NuxtLink>
      </div>

      <div v-if="visible.length" class="grid gap-6 md:grid-cols-2">
        <PostCard v-for="item in visible" :key="item.path" :item="item" />
      </div>
      <p v-else class="text-[var(--color-fg-muted)]">No white papers published yet.</p>
    </div>
  </div>
</template>
