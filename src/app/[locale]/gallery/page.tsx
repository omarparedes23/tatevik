import type { Metadata }   from "next";
import { getTranslations } from "next-intl/server";
import { galleryImages }   from "@/lib/gallery";
import GalleryGrid         from "@/components/GalleryGrid";
import FadeIn              from "@/components/FadeIn";
import GoldDivider         from "@/components/GoldDivider";

interface GalleryPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: GalleryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });

  return (
    <>
      {/* ── Header ────────────────────────────────────────────── */}
      <section className="pt-36 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
        <FadeIn>
          <p className="eyebrow mb-4">{t("eyebrow")}</p>
          <h1 className="font-serif text-display-lg text-brown-700 mb-4">{t("title")}</h1>
          <p className="text-brown-500 max-w-lg leading-relaxed">{t("subtitle")}</p>
          <GoldDivider />
        </FadeIn>
      </section>

      {/* ── Masonry grid ──────────────────────────────────────── */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">
        <GalleryGrid images={galleryImages} />
      </section>
    </>
  );
}
