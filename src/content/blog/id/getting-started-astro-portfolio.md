---
title: "Memulai dengan Astro untuk Situs Portfolio"
date: 2026-04-10
excerpt: "Bagaimana pendekatan zero-JS-by-default Astro membuatnya sempurna untuk portfolio dan landing page yang cepat dan SEO-friendly."
tags: ["Astro", "Frontend", "Performance"]
---

Ketika saya membangun ulang situs portfolio saya, saya punya satu persyaratan: harus *cepat*. Bukan sekadar "cukup cepat," tapi skor Lighthouse yang hampir sempurna tanpa melawan framework. Astro memberikan itu semua. Jika Anda developer yang ingin membuat portfolio atau landing page, inilah mengapa Anda harus mempertimbangkan Astro dan bagaimana memulainya.

## Apa Itu Astro?

Astro adalah static site generator dengan filosofi unik: **nol JavaScript secara default**. Ia merender halaman Anda ke HTML dan CSS murni saat build time. Anda dapat menambahkan komponen interaktif (React, Vue, Svelte, atau solid-js) hanya di tempat yang diperlukan, di pulau-pulau. Karenanya disebut "Islands Architecture."

## Setup Proyek

Memulai proyek Astro baru hanya satu perintah:

```bash
npm create astro@latest portfolio-saya
```

Anda akan ditanya beberapa opsi: TypeScript (ya), Tailwind (ya untuk saya), dan file contoh (lewati jika ingin bersih). Struktur yang dihasilkan minimal:

```
src/
├── pages/          # Routing berbasis file
├── components/     # Komponen Astro dan framework
├── layouts/        # Layout halaman yang dapat digunakan ulang
├── content/        # Content collection Markdown/MDX
└── styles/         # CSS global
```

## Content Collections untuk Blog atau Proyek

Salah satu fitur terbaik Astro adalah **Content Collections**. Anda mendefinisikan schema, menulis file markdown, dan Astro memvalidasi frontmatter saat build time.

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

Kemudian query collection di halaman Anda:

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

Type-safe, tervalidasi otomatis, dan nol konfigurasi untuk rendering markdown.

## Performa sebagai Prioritas

Karena Astro mengirimkan nol JS secara default, halaman Anda dimuat secepat file HTML statis dari tahun 1999 — tapi dengan CSS modern dan desain. Optimasi gambar, hashing aset, dan generasi sitemap sudah built-in atau ditambahkan dengan integrasi satu baris.

```bash
npx astro add @astrojs/sitemap
```

Satu perintah itu menambahkan integrasi sitemap. Tidak ada file konfigurasi, tidak ada plugin yang harus dicari.

## Hosting dan Deployment

Astro menghasilkan folder `dist/` statis. Anda dapat mendeploynya di mana saja: Cloudflare Pages, Vercel, Netlify, atau bahkan server Nginx sederhana. Portfolio saya di-host di Cloudflare Pages dengan deployment otomatis setiap `git push`.

```bash
npm run build
# Upload dist/ ke host Anda
```

Waktu build cepat karena tidak ada langkah hidrasi — Astro hanya menghasilkan file HTML.

## Kapan Tidak Menggunakan Astro

Astro dibuat khusus untuk situs konten. Jika Anda membangun dashboard yang sangat interaktif atau aplikasi kolaborasi real-time, Anda mungkin lebih cocok dengan Next.js atau Remix. Tapi untuk portfolio, situs marketing, dokumentasi, dan blog, Astro luar biasa.

## Penutup

Astro mengubah cara saya berpikir tentang performa web. Dengan menjadikan nol-JS sebagai default dan islands sebagai pengecualian, ia memaksa Anda untuk hanya mengirimkan apa yang benar-benar dibutuhkan pengguna. Untuk portfolio developer atau blog, saya sangat merekomendasikannya. Situs yang sedang Anda baca ini dibangun dengan Astro.
