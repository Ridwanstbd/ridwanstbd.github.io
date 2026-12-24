import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { company } from "@/data/readonelabs";
import type { Lang } from "@/types/lang";
import "@/app/globals.css";
import "@/app/theme.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

/** Dokumen HTML untuk root layout setiap bahasa: font, CSS global, dan data terstruktur. */
export function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  const { brand, legalName, nib } = company;
  const organization = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "#organisasi",
        name: brand,
        legalName,
        identifier: { "@type": "PropertyValue", propertyID: "NIB", value: nib },
        areaServed: "ID",
      },
      {
        "@type": "WebSite",
        name: brand,
        alternateName: legalName,
        inLanguage: lang,
        publisher: { "@id": "#organisasi" },
      },
    ],
  };

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={jakarta.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
      </body>
    </html>
  );
}
