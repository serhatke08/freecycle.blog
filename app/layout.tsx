import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Freecycle Blog - Free Reuse Marketplace & Freecycling Guide UK",
    template: "%s | Freecycle Blog",
  },
  description: "Discover the best free reuse marketplaces in the UK. Learn about freecycling, free electronics, furniture, and more. Your guide to sustainable living through free trade.",
  keywords: ["freecycle", "free reuse marketplace", "freecycling", "free electronics", "free furniture", "trade websites uk"],
  authors: [{ name: "Freecycle Blog" }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://freecycle.blog",
    siteName: "Freecycle Blog",
    title: "Freecycle Blog - Free Reuse Marketplace & Freecycling Guide UK",
    description: "Discover the best free reuse marketplaces in the UK. Learn about freecycling, free electronics, furniture, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freecycle Blog - Free Reuse Marketplace & Freecycling Guide UK",
    description: "Discover the best free reuse marketplaces in the UK. Learn about freecycling, free electronics, furniture, and more.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://freecycle.blog",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
