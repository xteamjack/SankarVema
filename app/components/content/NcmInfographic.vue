<script setup lang="ts">
const words = ['AI', 'writes', 'one', 'word', 'then', 'waits', 'then', 'one', 'more']

const levels = [
  { label: 'Outline', cells: 2 },
  { label: 'Structure', cells: 5 },
  { label: 'Words', cells: 12 },
]

const stats = [
  { value: '10 to 31×', label: 'faster than diffusion models of the same size' },
  { value: '8 to 32', label: 'passes per passage, where diffusion models used 128 to 1,024' },
  { value: '86.1%', label: 'hard Sudoku boards solved. Word by word: under 1%' },
  { value: '4 to 5×', label: 'less training data than the diffusion models it beat' },
]

const matters = [
  'Cheaper text means more bots, more spam and faster agents',
  'Agents that plan 10× faster could finish before a person clicks',
  'More machine text speeds up model collapse',
]

const unproven = [
  'Tested only up to 725M parameters. Frontier models are over 100× larger',
  'No results yet on code or mathematics',
  'Its compressor can swap names, dates and numbers',
]
</script>

<template>
  <figure class="ncm not-prose my-10 overflow-hidden rounded-2xl border border-[var(--color-hair-strong)] bg-[var(--color-ink-850)]">
    <div class="px-6 pt-7 sm:px-9 sm:pt-9">
      <p class="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
        Stanford · Next-Concept Modeling · Oct 2026
      </p>
      <h3 class="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-3xl leading-[1.1] tracking-tight text-[var(--color-fg)] sm:text-4xl">
        Bots now out-browse people. A new method could let machines write
        <span class="text-[var(--color-accent)]">10 to 31× faster.</span>
      </h3>
    </div>

    <div class="px-6 pt-8 sm:px-9">
      <div class="flex items-end justify-between font-[family-name:var(--font-mono)] text-sm">
        <span class="text-[var(--color-warm)]"><b class="text-2xl font-semibold">57.5%</b> bots</span>
        <span class="text-[var(--color-fg-muted)]">people <b class="text-2xl font-semibold text-[var(--color-fg)]">42.5%</b></span>
      </div>
      <div class="mt-2 flex h-3.5 overflow-hidden rounded-full">
        <div class="ncm-bar h-full bg-[var(--color-warm)]" style="width: 57.5%" />
        <div class="h-full flex-1 bg-[var(--color-ink-600)]" />
      </div>
      <p class="mt-2 text-xs text-[var(--color-fg-faint)]">Requests to public web pages, June 2026, Cloudflare</p>
    </div>

    <div class="grid gap-4 px-6 pt-8 sm:grid-cols-2 sm:px-9">
      <div class="rounded-xl border border-[var(--color-hair)] bg-[var(--color-ink-800)] p-5">
        <p class="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-fg-muted)]">Today: word by word</p>
        <div class="mt-4 flex flex-wrap gap-1.5">
          <span
            v-for="(w, i) in words"
            :key="i"
            class="ncm-word rounded-md border border-[var(--color-hair-strong)] px-2 py-1 font-[family-name:var(--font-mono)] text-xs text-[var(--color-fg)]"
            :style="{ animationDelay: `${i * 0.45}s` }"
          >{{ w }}</span>
        </div>
        <p class="mt-4 text-sm text-[var(--color-fg-muted)]">1,000 words means about 1,000 trips through the model, one after another.</p>
      </div>

      <div class="rounded-xl border border-[color:color-mix(in_oklab,var(--color-accent)_40%,transparent)] bg-[color:color-mix(in_oklab,var(--color-accent)_7%,var(--color-ink-850))] p-5">
        <p class="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-accent)]">NCM: outline first, then detail</p>
        <div class="mt-4 space-y-1.5">
          <div v-for="(lv, li) in levels" :key="lv.label" class="flex items-center gap-2">
            <span class="w-16 shrink-0 font-[family-name:var(--font-mono)] text-[10px] uppercase text-[var(--color-fg-faint)]">{{ lv.label }}</span>
            <div class="flex flex-1 gap-1">
              <span
                v-for="c in lv.cells"
                :key="c"
                class="ncm-cell h-4 flex-1 rounded-sm bg-[var(--color-accent)]"
                :style="{ animationDelay: `${li * 1.3}s` }"
              />
            </div>
          </div>
        </div>
        <p class="mt-4 text-sm text-[var(--color-fg-muted)]">Each level is written in one pass, all positions at once.</p>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-px bg-[var(--color-hair)] mt-8 border-y border-[var(--color-hair)] lg:grid-cols-4">
      <div v-for="s in stats" :key="s.value" class="bg-[var(--color-ink-850)] px-6 py-6 sm:px-7">
        <p class="font-[family-name:var(--font-display)] text-3xl leading-none tracking-tight text-[var(--color-fg)] sm:text-4xl">{{ s.value }}</p>
        <p class="mt-2 text-xs leading-snug text-[var(--color-fg-muted)]">{{ s.label }}</p>
      </div>
    </div>

    <div class="grid gap-6 px-6 py-7 sm:grid-cols-2 sm:px-9">
      <div>
        <p class="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-warm)]">Why it matters</p>
        <ul class="mt-3 space-y-2">
          <li v-for="m in matters" :key="m" class="flex gap-2 text-sm text-[var(--color-fg)]">
            <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-warm)]" />{{ m }}
          </li>
        </ul>
      </div>
      <div>
        <p class="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[var(--color-fg-muted)]">Not proven yet</p>
        <ul class="mt-3 space-y-2">
          <li v-for="u in unproven" :key="u" class="flex gap-2 text-sm text-[var(--color-fg)]">
            <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full border border-[var(--color-fg-muted)]" />{{ u }}
          </li>
        </ul>
      </div>
    </div>

    <figcaption class="border-t border-[var(--color-hair)] px-6 py-4 text-xs text-[var(--color-fg-faint)] sm:px-9">
      Sources: Kumbong et al., Stanford Hazy Research, arXiv 2610.14162 (9 Oct 2026). Speed figures are from the paper's own tests on one NVIDIA H100 against diffusion language models. Traffic split: Cloudflare via Tom's Hardware (4 Jun 2026).
    </figcaption>
  </figure>
</template>

<style scoped>
.ncm-word {
  opacity: 0.18;
  animation: ncm-word 4.6s ease-out infinite;
}
.ncm-cell {
  opacity: 0.15;
  animation: ncm-cell 4.6s ease-out infinite;
}
.ncm-bar {
  transform-origin: left;
  animation: ncm-grow 1.2s ease-out both;
}
@keyframes ncm-word {
  0%, 4% { opacity: 0.18; }
  10%, 85% { opacity: 1; border-color: var(--color-fg-muted); }
  100% { opacity: 0.18; }
}
@keyframes ncm-cell {
  0%, 4% { opacity: 0.15; }
  12%, 85% { opacity: 0.9; }
  100% { opacity: 0.15; }
}
@keyframes ncm-grow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
@media (prefers-reduced-motion: reduce) {
  .ncm-word, .ncm-cell, .ncm-bar {
    animation: none;
    opacity: 1;
  }
  .ncm-cell { opacity: 0.9; }
}
</style>
