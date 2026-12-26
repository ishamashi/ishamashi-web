# ishamashi.com
![Preview](./public/landing.png)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com/)

> **The Digital Headquarters of Icho Ishamashi.**
>
> *Engineering Lead & Technical Consultant.*

This repository holds the source for my personal site and working notes: essays about systems and security, papers with data behind them, and the projects I run. It is built as a consultancy's digital garden rather than a developer portfolio — the pages exist to explain work, not to list tools.

## 🏗 Architecture & Tech Stack

Server-rendered content where possible, with client-side code limited to what the UI actually needs.

- **Framework:** Next.js 16 (App Router) with React 19 and Server Components.
- **Styling:** Tailwind CSS 4 plus shadcn/ui primitives.
- **Content:** MDX via `next-mdx-remote`, frontmatter via `gray-matter`, code highlighting via `rehype-pretty-code` / `shiki`.
- **Papers:** server-rendered editorial pages with numbered outline, sticky table of contents, and PDF generation through `pdfkit`.
- **Typography:** Inter for UI, self-hosted Newsreader for paper and essay body text, monospace for code.
- **SEO:** per-route metadata, `sitemap.xml`, `robots.txt`, and dynamic Open Graph images.
- **Deployment:** Vercel, auto-deployed from `main`.

## ⚡ Key Features

- **Papers:** long-form technical papers with a generated outline, sticky TOC, and a downloadable PDF at `/papers/[slug]/pdf`.
- **Writing:** MDX articles with syntax highlighting, internal heading anchors, and per-article Open Graph images.
- **Work:** client case studies (`/clients`) and ventures (`/ventures`) with structured frontmatter.
- **Homepage:** the latest paper appears as a distinct block above the notes list.
- **Dark Mode:** system-aware theme switching via `next-themes`.
- **SEO & Sharing:** dynamic Open Graph images per route, canonical URLs, sitemap and robots.
- **Responsive:** one column on mobile, editorial two-column layouts from `md` upward.

## 📂 Project Structure

```bash
├── app/                  # Next.js App Router
│   ├── blog/             # Essay listing & detail pages
│   ├── clients/          # Client case studies
│   ├── ventures/         # Projects & ventures
│   ├── papers/           # Paper listing, [slug] pages, and PDF route
│   ├── fonts/            # Self-hosted Newsreader woff2
│   ├── opengraph-image.tsx
│   └── layout.tsx        # Root layout (Navbar, Footer, SEO)
├── components/           # React components
│   ├── paper/            # Paper figures (architecture, timeline)
│   ├── ui/               # shadcn/ui primitives
│   └── ...               # Navbar, Footer, ModeToggle
├── content/              # MDX sources
│   ├── posts/            # Blog articles
│   ├── papers/           # Technical papers
│   ├── clients/          # Client case studies
│   └── ventures/         # Venture pages
├── lib/                  # Content loaders, paper outline/PDF, date helpers, SEO
└── public/               # Static assets
```

## 🚀 Getting Started

To run this project locally:

1. **Clone the repository**

   ```bash
   git clone https://github.com/ishamashi/ishamashi-web.git
   cd ishamashi-web
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open locally**

   Visit [http://localhost:3000](http://localhost:3000).

## 📝 Content Management

Content lives in `content/` and is picked up at build time.

- **Blog post:** `content/posts/<slug>.mdx`
- **Paper:** `content/papers/<slug>.mdx`
- **Client:** `content/clients/<slug>.mdx`
- **Venture:** `content/ventures/<slug>.mdx`

A blog post uses this frontmatter:

```yaml
---
title: "Mengubah X25519 ke X25519MLKEM768: Satu Baris, Dua Algoritma"
publishedAt: "2026-12-22"
summary: "A short description for cards and search results."
tags: ["Security", "TLS", "Infrastructure"]
---
```

A paper adds the fields the paper pages render — `subtitle`, `category`, `status`, `keywords`, and `stats`:

```yaml
---
title: "Mengukur Impresi OOH di Bawah $100 per Unit"
subtitle: "Dua sensor, satu perangkat: penglihatan dan radio"
summary: "What the paper is about."
publishedAt: "2026-12-21"
category: "Hardware & Edge AI"
status: "Terbit"
keywords: ["OOH", "Edge AI", "Raspberry Pi"]
stats:
  - value: "15"
    label: "titik terpasang"
---
```

Clients and ventures have their own schemas; copy an existing file as a starting point.

## 📄 License

There is no open-source license file in this repository yet. The source is public for reading and reference; the writing, papers, and images remain the work of Icho Ishamashi. For reuse, contact me first.

-----

### "Code is a liability. Value is the asset."

**[Icho Ishamashi](https://ishamashi.com)** *Forging Logic into Digital Reality.*
