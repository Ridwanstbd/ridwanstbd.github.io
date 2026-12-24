import type { Viewport } from "next";
import type { ReactNode } from "react";
import { RootDocument } from "@/components/templates/RootDocument";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("en");

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#eef2f7" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
