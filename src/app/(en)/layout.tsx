import type { ReactNode } from "react";
import { RootDocument } from "@/components/templates/RootDocument";
import { pageMetadata, pageViewport } from "@/lib/page-metadata";

export const metadata = pageMetadata("en");

export const viewport = pageViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
