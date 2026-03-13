"use client";

import { useState }      from "react";
import { useTranslations } from "next-intl";
import { cn }            from "@/lib/utils";
import { Category }      from "@/lib/types";

interface CategoryFilterProps {
  categories: Category[];
  onSelect:   (cat: Category | null) => void;
  active:     Category | null;
}

export default function CategoryFilter({
  categories,
  onSelect,
  active,
}: CategoryFilterProps) {
  const t = useTranslations("categories");
  const j = useTranslations("journal");

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "px-4 py-1.5 text-xs tracking-[0.12em] uppercase transition-all duration-200 border rounded-full",
          active === null
            ? "border-gold text-gold bg-gold/10"
            : "border-beige-300 text-brown-500 hover:border-brown-400 hover:text-brown-700"
        )}
      >
        {j("allCategory")}
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={cn(
            "px-4 py-1.5 text-xs tracking-[0.12em] uppercase transition-all duration-200 border rounded-full",
            active === cat
              ? "border-gold text-gold bg-gold/10"
              : "border-beige-300 text-brown-500 hover:border-brown-400 hover:text-brown-700"
          )}
        >
          {t(cat)}
        </button>
      ))}
    </div>
  );
}
