import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/apapa-harbour.jpg",
  imageAlt = "Container port and cargo ship at the waterfront",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.legalName}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.legalName,
      locale: "en_NG",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
