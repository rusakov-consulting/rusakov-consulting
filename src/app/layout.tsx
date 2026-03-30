import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Управленческий консалтинг — Валерий Русаков",
  description:
    "Профессиональный управленческий консалтинг для бизнеса. Диагностика, финансовый консалтинг, система продаж, управление проектами. 10 лет опыта.",
  keywords: [
    "управленческий консалтинг",
    "бизнес консалтинг",
    "финансовый консалтинг",
    "Валерий Русаков",
    "диагностика бизнеса",
    "система продаж",
    "управление проектами",
  ],
  authors: [{ name: "Валерий Русаков" }],
  openGraph: {
    title: "Управленческий консалтинг — Валерий Русаков",
    description:
      "10 лет помогаем предпринимателям наводить порядок в процессах, финансах и продажах.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
