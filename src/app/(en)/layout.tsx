import type { Viewport } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";
import "../globals.css";

export const metadata = pageMetadata("en");

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
