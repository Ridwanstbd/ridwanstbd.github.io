import Image from "next/image";
import { cx } from "@/lib/cx";
import styles from "./Photo.module.css";

interface PhotoProps {
  /** Kosongkan untuk menampilkan kotak placeholder. */
  src?: string;
  alt: string;
  width: number;
  height: number;
  /** Teks di dalam kotak placeholder. */
  placeholder?: string;
  className?: string;
}

export function Photo({ src, alt, width, height, placeholder, className }: PhotoProps) {
  const classes = cx(styles.photo, className);

  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cx(classes, styles.placeholder)}
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        {placeholder ?? alt}
      </div>
    );
  }

  return <Image src={src} alt={alt} width={width} height={height} className={classes} />;
}
