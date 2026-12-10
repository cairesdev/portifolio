import type { Metadata, Viewport } from "next";
import { Anton, Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { common } from "@/content/common";
import { hasLocale, htmlLang, locales } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });

export const viewport: Viewport = { themeColor: "#161616" };

// Todas as páginas saem prontas do build; outro valor no lugar do idioma é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { meta } = common[lang];

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: "%s · cairesdev" },
    description: meta.description,
    openGraph: {
      type: "website",
      siteName: "cairesdev",
      title: meta.title,
      description: meta.description,
      locale: htmlLang[lang],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={htmlLang[lang]}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${anton.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
