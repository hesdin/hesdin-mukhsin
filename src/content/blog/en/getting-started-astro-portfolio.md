---
title: "Getting Started with Astro for Portfolio Sites"
date: 2026-04-10
excerpt: "How Astro's zero-JS-by-default approach makes it perfect for fast, SEO-friendly portfolio and landing pages."
tags: ["Astro", "Frontend", "Performance"]
---

When I rebuilt my portfolio site, I had one requirement: it had to be *fast*. Not just "fast enough," but near-perfect Lighthouse scores without fighting the framework. Astro delivered exactly that. If you are a developer looking to ship a portfolio or landing page, here is why you should consider Astro and how to get started.

## What Is Astro?

Astro is a static site generator with a unique philosophy: **zero JavaScript by default**. It renders your pages to pure HTML and CSS at build time. You can sprinkle interactive components (React, Vue, Svelte, or solid-js) only where needed, on islands. Hence the term "Islands Architecture."

## Project Setup

Starting a new Astro project takes one command:

```bash
npm create astro@latest my-portfolio
```

You will be prompted for a few options: TypeScript (yes), Tailwind (yes for me), and sample files (skip if you want a clean slate). The resulting structure is minimal:

```
src/
├── pages/          # File-based routing
├── components/     # Astro and framework components
├── layouts/        # Reusable page layouts
├── content/        # Markdown/MDX content collections
└── styles/         # Global CSS
```

## Content Collections for Blog or Projects

One of Astro's best features is **Content Collections**. You define a schema, write markdown files, and Astro validates the frontmatter at build time.

```ts
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.date(),
    excerpt: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
  }),
});

export const collections = { blog };
```

Then query the collection in your pages:

```astro
---
import { getCollection } from 'astro:content';

const posts = await getCollection('blog');
const sorted = posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
---

<ul>
  {sorted.map((post) => <li><a href={`/blog/${post.slug}`}>{post.data.title}</a></li>)}
</ul>
```

Type-safe, auto-validated, and zero configuration for markdown rendering.

## Performance First

Because Astro ships zero JS by default, your page loads as fast as a static HTML file from 1999 — but with modern CSS and design. Image optimization, asset hashing, and sitemap generation are built-in or added with one-line integrations.

```bash
npx astro add @astrojs/sitemap
```

That single command adds a sitemap integration. No config files, no plugins to hunt down.

## Hosting and Deployment

Astro generates a static `dist/` folder. You can deploy it anywhere: Cloudflare Pages, Vercel, Netlify, or even a simple Nginx server. My portfolio is hosted on Cloudflare Pages with automatic deployments on every `git push`.

```bash
npm run build
# Upload dist/ to your host
```

Build times are fast because there is no hydration step — Astro just generates HTML files.

## When Not to Use Astro

Astro is purpose-built for content sites. If you are building a highly interactive dashboard or a real-time collaboration app, you probably want Next.js or Remix instead. But for portfolios, marketing sites, documentation, and blogs, Astro is outstanding.

## Wrapping Up

Astro changed how I think about web performance. By making zero-JS the default and islands the exception, it forces you to ship only what the user actually needs. For a developer portfolio or blog, I cannot recommend it enough. This very site you are reading was built with Astro.
