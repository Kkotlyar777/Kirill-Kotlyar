import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Navigation from "@/components/layout/Navigation";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kirill Kotlyar — Fullstack Developer",
  description:
    "Middle Fullstack-разработчик. React, Next.js, TypeScript, Node.js, NestJS. SSR/SSG, производительность, сложные интерфейсы.",
  keywords: [
    "fullstack",
    "frontend",
    "developer",
    "react",
    "next.js",
    "typescript",
    "Kirill Kotlyar",
    "Котляр Кирилл",
  ],
  authors: [{ name: "Kirill Kotlyar" }],
  openGraph: {
    title: "Kirill Kotlyar — Fullstack Developer",
    description: "React · Next.js · TypeScript · Node.js",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="cursor-none">
        <Cursor />
        <ScrollProgress />
        <Navigation />
        <SmoothScroll>
          <main className="relative noise">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
