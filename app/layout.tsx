import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";

import "./globals.css";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.legalName} | Procurement, Shipping & Delivery`,
    template: `%s | ${siteConfig.legalName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.legalName,
  keywords: [
    "Lagos logistics",
    "International procurement",
    "freight forwarding Nigeria",
    "importation coaching",
    "same-day delivery Lagos",
    "SendAsap",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: siteConfig.legalName,
    title: `${siteConfig.legalName} | Procurement, Shipping & Delivery`,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A1B2A",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-bg font-sans text-bone antialiased">
        {children}
      </body>
    </html>
  );
}
