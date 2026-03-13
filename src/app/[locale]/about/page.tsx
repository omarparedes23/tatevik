import type { Metadata }   from "next";
import { getTranslations } from "next-intl/server";
import FadeIn              from "@/components/FadeIn";
import GoldDivider         from "@/components/GoldDivider";
import LionLogo            from "@/components/LionLogo";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return {
    title:       t("title"),
    description: t("body3"),
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-0 px-6 md:px-12 max-w-7xl mx-auto">
        <FadeIn>
          <p className="eyebrow mb-4">{t("eyebrow")}</p>
          <h1 className="font-serif text-display-lg text-brown-700 max-w-xl">
            {t("title")}
          </h1>
        </FadeIn>
      </section>

      {/* ── Intro ─────────────────────────────────────────────── */}
      <section className="section-padding max-w-3xl mx-auto text-center">
        <FadeIn delay={0.1}>
          <LionLogo size={48} className="mx-auto mb-8" />
          <p className="font-serif text-2xl italic text-brown-600 leading-relaxed mb-8">
            {t("intro")}
          </p>
          <GoldDivider center />
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-10 space-y-6 text-brown-600 leading-relaxed text-left">
            <p>{t("body1")}</p>
          </div>
        </FadeIn>
      </section>

      {/* ── Extended ──────────────────────────────────────────── */}
      <section className="bg-beige-100 section-padding">
        <div className="max-w-prose-lg mx-auto space-y-6 text-brown-600 leading-relaxed">
          <p>{t("body3")}</p>
          <p>{t("body4")}</p>
          <p className="font-serif text-xl italic text-brown-500 pt-4">{t("signoff")}</p>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────── */}
      <section className="section-padding max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="eyebrow mb-3">{t("values")}</p>
            <GoldDivider center />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-12">
          {(
            [
              { title: t("value1Title"), body: t("value1Body") },
              { title: t("value2Title"), body: t("value2Body") },
              { title: t("value3Title"), body: t("value3Body") },
            ] as const
          ).map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.15}>
              <div className="text-center space-y-4">
                <LionLogo size={36} className="mx-auto" />
                <h3 className="font-serif text-2xl text-brown-700">{v.title}</h3>
                <p className="text-brown-500 leading-relaxed">{v.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
