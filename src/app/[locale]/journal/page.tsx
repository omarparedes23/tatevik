import type { Metadata }   from "next";
import { getTranslations } from "next-intl/server";
import { getAllPosts }      from "@/lib/posts";
import JournalContent      from "./JournalContent";

interface JournalPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: JournalPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "journal" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function JournalPage({ params }: JournalPageProps) {
  const { locale } = await params;
  const posts = getAllPosts(locale as "en" | "ru").filter(
    (p) => !p.frontmatter.soul && p.frontmatter.category !== "soul"
  );

  return <JournalContent posts={posts} />;
}
