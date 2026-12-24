import type { ProjectTranslation } from "@/types/project";

export const creativeVideoApp: ProjectTranslation = {
  title: "Aplikasi video yang terus menutup sendiri",
  card: {
    problem: "Aplikasi menutup hampir setiap kali pindah halaman, dan berandanya sangat lambat.",
    solutionLabel: "Yang saya kerjakan",
    solution:
      "Video hanya diputar saat terlihat, dan sisa pemutar dibersihkan saat halaman ditutup.",
    result: "Aplikasi tidak lagi menutup sendiri saat pindah halaman.",
  },
  role: "Developer di PT Sukses Sistem Nusantara (EstontInc), bersama seorang ketua proyek",
  period: "Mar – Apr 2026",
  problem:
    "APK demo crash hampir setiap kali pindah halaman, dan beranda sangat lambat sampai HP uji saya macet.",
  solution:
    "Video yang hanya diputar saat terlihat, pembersihan player saat halaman ditutup, dan gambar yang di-cache.",
  result: "Crash saat pindah halaman hilang · video beranda dimuat satu per satu saat digulir",
  decisions: [
    {
      title: "Batasi jumlah video yang diputar, bukan ganti formatnya",
      role: "Keputusan saya",
      context:
        "Semua video di beranda dan galeri komunitas diputar otomatis sekaligus, sehingga HP harus men-decode banyak video pada saat yang sama.",
      options: [
        "Mengganti video dengan GIF: saat diuji ketua proyek, ukuran filenya lebih besar dan kualitasnya turun",
        "Memutar video hanya saat tampil di layar, jadi hanya satu atau dua yang aktif bersamaan",
      ],
      reason:
        "Akar masalahnya adalah jumlah video yang diputar bersamaan, bukan format filenya, jadi mengganti format tidak akan menyelesaikan apa pun. Saya membuat komponen InViewPort yang memutar video saat masuk ke layar dan menghentikannya saat keluar.",
    },
  ],
  smallerCalls: [
    "Crash terjadi karena .pause() dipanggil pada video player yang sudah dihancurkan saat halaman ditutup. Saya membersihkan panggilan-panggilan itu.",
    "Gambar dipindahkan ke expo-image, yang punya cache.",
    "Video beranda dipaksa ke volume 0, karena suaranya masih terdengar di Android.",
  ],
  lesson:
    "Saya akan menguji performa di HP kelas menengah sejak awal, bukan hanya di emulator. Masalah ini baru terlihat setelah APK demo dibuat.",
};
