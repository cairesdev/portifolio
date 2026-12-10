import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NotFoundContent } from "@/components/not-found-content";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = { title: "404 · cairesdev" };

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${geistMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <NotFoundContent />
      </body>
    </html>
  );
}
