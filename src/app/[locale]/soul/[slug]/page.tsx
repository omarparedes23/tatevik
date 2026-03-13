import type { Metadata }     from "next";
import { notFound }           from "next/navigation";
import { MDXRemote }          from "next-mdx-remote/rsc";
import { Link }               from "@/i18n/navigation";
import { getPostBySlug, getSoulPosts } from "@/lib/posts";
import { formatDate }         from "@/lib/utils";
import FadeIn                 from "@/components/FadeIn";
import GoldDivider            from "@/components/GoldDivider";

interface SoulPostPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return getSoulPosts(locale as "en" | "ru").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: SoulPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale as "en" | "ru", slug);
  if (!post) return {};
  return {
    title:       post.frontmatter.title,
    description: post.frontmatter.excerpt,
  };
}

export default async function SoulPostPage({ params }: SoulPostPageProps) {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale as "en" | "ru", slug);
  if (!post) notFound();

  const { frontmatter, content, readingTime } = post;

  return (
    <div className="bg-soul min-h-screen">
      <article className="max-w-prose-lg mx-auto px-6 md:px-0 pt-36 pb-24">
        <FadeIn>
          <Link href="/soul" className="eyebrow text-rose-dust hover:text-gold transition-colors mb-8 inline-block">
            ← Soul
          </Link>
          <h1 className="font-serif text-display-md text-brown-700 mb-4 text-balance">
            {frontmatter.title}
          </h1>
          <div className="flex items-center gap-3 text-xs text-brown-400 mb-8">
            <time dateTime={frontmatter.date}>{formatDate(frontmatter.date, locale)}</time>
            <span>·</span>
            <span>{readingTime}</span>
          </div>
          <GoldDivider />
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="prose prose-editorial max-w-none prose-headings:font-serif prose-a:text-rose-dust prose-blockquote:border-rose-dust prose-blockquote:font-serif prose-blockquote:italic mt-8">
            <MDXRemote source={content} />
          </div>
        </FadeIn>

        <div className="mt-16">
          <GoldDivider />
          <Link href="/soul" className="eyebrow text-rose-dust hover:text-gold transition-colors">
            ← Back to Soul
          </Link>
        </div>
      </article>
    </div>
  );
}
