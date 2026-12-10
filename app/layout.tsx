import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import JsonLd from "./components/JsonLd";
import { siteGraph } from "@/lib/schema";
import Clarity from "./components/Clarity";
import { Analytics } from "@vercel/analytics/next";
import {
  SITE_URL,
  PERSON_NAME,
  FIRST_NAME,
  TAGLINE,
  SITE_DESCRIPTION,
  X_HANDLE,
} from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PERSON_NAME} | ${TAGLINE}`,
    template: `%s | ${PERSON_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: PERSON_NAME,
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    title: `${PERSON_NAME} | ${TAGLINE}`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: PERSON_NAME,
    locale: "en_US",
    type: "profile",
    firstName: FIRST_NAME,
    username: "Dev-devadath",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON_NAME} | ${TAGLINE}`,
    description: SITE_DESCRIPTION,
    site: X_HANDLE,
    creator: X_HANDLE,
  },
  verification: {
    other: { "msvalidate.01": "4356067F4447C8758B7877826C360DFB" },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <JsonLd data={siteGraph()} />
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
        <Clarity />
      </body>
    </html>
  );
}
