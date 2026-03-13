"use client";

import { useState, useEffect } from "react";
import { useTranslations }     from "next-intl";
import { Link, usePathname }   from "@/i18n/navigation";
import LionLogo                from "./LionLogo";
import LanguageSwitcher        from "./LanguageSwitcher";
import { cn }                  from "@/lib/utils";

interface NavLink {
  key: string;
  href: string;
}

const navLinks: NavLink[] = [
  { key: "home",    href: "/" },
  { key: "about",   href: "/about" },
  { key: "journal", href: "/journal" },
  { key: "soul",    href: "/soul" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
];

export default function Navbar() {
  const t        = useTranslations("nav");
  const pathname = usePathname();

  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [heroVisible,  setHeroVisible]  = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setHeroVisible(window.scrollY < 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [pathname]);

  const isHome = pathname === "/";
  const transparent = isHome && heroVisible;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled || !transparent
            ? "bg-beige-50/95 backdrop-blur-md border-b border-beige-200 shadow-sm"
            : "bg-transparent"
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="Tatevik — Home">
            <LionLogo
              size={36}
              color="#D4AF37"
              className="transition-transform duration-300 group-hover:scale-110"
            />
            <span className="font-serif text-xl tracking-wide text-brown-700 transition-colors duration-300">
              Tatevik
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ key, href }) => {
              const active = pathname === href;
              return (
                <li key={key}>
                  <Link
                    href={href}
                    className={cn(
                      "text-xs tracking-[0.15em] uppercase font-medium transition-colors duration-500 ease-editorial",
                      "link-underline",
                      "text-brown-600 hover:text-gold",
                      active && "text-gold"
                    )}
                  >
                    {t(key)}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Language switcher + mobile hamburger */}
          <div className="flex items-center gap-4">
            <LanguageSwitcher className="hidden md:flex" />

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden flex flex-col gap-1.5 p-1 transition-colors text-brown-700"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span
                className={cn(
                  "block h-px w-6 bg-current transition-all duration-300",
                  menuOpen && "rotate-45 translate-y-2.5"
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-current transition-all duration-300",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-current transition-all duration-300",
                  menuOpen && "-rotate-45 -translate-y-2.5"
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-center items-center",
          "bg-beige-50 transition-all duration-500 md:hidden",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map(({ key, href }) => (
            <li key={key}>
              <Link
                href={href}
                className={cn(
                  "font-serif text-3xl text-brown-700 hover:text-gold transition-colors duration-200",
                  pathname === href && "text-gold"
                )}
              >
                {t(key)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <LanguageSwitcher />
        </div>
      </div>
    </>
  );
}
