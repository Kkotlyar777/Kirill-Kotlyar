import type { Metadata, Viewport } from "next";
import { Geologica, Golos_Text } from "next/font/google";
import "./globals.css";

const text = Golos_Text({ subsets: ["latin", "cyrillic"], variable: "--font-text", display: "swap" });

const show = Geologica({ subsets: ["latin", "cyrillic"], variable: "--font-show", display: "swap" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: host ? new URL(`https://${host}`) : undefined,
  title: "Kirill Kotlyar, fullstack-разработчик",
  description:
    "Middle Fullstack Developer с фокусом на фронтенд: React, Next.js, TypeScript, Node.js. Опыт в цифрах, стек и контакты.",
  authors: [{ name: "Kirill Kotlyar" }],
  openGraph: {
    title: "Kirill Kotlyar, fullstack-разработчик",
    description: "Fullstack-разработчик с упором на фронтенд. Опыт, стек и контакты.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0b09",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${text.variable} ${show.variable}`}>
      <body>{children}</body>
    </html>
  );
}
