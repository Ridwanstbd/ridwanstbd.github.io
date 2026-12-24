import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { company } from "@/data/readonelabs";
import { cx } from "@/lib/cx";
import { themeScript } from "@/lib/theme";
import type { Lang } from "@/types/lang";
import "@/app/theme.css";
import "@/app/globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
});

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
    // data-theme diisi themeScript sebelum React berjalan.
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={cx(jakarta.variable, instrument.variable)}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
      </body>
    </html>
  );
}
