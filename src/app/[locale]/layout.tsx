import type { Metadata } from "next";
import { notFound }      from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing }       from "@/i18n/routing";
import Navbar            from "@/components/Navbar";
import Footer            from "@/components/Footer";
import "@/styles/globals.css";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params:   Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: {
      default:  t("siteTitle"),
      template: `%s | Tatevik`,
    },
    description: t("siteDescription"),
    metadataBase: new URL("https://tatevik.com"),
    openGraph: {
      type:        "website",
      locale:      locale === "ru" ? "ru_RU" : "en_US",
      siteName:    "Tatevik",
      title:       t("ogTitle"),
      description: t("ogDescription"),
    },
    twitter: {
      card:        "summary_large_image",
      title:       t("ogTitle"),
      description: t("ogDescription"),
    },
    alternates: {
      canonical:  "/",
      languages: {
        en: "/en",
        ru: "/ru",
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ru")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-beige-50 text-brown-700 antialiased">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
