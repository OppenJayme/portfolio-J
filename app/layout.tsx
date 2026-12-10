import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { assetPath, site, siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});
const newsreader = localFont({
  src: "./fonts/newsreader-latin.woff2",
  variable: "--font-newsreader",
  display: "swap",
  weight: "200 800",
});
const description =
  "Ivan Jayme is a Cebu-based Data Analyst focused on business intelligence and reporting automation. Explore Excel, Power Query, Power BI, SQL, and Python case studies.";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Data Analyst & Reporting Automation`,
    template: `%s | ${site.name}`,
  },
  description,
  authors: [{ name: site.fullName }],
  metadataBase: new URL(
    siteUrl ? new URL(siteUrl).origin : "http://127.0.0.1:3000",
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${site.name} — Data Analytics`,
    title: `${site.name} — Data Analyst & Reporting Automation`,
    description,
    images: [
      {
        url: assetPath("/images/social-preview.png"),
        width: 1200,
        height: 630,
        alt: "Ivan Jayme — Data Analyst, Business Intelligence & Reporting Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Data Analyst`,
    description,
    images: [assetPath("/images/social-preview.png")],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f3",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${newsreader.variable}`}>
      <body id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
