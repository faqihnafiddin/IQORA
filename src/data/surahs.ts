export interface AyahData {
  number: number;
  arabic: string;
  translation: string;
  words: string[];
}

export interface SurahData {
  id: number;
  name: string;
  arabicName: string;
  meaning: string;
  revelation: "Makkiyah" | "Madaniyah";
  ayat: AyahData[];
}

export const SURAHS: SurahData[] = [
  {
    id: 1,
    name: "Al-Fatihah",
    arabicName: "الفاتحة",
    meaning: "Pembukaan",
    revelation: "Makkiyah",
    ayat: [
      {
        number: 1,
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.",
        words: ["بِسْمِ", "اللَّهِ", "الرَّحْمَٰنِ", "الرَّحِيمِ"],
      },
      {
        number: 2,
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        translation: "Segala puji bagi Allah, Tuhan seluruh alam.",
        words: ["الْحَمْدُ", "لِلَّهِ", "رَبِّ", "الْعَالَمِينَ"],
      },
      {
        number: 3,
        arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "Yang Maha Pengasih, Maha Penyayang.",
        words: ["الرَّحْمَٰنِ", "الرَّحِيمِ"],
      },
      {
        number: 4,
        arabic: "مَالِكِ يَوْمِ الدِّينِ",
        translation: "Pemilik hari pembalasan.",
        words: ["مَالِكِ", "يَوْمِ", "الدِّينِ"],
      },
    ],
  },
  {
    id: 103,
    name: "Al-'Asr",
    arabicName: "العصر",
    meaning: "Masa",
    revelation: "Makkiyah",
    ayat: [
      {
        number: 1,
        arabic: "وَالْعَصْرِ",
        translation: "Demi masa.",
        words: ["وَالْعَصْرِ"],
      },
      {
        number: 2,
        arabic: "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ",
        translation: "Sungguh, manusia berada dalam kerugian.",
        words: ["إِنَّ", "الْإِنْسَانَ", "لَفِي", "خُسْرٍ"],
      },
    ],
  },
  {
    id: 108,
    name: "Al-Kautsar",
    arabicName: "الكوثر",
    meaning: "Nikmat yang Banyak",
    revelation: "Makkiyah",
    ayat: [
      {
        number: 1,
        arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
        translation: "Sungguh, Kami telah memberimu (Muhammad) nikmat yang banyak.",
        words: ["إِنَّا", "أَعْطَيْنَاكَ", "الْكَوْثَرَ"],
      },
      {
        number: 2,
        arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
        translation: "Maka laksanakanlah sholat karena Tuhanmu, dan berkurbanlah.",
        words: ["فَصَلِّ", "لِرَبِّكَ", "وَانْحَرْ"],
      },
      {
        number: 3,
        arabic: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
        translation: "Sungguh, orang-orang yang membencimu dialah yang terputus (dari rahmat Allah).",
        words: ["إِنَّ", "شَانِئَكَ", "هُوَ", "الْأَبْتَرُ"],
      },
    ],
  },
  {
    id: 112,
    name: "Al-Ikhlas",
    arabicName: "الإخلاص",
    meaning: "Ikhlas",
    revelation: "Makkiyah",
    ayat: [
      {
        number: 1,
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        translation: "Katakanlah (Muhammad), Dialah Allah, Yang Maha Esa.",
        words: ["قُلْ", "هُوَ", "اللَّهُ", "أَحَدٌ"],
      },
      {
        number: 2,
        arabic: "اللَّهُ الصَّمَدُ",
        translation: "Allah tempat meminta segala sesuatu.",
        words: ["اللَّهُ", "الصَّمَدُ"],
      },
      {
        number: 3,
        arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        translation: "(Allah) tidak beranak dan tidak pula diperanakkan.",
        words: ["لَمْ", "يَلِدْ", "وَلَمْ", "يُولَدْ"],
      },
      {
        number: 4,
        arabic: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        translation: "Dan tidak ada sesuatu yang setara dengan Dia.",
        words: ["وَلَمْ", "يَكُنْ", "لَهُ", "كُفُوًا", "أَحَدٌ"],
      },
    ],
  },
];
