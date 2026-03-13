import type { Metadata }   from "next";
import { getTranslations } from "next-intl/server";
import { Link }            from "@/i18n/navigation";
import { getFeaturedPosts } from "@/lib/posts";
import { categoryLabels }  from "@/lib/utils";
import ArticleCard         from "@/components/ArticleCard";
import FadeIn              from "@/components/FadeIn";
import GoldDivider         from "@/components/GoldDivider";
import LionLogo            from "@/components/LionLogo";
import { Category }        from "@/lib/types";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("siteTitle"), description: t("siteDescription") };
}

const categories: Category[] = [
  "style", "life", "relationships", "travel",
  "psychology", "dance", "inspiration",
];

export default async function HomePage({ params }: HomePageProps) {
  const { locale }  = await params;
  const t           = await getTranslations({ locale, namespace: "home" });
  const featured    = getFeaturedPosts(locale as "en" | "ru", 4);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="hero-gradient relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Subtle vignette for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-beige-50/40 pointer-events-none" />

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <FadeIn delay={0.1} direction="none">
            <LionLogo size={72} color="#D4AF37" className="mx-auto mb-8" />
          </FadeIn>

          <FadeIn delay={0.2} direction="none">
            <div className="ornament mb-8">
              <span className="text-[10px] tracking-[0.3em] uppercase text-gold/70 font-medium">
                Tatevik
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.35}>
            <h1 className="font-serif text-display-xl text-brown-700 text-balance leading-tight mb-6">
              {t("heroQuote")}
            </h1>
          </FadeIn>

          <FadeIn delay={0.5}>
            <p className="text-brown-500 text-base md:text-lg tracking-wide mb-10">
              {t("heroSubtitle")}
            </p>
          </FadeIn>

          <FadeIn delay={0.7} direction="up">
            <Link
              href="/journal"
              className="inline-block border border-gold text-gold text-xs tracking-[0.2em] uppercase px-10 py-3.5 hover:bg-gold hover:text-beige-50 transition-all duration-500 ease-editorial"
            >
              {t("viewAll")}
            </Link>
          </FadeIn>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-brown-400">
          <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" className="animate-scroll-prompt text-gold">
            <path d="M7 1v18M1 13l6 6 6-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </section>

      {/* ── Featured Articles ─────────────────────────────────── */}
      <section className="section-padding max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="eyebrow mb-2">{t("featured")}</p>
              <GoldDivider className="my-0" />
            </div>
            <Link
              href="/journal"
              className="text-xs tracking-[0.15em] uppercase text-brown-500 hover:text-gold transition-colors link-underline"
            >
              {t("viewAll")}
            </Link>
          </div>
        </FadeIn>

        {featured.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Large featured card */}
            <FadeIn delay={0.1} className="md:row-span-2">
              <ArticleCard
                post={featured[0]}
                locale={locale}
                variant="featured"
                className="h-full"
              />
            </FadeIn>

            {/* Smaller cards on the right */}
            {featured.slice(1, 3).map((post, i) => (
              <FadeIn key={post.slug} delay={0.2 + i * 0.1}>
                <ArticleCard post={post} locale={locale} variant="default" />
              </FadeIn>
            ))}
          </div>
        )}
      </section>

      {/* ── Categories ────────────────────────────────────────── */}
      <section className="section-padding" style={{ background: "linear-gradient(135deg, #F5EEE8 0%, #F7EAEE 50%, #EEE9F8 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="eyebrow mb-2">{t("categories")}</p>
              <GoldDivider center />
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {categories.map((cat, i) => (
              <FadeIn key={cat} delay={i * 0.05}>
                <Link
                  href={`/journal?category=${cat}`}
                  className="group flex flex-col items-center justify-center p-5 border border-pink-dusty/40 hover:border-gold transition-all duration-300 rounded-sm text-center bg-beige-50/80 hover:bg-gold/5"
                >
                  <span className="font-serif text-sm text-brown-700 group-hover:text-gold transition-colors duration-200">
                    {categoryLabels[cat][locale as "en" | "ru"]}
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pull quote ────────────────────────────────────────── */}
      <section className="section-padding text-center max-w-3xl mx-auto">
        <FadeIn>
          <blockquote className="font-serif text-display-md text-brown-700 italic leading-relaxed text-balance">
            &ldquo;The beautiful thing about life is that it keeps asking to be looked at differently.&rdquo;
          </blockquote>
          <GoldDivider center />
          <p className="eyebrow">— Tata</p>
        </FadeIn>
      </section>

      {/* ── Soul teaser ───────────────────────────────────────── */}
      <section className="section-padding" style={{ background: "linear-gradient(150deg, #F9EDEF 0%, #F5E8EE 50%, #EFE8F5 100%)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p className="eyebrow text-rose-dust mb-4">Soul · Крик души</p>
            <h2 className="font-serif text-display-md text-brown-700 mb-6">
              {locale === "ru"
                ? "Пространство для неохраняемых мыслей"
                : "A Space for Unguarded Thoughts"}
            </h2>
            <p className="text-brown-500 max-w-lg mx-auto mb-8 leading-relaxed">
              {locale === "ru"
                ? "Некоторые слова слишком деликатны для обычного журнала. Здесь они находят свой дом."
                : "Some words are too delicate for an ordinary journal. Here they find their home."}
            </p>
            <Link
              href="/soul"
              className="inline-block border border-rose-dust text-rose-dust text-xs tracking-[0.2em] uppercase px-8 py-3 hover:bg-rose-dust hover:text-beige-50 transition-all duration-300"
            >
              {locale === "ru" ? "Войти" : "Enter"}
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
