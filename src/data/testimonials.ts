export interface Testimonial {
  /** Nama asli klien. */
  name: string;
  /** Jabatan dan perusahaan, mis. "CTO, Acme Pty Ltd". */
  role?: string;
  /** Kota/negara, mis. "Sydney, Australia". */
  city?: string;
  /** Tempat testimoni bisa dicek, mis. "Upwork". */
  source?: string;
  /** Kalimat ASLI dari klien, jangan dikarang. */
  quote: string;
  /** Path foto di public/. Kosongkan untuk placeholder abu-abu. */
  photo?: string;
}

export const testimonials: Testimonial[] = [];

/**
 * Selama daftar di atas kosong:
 * false = tampilkan 2 kartu pengingat kuning
 * true  = sembunyikan seluruh bagian testimoni (pakai ini saat halaman tayang)
 */
export const hideTestimonialsWhenEmpty = false;
