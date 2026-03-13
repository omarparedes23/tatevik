import type { Metadata }   from "next";
import { getTranslations } from "next-intl/server";
import FadeIn              from "@/components/FadeIn";
import GoldDivider         from "@/components/GoldDivider";
import LionLogo            from "@/components/LionLogo";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-beige-50">
      <div className="max-w-lg w-full text-center pt-20 pb-24">
        <FadeIn>
          <LionLogo size={56} className="mx-auto mb-8" />
          <p className="eyebrow mb-4">{t("eyebrow")}</p>
          <h1 className="font-serif text-display-md text-brown-700 mb-6">{t("title")}</h1>
          <p className="text-brown-500 leading-relaxed mb-8">{t("subtitle")}</p>
          <GoldDivider center />
        </FadeIn>

        <FadeIn delay={0.2} className="space-y-4 mt-8">
          {/* Instagram */}
          <a
            href="https://instagram.com/tatevik"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 w-full border border-brown-300 text-brown-600 text-sm tracking-[0.1em] px-8 py-4 hover:border-gold hover:text-gold transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
            </svg>
            {t("instagram")}
          </a>

          {/* Email */}
          <a
            href="mailto:hello@tatevik.com"
            className="group flex items-center justify-center gap-3 w-full border border-beige-300 text-brown-500 text-sm tracking-[0.1em] px-8 py-4 hover:border-gold hover:text-gold transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            {t("email")}
          </a>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="text-xs text-brown-400 mt-10 leading-relaxed max-w-sm mx-auto">
            {t("note")}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
