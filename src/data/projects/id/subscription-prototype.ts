import type { ProjectTranslation } from "@/types/project";

export const subscriptionPrototype: ProjectTranslation = {
  title: "Prototipe tagihan langganan dengan Lemon Squeezy",
  role: "Developer di PT Sukses Sistem Nusantara (EstontInc); ketua proyek mengajukan pertanyaannya, saya membangun prototipenya",
  period: "Nov 2024",
  problem:
    "Kalau Lemon Squeezy yang menangani pembayaran, bagaimana pembeli bisa melihat atau membatalkan langganan padahal kami tidak menyimpan kredensial mereka?",
  solution:
    "Prototipe yang berjalan: daftar produk dari API, checkout di halaman Lemon Squeezy, dan riwayat pembelian yang dicari lewat email, tanpa password.",
  result:
    "Pertanyaan terjawab dengan prototipe yang berjalan, dan celah akses gratis tertangkap sebelum sampai ke produk sungguhan",
  decisions: [
    {
      title: "Mengubah status tidak sama dengan menagih",
      role: "Keputusan saya, berawal dari pertanyaan ketua proyek",
      context:
        "Fitur batal dan langganan ulang versi pertama saya hanya mengirim PATCH yang mengubah status langganan. Ketua proyek mencobanya dan bertanya kenapa berlangganan lagi setelah batal tidak meminta pembayaran. Yang berubah hanya statusnya; tidak ada tagihan baru yang dibuat.",
      options: [
        "Mempertahankan langganan ulang lewat perubahan status: mudah dibuat, tetapi pengguna bisa mendapat layanan tanpa membayar",
        "Menghapus langganan ulang, sehingga pengguna yang sudah batal harus melewati checkout baru",
      ],
      reason:
        "Setiap pengaktifan ulang harus melewati pembayaran, jadi status di aplikasi selalu sesuai dengan tagihan yang nyata.",
    },
  ],
  lesson:
    'Untuk setiap aksi yang melibatkan uang, saya akan menulis skenario uji dari sisi tagihan lebih dulu ("apakah tagihan baru dibuat?"), bukan hanya dari tampilan layar.',
};
