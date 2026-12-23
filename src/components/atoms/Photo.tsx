import Image from "next/image";
import { cx } from "@/lib/cx";
import styles from "./Photo.module.css";

interface PhotoProps {
  /** Kosongkan untuk menampilkan kotak placeholder abu-abu. */
  src?: string;
  alt: string;
  width: number;
  height: number;
  /** Teks di dalam kotak placeholder. */
  placeholder?: string;
  /** Gambar tanpa bingkai, untuk PNG/WebP transparan. */
  plain?: boolean;
  /** Muat segera, khusus gambar di layar pertama. */
  eager?: boolean;
  className?: string;
}

export function Photo({
  src,
  alt,
  width,
  height,
  placeholder,
  plain,
  eager,
  className,
}: PhotoProps) {
  const classes = cx(styles.photo, plain && styles.plain, className);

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

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={classes}
    />
  );
}
