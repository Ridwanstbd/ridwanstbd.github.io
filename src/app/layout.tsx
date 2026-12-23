import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.jobTitle} — ${site.name}`,
  description: `Remote fullstack developer for business systems: POS, inventory, e-commerce and mobile apps. ${site.price}.`,
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
