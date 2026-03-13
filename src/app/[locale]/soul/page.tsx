import type { Metadata }   from "next";
import { getTranslations } from "next-intl/server";
import { getSoulPosts }    from "@/lib/posts";
import FadeIn              from "@/components/FadeIn";
import GoldDivider         from "@/components/GoldDivider";
import ArticleCard         from "@/components/ArticleCard";

interface SoulPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: SoulPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "soul" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function SoulPage({ params }: SoulPageProps) {
  const { locale } = await params;
  const t     = await getTranslations({ locale, namespace: "soul" });
  const posts = getSoulPosts(locale as "en" | "ru");

  return (
    <div className="bg-soul min-h-screen">
      {/* ── Header ────────────────────────────────────────────── */}
      <section className="pt-36 pb-16 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <FadeIn>
          <p className="eyebrow text-rose-dust mb-4">{t("eyebrow")}</p>
          <h1 className="font-serif text-display-lg text-brown-700 mb-6">{t("title")}</h1>
          <p className="text-brown-500 leading-relaxed max-w-lg mx-auto">{t("subtitle")}</p>
          <GoldDivider center />
        </FadeIn>
      </section>

      {/* ── Posts ─────────────────────────────────────────────── */}
      <section className="pb-24 px-6 md:px-12 max-w-3xl mx-auto">
        <div className="space-y-12">
          {posts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.1}>
              <ArticleCard post={post} locale={locale} variant="soul" />
            </FadeIn>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-20 text-brown-400">
            <p className="font-serif text-xl italic">
              {locale === "ru"
                ? "Тишина тоже несёт смысл."
                : "Silence, too, carries meaning."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
