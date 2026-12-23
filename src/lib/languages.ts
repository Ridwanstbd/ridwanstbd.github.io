import type { Lang } from "@/types/lang";

/** Tiap bahasa punya halaman sendiri, jadi tautan yang dibagikan ikut membawa bahasanya. */
export const languages: { code: Lang; path: string; label: string }[] = [
  { code: "id", path: "/id/", label: "Bahasa Indonesia" },
  { code: "en", path: "/", label: "English" },
];
