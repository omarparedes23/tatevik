import { clsx, type ClassValue } from "clsx";
import { twMerge }               from "tailwind-merge";
import { Category }              from "./types";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format date for display */
export function formatDate(dateString: string, locale: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale === "ru" ? "ru-RU" : "en-US", {
    year:  "numeric",
    month: "long",
    day:   "numeric",
  });
}

/** Category display labels */
export const categoryLabels: Record<Category, { en: string; ru: string }> = {
  style:         { en: "Style",         ru: "Стиль" },
  life:          { en: "Life",          ru: "Жизнь" },
  relationships: { en: "Relationships", ru: "Отношения" },
  travel:        { en: "Travel",        ru: "Путешествия" },
  psychology:    { en: "Psychology",    ru: "Психология" },
  dance:         { en: "Dance",         ru: "Танец" },
  inspiration:   { en: "Inspiration",   ru: "Вдохновение" },
  soul:          { en: "Soul",          ru: "Крик души" },
};

/** Estimate reading time from raw content */
export function estimateReadingTime(content: string, locale: string): string {
  const wpm = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wpm);
  return locale === "ru"
    ? `${minutes} мин. чтения`
    : `${minutes} min read`;
}
