import type { Lang } from "@/types/lang";
import { en } from "./en";
import { id } from "./id";
import type { PageContent } from "./types";

export { company } from "./company";
export type { Accent, ProblemKey } from "./types";

export const content: Record<Lang, PageContent> = { en, id };
