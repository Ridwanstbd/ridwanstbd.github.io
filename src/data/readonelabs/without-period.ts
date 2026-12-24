/** Supaya titik di akhir jawaban pengunjung tidak dobel di pesan WhatsApp. */
export const withoutPeriod = (answer: string) => answer.trim().replace(/\.+$/, "");
