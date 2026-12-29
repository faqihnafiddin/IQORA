export type MenuId =
  | "home"
  | "susun-kalam"
  | "quran"
  | "iqra"
  | "doa"
  | "dzikir"
  | "hadits"
  | "ramadhan"
  | "kiblat"
  | "jadwal-sholat"
  | "umroh"
  | "sholat"
  | "jenazah"
  | "kisah-nabi"
  | "kisah-sahabat"
  | "profil"
  | "pengaturan"
  | "support";

export interface MenuItem {
  id: MenuId;
  label: string;
  description: string;
  category: "utama" | "ibadah" | "kisah" | "lainnya";
  badge?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "home",
    label: "Beranda",
    description: "Ringkasan progres hafalan dan akses cepat semua fitur",
    category: "utama",
  },
  {
    id: "susun-kalam",
    label: "Susun Kalam",
    description: "Game merangkai urutan kata ayat Al-Qur'an secara interaktif",
    category: "utama",
    badge: "Game",
  },
  {
    id: "quran",
    label: "Al-Qur'an",
    description: "Bacaan Al-Qur'an lengkap dengan terjemahan",
    category: "utama",
  },
  {
    id: "iqra",
    label: "Iqra",
    description: "Belajar membaca huruf hijaiyah dari dasar",
    category: "utama",
  },
  {
    id: "jadwal-sholat",
    label: "Jadwal Sholat",
    description: "Jadwal azan & waktu sholat wilayah Indonesia dan seluruh dunia",
    category: "ibadah",
    badge: "Live",
  },
  {
    id: "doa",
    label: "Doa Harian",
    description: "Kumpulan doa sehari-hari beserta arti dan dalilnya",
    category: "ibadah",
  },
  {
    id: "dzikir",
    label: "Dzikir",
    description: "Dzikir pagi, petang, dan tasbih digital",
    category: "ibadah",
  },
  {
    id: "hadits",
    label: "Hadits",
    description: "Koleksi hadits pilihan lengkap dengan perawi dan terjemahan",
    category: "ibadah",
  },
  {
    id: "ramadhan",
    label: "Ramadhan",
    description: "Panduan ibadah, niat puasa, dan amalan bulan Ramadhan",
    category: "ibadah",
  },
  {
    id: "kiblat",
    label: "Arah Kiblat",
    description: "Penunjuk arah kiblat menuju Ka'bah",
    category: "ibadah",
  },
  {
    id: "umroh",
    label: "Panduan Umroh",
    description: "Tata cara, niat, dan doa-doa ibadah Umroh",
    category: "ibadah",
  },
  {
    id: "sholat",
    label: "Tata Cara Sholat",
    description: "Panduan gerakan dan bacaan sholat fardhu & sunnah",
    category: "ibadah",
  },
  {
    id: "jenazah",
    label: "Pengurusan Jenazah",
    description: "Tata cara memandikan, mengkafani, menyolatkan, dan menguburkan",
    category: "ibadah",
  },
  {
    id: "kisah-nabi",
    label: "Kisah Nabi",
    description: "Sirah dan keteladanan 25 Nabi dan Rasul",
    category: "kisah",
  },
  {
    id: "kisah-sahabat",
    label: "Kisah Sahabat",
    description: "Kisah inspiratif para sahabat Rasulullah SAW",
    category: "kisah",
  },
  {
    id: "profil",
    label: "Profil",
    description: "Statistik bintang, pencapaian, dan riwayat belajar",
    category: "lainnya",
  },
  {
    id: "pengaturan",
    label: "Pengaturan",
    description: "Preferensi tampilan, mode Ramadhan, dan audio",
    category: "lainnya",
  },
  {
    id: "support",
    label: "Dukung IQORA",
    description: "Dukungan pengembangan aplikasi agar tetap gratis",
    category: "lainnya",
  },
];
