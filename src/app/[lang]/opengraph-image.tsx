import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { home } from "@/content/home";
import { hasLocale, locales } from "@/i18n/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "cairesdev";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#161616",
          color: "#F9FBFF",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 520,
            border: "3px solid #FA681D",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 150,
            bottom: 90,
            width: 120,
            height: 120,
            borderRadius: 28,
            background: "#FA681D",
            transform: "rotate(18deg)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", fontSize: 150, letterSpacing: -7 }}>
          caires<span style={{ color: "#FA681D" }}>dev</span>_
        </div>
        <div style={{ display: "flex", fontSize: 44, color: "#B4B4B8", marginTop: 16 }}>
          {home[lang].hero.headline}
        </div>
      </div>
    ),
    size,
  );
}
