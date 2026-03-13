import type { Metadata }     from "next";
import { notFound }           from "next/navigation";
import { getTranslations }    from "next-intl/server";
import { MDXRemote }          from "next-mdx-remote/rsc";
import Image                  from "next/image";
import { Link }               from "@/i18n/navigation";
import { getPostBySlug, getAllSlugs } from "@/lib/posts";
import { formatDate, categoryLabels } from "@/lib/utils";
import FadeIn                 from "@/components/FadeIn";
import GoldDivider            from "@/components/GoldDivider";

interface PostPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams(): Array<{ locale: string; slug: string }> {
  const locales = ["en", "ru"] as const;
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of locales) {
    const slugs = getAllSlugs(locale);
    for (const slug of slugs) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale as "en" | "ru", slug);
  if (!post) return {};
  const { frontmatter } = post;

  return {
    title:       frontmatter.title,
    description: frontmatter.excerpt,
    openGraph: {
      title:       frontmatter.title,
      description: frontmatter.excerpt,
      images:      [{ url: frontmatter.coverImage, alt: frontmatter.coverAlt }],
      type:        "article",
      publishedTime: frontmatter.date,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale as "en" | "ru", slug);
  if (!post) notFound();

  const { frontmatter, content, readingTime } = post;
  const catLabel = categoryLabels[frontmatter.category]?.[locale as "en" | "ru"];

  return (
    <article>
      {/* ── Cover ─────────────────────────────────────────────── */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src={frontmatter.coverImage}
          alt={frontmatter.coverAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-700/70 via-transparent to-brown-700/20" />
      </div>

      {/* ── Article header ────────────────────────────────────── */}
      <div className="max-w-prose-lg mx-auto px-6 md:px-0 -mt-20 relative z-10">
        <FadeIn>
          <div className="bg-beige-50 p-8 md:p-12 shadow-sm">
            <Link
              href="/journal"
              className="eyebrow hover:text-gold transition-colors mb-6 inline-block"
            >
              ← {catLabel}
            </Link>
            <h1 className="font-serif text-display-md text-brown-700 mb-4 text-balance">
              {frontmatter.title}
            </h1>
            <p className="text-brown-500 text-lg leading-relaxed mb-6">
              {frontmatter.excerpt}
            </p>
            <div className="flex items-center gap-3 text-xs text-brown-400">
              <time dateTime={frontmatter.date}>
                {formatDate(frontmatter.date, locale)}
              </time>
              <span>·</span>
              <span>{readingTime}</span>
            </div>
            <GoldDivider />
          </div>
        </FadeIn>
      </div>

      {/* ── Article body ──────────────────────────────────────── */}
      <FadeIn delay={0.15}>
        <div className="max-w-prose-lg mx-auto px-6 md:px-0 py-12">
          <div className="prose prose-editorial max-w-none prose-headings:font-serif prose-a:text-gold prose-blockquote:border-gold prose-blockquote:font-serif prose-blockquote:italic">
            <MDXRemote source={content} />
          </div>
        </div>
      </FadeIn>

      {/* ── Back link ─────────────────────────────────────────── */}
      <div className="max-w-prose-lg mx-auto px-6 md:px-0 pb-20">
        <GoldDivider />
        <Link
          href="/journal"
          className="eyebrow hover:text-gold transition-colors"
        >
          ← Back to Journal
        </Link>
      </div>
    </article>
  );
}