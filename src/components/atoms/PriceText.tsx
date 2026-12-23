import { site } from "@/data/site";
import type { Lang } from "@/types/lang";
import styles from "./PriceText.module.css";

export function PriceText({ lang }: { lang: Lang }) {
  return <span className={styles.price}>{site[lang].price}</span>;
}
