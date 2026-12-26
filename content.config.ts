import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineContentConfig, defineCollection, z } from '@nuxt/content'

// The content lives in `app/content` (alongside the rest of the Nuxt 4 srcDir),
// so every collection reads from there explicitly.
const cwd = fileURLToPath(new URL('./app/content', import.meta.url))

// Writing that is not finished: front matter says `draft: true`, or `status:` is
// outline or draft. These files are left out of the build completely, so they have
// no page, list entry, feed item or copy in the site's data files. To publish one,
// set `draft: false` and remove the status line.
const writingDir = fileURLToPath(new URL('./app/content/writing', import.meta.url))
const unfinishedWriting = readdirSync(writingDir, { recursive: true })
  .map((f) => String(f).replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.md'))
  .filter((f) => {
    const frontMatter = readFileSync(`${writingDir}/${f}`, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
    return /^draft:\s*true\b/m.test(frontMatter) || /^status:\s*["']?(outline|draft)\b/im.test(frontMatter)
  })
  .map((f) => `writing/${f}`)

const contact = z
  .object({
    email: z.string().optional(),
    linkedin: z.string().optional(),
    github: z.string().optional(),
    blog: z.string().optional(),
    twitter: z.string().optional(),
  })
  .optional()

export default defineContentConfig({
  collections: {
    // Home hero (home/hero.md)
    home: defineCollection({
      type: 'page',
      source: { include: 'home/**', cwd },
      schema: z.object({
        role: z.string().optional(),
        tagline: z.string().optional(),
        location: z.string().optional(),
        contact,
        headline: z.string().optional(),
        intro: z.string().optional(),
        metrics: z
          .array(z.object({ value: z.string(), label: z.string() }))
          .optional(),
        capabilities: z
          .array(
            z.object({
              title: z.string(),
              tagline: z.string().optional(),
              body: z.string().optional(),
              link: z.string().optional(),
              cta: z.string().optional(),
            }),
          )
          .optional(),
      }),
    }),

    // Awards & recognition (achievements.yml)
    achievements: defineCollection({
      type: 'data',
      source: { include: 'achievements.yml', cwd },
      schema: z.object({
        intro: z.string().optional(),
        items: z.array(
          z.object({
            year: z.union([z.number(), z.string()]).optional(),
            title: z.string(),
            org: z.string().optional(),
            note: z.string().optional(),
          }),
        ),
      }),
    }),

    // Industry assignments — consulting, delivery, offering design (assignments.yml)
    assignments: defineCollection({
      type: 'data',
      source: { include: 'assignments.yml', cwd },
      schema: z.object({
        intro: z.string().optional(),
        segments: z.array(
          z.object({
            title: z.string(),
            summary: z.string().optional(),
            highlights: z.array(z.string()).optional(),
          }),
        ),
        customers: z.array(
          z.object({
            name: z.string(),
            sector: z.string().optional(),
            logo: z.string().optional(),
          }),
        ),
      }),
    }),

    // Open-source & community contributions (contributions.yml)
    contributions: defineCollection({
      type: 'data',
      source: { include: 'contributions.yml', cwd },
      schema: z.object({
        intro: z.string().optional(),
        items: z.array(
          z.object({
            title: z.string(),
            role: z.string().optional(),
            era: z.string().optional(),
            note: z.string().optional(),
            link: z.string().optional(),
          }),
        ),
      }),
    }),

    // Long-form standalone pages at the content root (advisory.md, …)
    pages: defineCollection({
      type: 'page',
      source: { include: '*.md', cwd },
      schema: z.object({
        subtitle: z.string().optional(),
      }),
    }),

    // About page narrative (about/principles.md)
    about: defineCollection({
      type: 'page',
      source: { include: 'about/*.md', cwd },
      schema: z.object({
        subtitle: z.string().optional(),
      }),
    }),

    // Career timeline (about/timeline.yml)
    timeline: defineCollection({
      type: 'data',
      source: { include: 'about/timeline.yml', cwd },
      schema: z.object({
        entries: z.array(
          z.object({
            year: z.union([z.number(), z.string()]),
            role: z.string(),
            company: z.string(),
            note: z.string().optional(),
          }),
        ),
      }),
    }),

    // Work domains — practice areas that group the case studies (domains.yml)
    domains: defineCollection({
      type: 'data',
      source: { include: 'domains.yml', cwd },
      schema: z.object({
        items: z.array(
          z.object({
            key: z.string(),
            title: z.string(),
            thesis: z.string().optional(),
            order: z.number().optional(),
          }),
        ),
      }),
    }),

    // Case studies (work/*.md)
    work: defineCollection({
      type: 'page',
      source: { include: 'work/**', cwd },
      schema: z.object({
        slug: z.string().optional(),
        domain: z.string().optional(),
        role: z.string().optional(),
        context: z.string().optional(),
        scale: z.string().optional(),
        impact: z.string().optional(),
        year: z.union([z.number(), z.string()]).optional(),
        status: z.string().optional(),
        stack: z.array(z.string()).optional(),
        tags: z.array(z.string()).optional(),
        hero: z.string().optional(),
        draft: z.boolean().optional(),
      }),
    }),

    // Essays / writing (writing/*.md)
    // Companion LinkedIn copies (writing/*.linkedIn.md) are stored alongside
    // each post but excluded here so they never become published pages.
    writing: defineCollection({
      type: 'page',
      source: { include: 'writing/**', exclude: ['writing/*.linkedIn.md', 'writing/*.linkedin.md', ...unfinishedWriting], cwd },
      schema: z.object({
        slug: z.string().optional(),
        date: z.union([z.string(), z.date()]).optional(),
        tags: z.array(z.string()).optional(),
        excerpt: z.string().optional(),
        // Optional hand-written abstract for the /writing abstract view. When
        // absent, the view uses the post's opening paragraphs.
        abstract: z.string().optional(),
        status: z.string().optional(),
        // Share image (path under public/, e.g. /share/ncm-og.png, 1200x627)
        // and its alt text, used for the og:image / twitter:image tags.
        image: z.string().optional(),
        imageAlt: z.string().optional(),
        draft: z.boolean().optional(),
      }),
    }),
  },
})
