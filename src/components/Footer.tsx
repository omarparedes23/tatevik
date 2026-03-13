import { useTranslations } from "next-intl";
import { Link }            from "@/i18n/navigation";
import LionLogo            from "./LionLogo";

export default function Footer() {
  const t    = useTranslations("footer");
  const nav  = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brown-700 text-beige-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-brown-600">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <LionLogo size={32} color="#D4AF37" />
              <span className="font-serif text-xl text-beige-100">Tatevik</span>
            </div>
            <p className="text-sm leading-relaxed text-beige-300 max-w-xs">
              {t("tagline")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="eyebrow text-beige-400 mb-4">Navigation</p>
            <ul className="space-y-2">
              {(["home", "about", "journal", "soul", "gallery", "contact"] as const).map(
                (key) => (
                  <li key={key}>
                    <Link
                      href={key === "home" ? "/" : `/${key}`}
                      className="text-sm text-beige-300 hover:text-gold transition-colors duration-200"
                    >
                      {nav(key)}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Gold divider accent */}
          <div className="space-y-4">
            <p className="eyebrow text-beige-400 mb-4">Connect</p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-beige-300 hover:text-gold transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              Instagram
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-beige-400">
          <p>© {year} Tatevik. {t("rights")}</p>
          <p>{t("madeWith")}</p>
        </div>
      </div>
    </footer>
  );
}
