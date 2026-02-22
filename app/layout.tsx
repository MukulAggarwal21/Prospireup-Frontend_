import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";

import "@/app/globals.css";
import { Providers } from "@/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ProspireUp — Career Platform for Finance Professionals",
    template: "%s | ProspireUp",
  },
  description:
    "India's trusted career ecosystem for CAs, CSs, and CMAs. Find jobs, freelance projects, articleships, and career tools all in one platform.",
  keywords: [
    "CA jobs",
    "CS jobs",
    "CMA jobs",
    "articleship",
    "finance careers",
    "ProspireUp",
    "chartered accountant",
    "freelance audit",
    "mock interview",
    "resume builder",
  ],
  authors: [{ name: "ProspireUp" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ProspireUp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
