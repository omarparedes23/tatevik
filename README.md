# Tatevik — Personal Editorial Website

A high-end minimalist editorial website for **Tatevik** (Tata), an Armenian thinker and lifestyle writer based in Moscow. Inspired by *Kinfolk* and *Cereal Magazine*.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 + `@tailwindcss/typography` |
| Animations | Framer Motion |
| Content | MDX via `next-mdx-remote` + `gray-matter` |
| i18n | `next-intl` v3 |
| Images | Next.js `<Image>` + Unsplash CDN |
| Font | Playfair Display (serif) + Inter (sans) |

---

## Project Structure

```
tatevik/
├── content/
│   └── posts/
│       ├── en/               # English MDX posts
│       └── ru/               # Russian MDX posts
├── messages/
│   ├── en.json               # English UI strings
│   └── ru.json               # Russian UI strings
├── public/
│   └── images/               # Static local assets (if any)
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout (minimal shell)
│   │   ├── not-found.tsx     # Global 404
│   │   └── [locale]/         # Locale-scoped routes
│   │       ├── layout.tsx    # Locale layout (Navbar, Footer, metadata)
│   │       ├── page.tsx      # Home
│   │       ├── about/
│   │       │   └── page.tsx
│   │       ├── journal/
│   │       │   ├── page.tsx           # Blog feed with category filter
│   │       │   ├── JournalContent.tsx # Client component for filtering
│   │       │   └── [slug]/
│   │       │       └── page.tsx       # Individual article
│   │       ├── soul/
│   │       │   ├── page.tsx           # Soul (крик души) feed
│   │       │   └── [slug]/
│   │       │       └── page.tsx       # Individual soul post
│   │       ├── gallery/
│   │       │   └── page.tsx
│   │       └── contact/
│   │           └── page.tsx
│   ├── components/
│   │   ├── ArticleCard.tsx     # 4 variants: default, featured, compact, soul
│   │   ├── CategoryFilter.tsx  # Client-side category filter buttons
│   │   ├── FadeIn.tsx          # Framer Motion scroll-triggered fade
│   │   ├── Footer.tsx
│   │   ├── GalleryGrid.tsx     # Masonry grid with hover overlays
│   │   ├── GoldDivider.tsx     # Decorative gold ◆ separator
│   │   ├── LanguageSwitcher.tsx
│   │   ├── LionLogo.tsx        # Continuous-line SVG lion mark
│   │   └── Navbar.tsx          # Sticky, transparent-on-hero navbar
│   ├── i18n/
│   │   ├── navigation.ts       # Locale-aware Link, useRouter, usePathname
│   │   ├── request.ts          # next-intl server config
│   │   └── routing.ts          # Locale routing definition
│   ├── lib/
│   │   ├── gallery.ts          # Curated Unsplash image data
│   │   ├── posts.ts            # MDX file reading + parsing utilities
│   │   ├── types.ts            # Shared TypeScript types
│   │   └── utils.ts            # cn(), formatDate(), categoryLabels, etc.
│   └── styles/
│       └── globals.css         # Tailwind directives + design tokens
├── middleware.ts               # next-intl locale routing middleware
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── postcss.config.js
```

---

## Routes

| URL | Page |
|---|---|
| `/` | Redirects to `/en` (via middleware) |
| `/en` | Home (English) |
| `/ru` | Home (Russian) |
| `/en/about` | About Tatevik |
| `/en/journal` | Journal feed with category filter |
| `/en/journal/[slug]` | Single article |
| `/en/soul` | Soul / Крик души feed |
| `/en/soul/[slug]` | Single soul post |
| `/en/gallery` | Masonry photo gallery |
| `/en/contact` | Contact page |

All routes mirror under `/ru/`.

---

## Content

### Writing Posts

Posts live in `content/posts/{locale}/{slug}.mdx`.

**Frontmatter fields:**

```yaml
---
title:       "Your Title"
excerpt:     "One sentence summary shown in cards."
date:        "2025-11-15"          # ISO date, used for sorting
category:    "style"               # See categories below
tags:        ["tag1", "tag2"]
coverImage:  "https://..."         # Unsplash or local /public path
coverAlt:    "Image description"   # Required for accessibility
featured:    true                  # Shows in home hero grid
soul:        true                  # Routes to /soul instead of /journal
---

Your MDX content here...
```

**Available categories:**

`style` · `life` · `relationships` · `travel` · `psychology` · `dance` · `inspiration` · `soul`

> Posts with `soul: true` or `category: "soul"` appear in `/soul` and are excluded from `/journal`.

### Adding Russian Content

Russian posts live in `content/posts/ru/`. The slug must match the English counterpart for cross-language consistency (e.g. `style-the-language-of-a-coat.mdx` in both `en/` and `ru/`).

Placeholder files with frontmatter are already created — add your body content between the frontmatter closing `---` and the end of the file.

---

## Design System

### Palette

| Token | Hex | Usage |
|---|---|---|
| `beige-50` | `#FAFAF7` | Page background |
| `beige-100` | `#F5F0E8` | Card backgrounds, sections |
| `brown-700` | `#54432C` | Body text |
| `brown-500` | `#8B7355` | Muted text, eyebrows |
| `rose-dust` | `#C4A5A0` | Soul section accents |
| `rose-pale` | `#F3E8E6` | Soul section background tint |
| `gold` | `#D4AF37` | Primary accent — links, dividers, logo |

### Typography

- **Headings** — `Playfair Display` (serif), weights 400–700
- **Body** — `Inter` (sans-serif), weights 300–600
- **Eyebrow labels** — `0.75rem`, `tracking-[0.2em]`, uppercase, `text-brown-500`

### Components at a Glance

| Component | Variants |
|---|---|
| `ArticleCard` | `default` `featured` `compact` `soul` |
| `FadeIn` | `direction`: up/down/left/right/none · `delay` · `duration` |
| `LionLogo` | `size` · `color` props |
| `GoldDivider` | `center` prop |

---

## Internationalization

Powered by **next-intl v3**.

- Locale detection and redirects are handled by `middleware.ts`
- All UI strings live in `messages/en.json` and `messages/ru.json`
- Locale-aware navigation uses the helpers in `src/i18n/navigation.ts`
- The language switcher is in `src/components/LanguageSwitcher.tsx`

To add a new locale:
1. Add it to `src/i18n/routing.ts` → `locales` array
2. Create `messages/{locale}.json`
3. Create `content/posts/{locale}/` directory with MDX files

---

## SEO

Each page exports `generateMetadata()` with:
- `title` (with site-level template `%s | Tatevik`)
- `description`
- `openGraph` (title, description, images for articles)
- `alternates.languages` (en/ru hreflang)

Article pages include `openGraph.type: "article"` with `publishedTime`.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) — the middleware will redirect you to `/en`.

---

## Deployment

The site is fully statically renderable. Recommended platforms:

- **Vercel** — zero-config, Next.js native
- **Netlify** — with `@netlify/plugin-nextjs`

Set `NEXT_PUBLIC_SITE_URL` environment variable to your production domain for correct OpenGraph and canonical URLs.

---

## Adding New Sections

1. Create `src/app/[locale]/your-section/page.tsx`
2. Add the route link to `navLinks` in `src/components/Navbar.tsx`
3. Add translation keys to `messages/en.json` and `messages/ru.json`

---

*Built with love in Moscow.*
