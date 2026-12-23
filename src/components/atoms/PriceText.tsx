import { site } from "@/data/site";
import styles from "./PriceText.module.css";

export function PriceText() {
  return <span className={styles.price}>{site.price}</span>;
}
