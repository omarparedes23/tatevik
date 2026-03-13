"use client";

import { useState }        from "react";
import { useTranslations } from "next-intl";
import { useLocale }       from "next-intl";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ArticleCard         from "@/components/ArticleCard";
import CategoryFilter      from "@/components/CategoryFilter";
import FadeIn              from "@/components/FadeIn";
import GoldDivider         from "@/components/GoldDivider";
import { Post, Category }  from "@/lib/types";

interface JournalContentProps {
  posts: Post[];
}

const allCategories: Category[] = [
  "style", "life", "relationships", "travel",
  "psychology", "dance", "inspiration",
];

export default function JournalContent({ posts }: JournalContentProps) {
  const t      = useTranslations("journal");
  const locale = useLocale();
  const [active, setActive] = useState<Category | null>(null);

  const filtered = active
    ? posts.filter((p) => p.frontmatter.category === active)
    : posts;

  return (
    <>
      {/* ── Header ────────────────────────────────────────────── */}
      <section className="pt-32 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <FadeIn>
          <p className="eyebrow mb-4">{t("eyebrow")}</p>
          <h1 className="font-serif text-display-lg text-brown-700 mb-4">{t("title")}</h1>
          <p className="text-brown-500 max-w-lg leading-relaxed">{t("subtitle")}</p>
          <GoldDivider />
        </FadeIn>
      </section>

      {/* ── Category filter ───────────────────────────────────── */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
        <FadeIn delay={0.1}>
          <CategoryFilter
            categories={allCategories}
            active={active}
            onSelect={setActive}
          />
        </FadeIn>
      </section>

      {/* ── Grid ──────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={active ?? "all"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
          >
            {filtered.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <ArticleCard post={post} locale={locale} variant="default" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-brown-400">
            <p className="font-serif text-xl">No articles found.</p>
          </div>
        )}
      </section>
    </>
  );
}
