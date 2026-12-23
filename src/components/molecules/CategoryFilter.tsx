import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import styles from "./CategoryFilter.module.css";

interface CategoryFilterProps {
  lang: Lang;
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

export function CategoryFilter({ lang, categories, active, onChange }: CategoryFilterProps) {
  const { work, project } = ui[lang];

  return (
    <div className={styles.filter} role="group" aria-label={work.filterLabel}>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={styles.chip}
          aria-pressed={category === active}
          onClick={() => onChange(category)}
        >
          {project.categories[category] ?? category}
        </button>
      ))}
    </div>
  );
}
