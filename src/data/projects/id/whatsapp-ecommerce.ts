import type { ProjectTranslation } from "@/types/project";

export const whatsappEcommerce: ProjectTranslation = {
  title: "E-commerce berbasis WhatsApp",
  role: "Developer tunggal untuk PT Eleanor Project Global Indonesia (Eleanor Farm), bekerja langsung dengan pemilik usaha",
  period: "Jun 2024 – Okt 2025",
  problem: "Berjualan lewat chat membuat ongkir, resi, dan voucher ditangani secara manual.",
  solution:
    "Login OTP WhatsApp, API kurir JNE untuk ongkir, resi, dan pelacakan, voucher QR, deployment dengan Docker.",
  result: "Diselesaikan lewat 35 pull request yang di-review",
  stack: "Laravel 11, Docker, API JNE",
  decisions: [
    {
      title: "Laporkan batasan integrasi sebelum membangun di sekitarnya",
      role: "Keputusan saya",
      context:
        "Pemilik usaha ingin form pemesanan pihak ketiga dipasang di keranjang toko. Setelah saya periksa, layanan itu hanya mendukung satu form per produk di landing page. Layanan itu tidak bisa menerima keranjang berisi banyak barang.",
      options: [
        "Memaksakannya dan merilis keranjang yang setengah berfungsi",
        "Memberi tahu pemilik usaha sebelum membangun, dan tetap memakai keranjang sendiri dengan checkout WhatsApp dan rotator CS",
      ],
      reason:
        'Checkout yang setengah berfungsi menghilangkan pesanan tanpa ketahuan. Mengatakan "alat ini tidak bisa" di awal hanya butuh satu pesan.',
    },
  ],
  smallerCalls: [
    "Jumlah produk per halaman di mobile dikurangi dari 24 menjadi 8, supaya pelanggan sampai ke testimoni tanpa menggulir terus-menerus.",
  ],
};
