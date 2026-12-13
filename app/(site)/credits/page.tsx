import type { Metadata } from "next";

import { Container, Eyebrow, SiteButton } from "@/components/site/ui";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Photo Credits",
  description:
    "Photography credits and licenses for images used on the SendAsap website.",
  path: "/credits",
});

const credits = [
  {
    title: "Apapa Harbour, Lagos",
    author: "Quadrex24",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Apapa_port.lagos.jpg",
    usage: "Homepage hero and social sharing image",
  },
  {
    title: "Container ship at Shanghai",
    author: "pete",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    source:
      "https://commons.wikimedia.org/wiki/File:MSC_Valencia_at_Shanghai.jpg",
    usage: "Overseas shipping",
  },
  {
    title: "747 cargo aircraft loading",
    author: "Larsz",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source:
      "https://commons.wikimedia.org/wiki/File:SIA_Cargo_747_loading.jpg",
    usage: "International and express freight",
  },
  {
    title: "FEMA logistics distribution centre warehouse",
    author: "Federal Emergency Management Agency (public domain)",
    license: "Public domain",
    licenseUrl:
      "https://en.wikipedia.org/wiki/Copyright_status_of_works_by_the_federal_government_of_the_United_States",
    source:
      "https://commons.wikimedia.org/wiki/File:Emergency_Planning_and_Security_-_San_Juan,_Puerto_Rico,_May_29,_2012_--_FEMA%27s_Logistics_Management_Division_open_the_agency%27s_new,_strategically-located_Caribbean_Distribution_Cen_-_DPLA_-_d2c4633e1ec7478e8b435ea7ddbce4ce.jpg",
    usage: "International procurement",
  },
  {
    title: "Somolu market street, Lagos",
    author: "Johnbrainyvisuals (Ogedengbe Tobi John)",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source:
      "https://commons.wikimedia.org/wiki/File:Somolu_lagos_heading_towards_Market_street_and_Anuoluwapo_street.jpg",
    usage: "Same-day Lagos delivery",
  },
];

export default function CreditsPage() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="max-w-4xl">
        <Eyebrow>Credits</Eyebrow>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.04em] text-navy sm:text-5xl">
          Photography and licensing.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate">
          Photographs on this website come from Wikimedia Commons and are used
          under their respective licenses. Some images have been cropped or
          resized for layout. SendAsap branding, layout and graphic treatments
          are original to this website.
        </p>

        <ul className="mt-10 divide-y divide-line border-y border-line">
          {credits.map((credit) => (
            <li
              key={credit.title}
              className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8"
            >
              <div>
                <p className="text-sm font-semibold text-navy">
                  {credit.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate">
                  Photograph by {credit.author}. Licensed under{" "}
                  <a
                    href={credit.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy underline decoration-navy/25 underline-offset-2 hover:text-orange-700"
                  >
                    {credit.license}
                  </a>
                  . Used for: {credit.usage}.
                </p>
              </div>
              <a
                href={credit.source}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-slate underline decoration-slate/30 underline-offset-2 transition hover:text-navy"
              >
                Source ↗
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs leading-relaxed text-slate">
          Founders are represented by a typographic monogram, not a portrait. No
          stock image is presented as a photo of SendAsap staff or facilities.
        </p>

        <div className="mt-8">
          <SiteButton href="/" variant="outline">
            Back to home
          </SiteButton>
        </div>
      </Container>
    </section>
  );
}
