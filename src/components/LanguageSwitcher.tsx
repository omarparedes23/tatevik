"use client";

import { useLocale }                        from "next-intl";
import { useRouter }                        from "@/i18n/navigation";
import { usePathname as useNextPathname }   from "next/navigation";
import { cn }                               from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
  dark?:      boolean;
}

export default function LanguageSwitcher({ className, dark }: LanguageSwitcherProps) {
  const locale      = useLocale();
  const router      = useRouter();
  const fullPath    = useNextPathname();

  // Strip the locale segment so next-intl doesn't double-prefix it
  const pathname    = fullPath.replace(/^\/(en|ru)/, "") || "/";

  const handleSwitch = (nextLocale: string) => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  const base = dark
    ? "text-beige-100 hover:text-gold"
    : "text-brown-500 hover:text-gold";

  return (
    <div className={cn("flex items-center gap-1 text-xs tracking-widest font-medium", className)}>
      <button
        onClick={() => handleSwitch("en")}
        className={cn(
          "px-1 py-0.5 transition-colors duration-200 uppercase",
          base,
          locale === "en" ? "text-gold font-semibold" : "opacity-60 hover:opacity-100"
        )}
        aria-label="Switch to English"
      >
        EN
      </button>
      <span className={cn("opacity-30 select-none", dark ? "text-beige-200" : "text-brown-400")}>
        /
      </span>
      <button
        onClick={() => handleSwitch("ru")}
        className={cn(
          "px-1 py-0.5 transition-colors duration-200 uppercase",
          base,
          locale === "ru" ? "text-gold font-semibold" : "opacity-60 hover:opacity-100"
        )}
        aria-label="Switch to Russian"
      >
        RU
      </button>
    </div>
  );
}
