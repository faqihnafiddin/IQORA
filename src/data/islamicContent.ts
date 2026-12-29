export interface TextEntry {
  id: string;
  title: string;
  subtitle?: string;
  arabic?: string;
  latin?: string;
  translation: string;
  source?: string;
}

export interface HijaiyahLetter {
  letter: string;
  name: string;
  latin: string;
  fathah: string;
  kasrah: string;
  dhammah: string;
}

export const HIJAIYAH_LETTERS: HijaiyahLetter[] = [
  { letter: "ا", name: "Alif", latin: "a", fathah: "أَ", kasrah: "إِ", dhammah: "أُ" },
  { letter: "ب", name: "Ba", latin: "ba", fathah: "بَ", kasrah: "بِ", dhammah: "بُ" },
  { letter: "ت", name: "Ta", latin: "ta", fathah: "تَ", kasrah: "تِ", dhammah: "تُ" },
  { letter: "ث", name: "Tsa", latin: "tsa", fathah: "ثَ", kasrah: "ثِ", dhammah: "ثُ" },
  { letter: "ج", name: "Jim", latin: "ja", fathah: "جَ", kasrah: "جِ", dhammah: "جُ" },
  { letter: "ح", name: "Ha", latin: "ha", fathah: "حَ", kasrah: "حِ", dhammah: "حُ" },
  { letter: "خ", name: "Kha", latin: "kha", fathah: "خَ", kasrah: "خِ", dhammah: "خُ" },
  { letter: "د", name: "Dal", latin: "da", fathah: "دَ", kasrah: "دِ", dhammah: "دُ" },
  { letter: "ذ", name: "Dzal", latin: "dza", fathah: "ذَ", kasrah: "ذِ", dhammah: "ذُ" },
  { letter: "ر", name: "Ra", latin: "ra", fathah: "رَ", kasrah: "رِ", dhammah: "رُ" },
  { letter: "ز", name: "Zai", latin: "za", fathah: "زَ", kasrah: "زِ", dhammah: "زُ" },
  { letter: "س", name: "Sin", latin: "sa", fathah: "سَ", kasrah: "سِ", dhammah: "سُ" },
  { letter: "ش", name: "Syin", latin: "sya", fathah: "شَ", kasrah: "شِ", dhammah: "شُ" },
  { letter: "ص", name: "Shad", latin: "sha", fathah: "صَ", kasrah: "صِ", dhammah: "صُ" },
  { letter: "ض", name: "Dhad", latin: "dha", fathah: "ضَ", kasrah: "ضِ", dhammah: "ضُ" },
  { letter: "ط", name: "Tha", latin: "tha", fathah: "طَ", kasrah: "طِ", dhammah: "طُ" },
  { letter: "ظ", name: "Zha", latin: "zha", fathah: "ظَ", kasrah: "ظِ", dhammah: "ظُ" },
  { letter: "ع", name: "Ain", latin: "'a", fathah: "عَ", kasrah: "عِ", dhammah: "عُ" },
  { letter: "غ", name: "Ghain", latin: "gha", fathah: "غَ", kasrah: "غِ", dhammah: "غُ" },
  { letter: "ف", name: "Fa", latin: "fa", fathah: "فَ", kasrah: "فِ", dhammah: "فُ" },
  { letter: "ق", name: "Qaf", latin: "qa", fathah: "قَ", kasrah: "قِ", dhammah: "قُ" },
  { letter: "ك", name: "Kaf", latin: "ka", fathah: "كَ", kasrah: "كِ", dhammah: "كُ" },
  { letter: "ل", name: "Lam", latin: "la", fathah: "لَ", kasrah: "لِ", dhammah: "لُ" },
  { letter: "م", name: "Mim", latin: "ma", fathah: "مَ", kasrah: "مِ", dhammah: "مُ" },
  { letter: "ن", name: "Nun", latin: "na", fathah: "نَ", kasrah: "نِ", dhammah: "نُ" },
  { letter: "و", name: "Wau", latin: "wa", fathah: "وَ", kasrah: "وِ", dhammah: "وُ" },
  { letter: "ه", name: "Ha", latin: "ha", fathah: "هَ", kasrah: "هِ", dhammah: "هُ" },
  { letter: "ي", name: "Ya", latin: "ya", fathah: "يَ", kasrah: "يِ", dhammah: "يُ" },
];

export const DOA_LIST: TextEntry[] = [
  {
    id: "doa-1",
    title: "Doa Sebelum Makan",
    arabic: "بِسْمِ اللَّهِ",
    latin: "Bismillah",
    translation: "Dengan menyebut nama Allah.",
    source: "HR. Abu Dawud & Tirmidzi",
  },
  {
    id: "doa-2",
    title: "Doa Sesudah Makan",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    latin: "Alhamdulillahilladzi ath'amani hadza wa razaqanihi min ghairi haulin minni wa la quwwah",
    translation: "Segala puji bagi Allah yang telah memberiku makanan ini dan merezekikannya kepadaku tanpa daya dan kekuatan dariku.",
    source: "HR. Abu Dawud & Tirmidzi",
  },
  {
    id: "doa-3",
    title: "Doa Sebelum Tidur",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    latin: "Bismika Allahumma amutu wa ahya",
    translation: "Dengan nama-Mu ya Allah, aku mati dan aku hidup.",
    source: "HR. Bukhari",
  },
  {
    id: "doa-4",
    title: "Doa Bangun Tidur",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    latin: "Alhamdulillahilladzi ahyana ba'da ma amatana wa ilaihin nusyur",
    translation: "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami, dan kepada-Nya kami kembali.",
    source: "HR. Bukhari",
  },
  {
    id: "doa-5",
    title: "Doa Keluar Rumah",
    arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    latin: "Bismillahi tawakkaltu 'alallah, wa la haula wa la quwwata illa billah",
    translation: "Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah.",
    source: "HR. Abu Dawud & Tirmidzi",
  },
];

export const HADITS_LIST: TextEntry[] = [
  {
    id: "hadits-1",
    title: "Keutamaan Niat",
    subtitle: "Umar bin Khattab RA",
    arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
    translation: "Sesungguhnya setiap amal perbuatan tergantung pada niatnya, dan setiap orang akan mendapatkan sesuai dengan apa yang ia niatkan.",
    source: "HR. Bukhari & Muslim",
  },
  {
    id: "hadits-2",
    title: "Allah Maha Indah",
    subtitle: "Abdullah bin Mas'ud RA",
    arabic: "إِنَّ اللهَ جَمِيلٌ يُحِبُّ الْجَمَالَ",
    translation: "Sesungguhnya Allah Maha Indah dan mencintai keindahan.",
    source: "HR. Muslim",
  },
  {
    id: "hadits-3",
    title: "Tangan di Atas Lebih Baik",
    subtitle: "Ibnu Umar RA",
    arabic: "الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى",
    translation: "Tangan yang di atas (memberi) lebih baik daripada tangan yang di bawah (meminta).",
    source: "HR. Bukhari & Muslim",
  },
  {
    id: "hadits-4",
    title: "Keutamaan Sikap Lemah Lembut",
    subtitle: "Aisyah RA",
    arabic: "إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ",
    translation: "Sesungguhnya kelemahlembutan tidaklah ada pada sesuatu melainkan ia akan menghiasinya, dan tidaklah dicabut dari sesuatu melainkan ia akan memperburuknya.",
    source: "HR. Muslim",
  },
];

export const RAMADHAN_LIST: TextEntry[] = [
  {
    id: "ramadhan-1",
    title: "Niat Puasa Ramadhan",
    arabic: "نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هَذِهِ السَّنَةِ لِلَّهِ تَعَالَى",
    latin: "Nawaitu shauma ghadin 'an ada'i fardhi syahri ramadhana hadzihis sanati lillahi ta'ala",
    translation: "Aku niat berpuasa esok hari untuk menunaikan kewajiban bulan Ramadhan tahun ini karena Allah Ta'ala.",
  },
  {
    id: "ramadhan-2",
    title: "Doa Berbuka Puasa",
    arabic: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ",
    latin: "Dzahabazh zhama'u wabtallatil 'uruqu wa tsabatal ajru insya Allah",
    translation: "Telah hilang rasa haus, telah basah urat-urat, dan telah tetap pahala, insya Allah.",
    source: "HR. Abu Dawud",
  },
  {
    id: "ramadhan-3",
    title: "Amalan Utama di Bulan Ramadhan",
    translation: "Memperbanyak tilawah Al-Qur'an, sholat tarawih & qiyamul lail, bersedekah, memberi makan orang berbuka, serta i'tikaf di sepuluh malam terakhir untuk meraih Lailatul Qadar.",
  },
];

export const UMROH_LIST: TextEntry[] = [
  {
    id: "umroh-1",
    title: "1. Ihram & Niat Umroh dari Miqat",
    arabic: "لَبَّيْكَ اللَّهُمَّ عُمْرَةً",
    latin: "Labbaikallahumma 'umratan",
    translation: "Aku penuhi panggilan-Mu ya Allah untuk menunaikan umroh.",
  },
  {
    id: "umroh-2",
    title: "2. Bacaan Talbiyah",
    arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ",
    latin: "Labbaikallahumma labbaik, labbaika la syarika laka labbaik",
    translation: "Aku penuhi panggilan-Mu ya Allah, aku penuhi panggilan-Mu. Tiada sekutu bagi-Mu.",
  },
  {
    id: "umroh-3",
    title: "3. Thawaf Mengelilingi Ka'bah (7 Putaran)",
    translation: "Dimulai dari Hajar Aswad dengan posisi Ka'bah di sebelah kiri, mengelilingi Ka'bah sebanyak 7 kali putaran sambil berdzikir dan berdoa.",
  },
  {
    id: "umroh-4",
    title: "4. Sa'i Antara Shafa dan Marwah (7 Kali)",
    translation: "Berjalan dari bukit Shafa ke bukit Marwah (dihitung 1 kali) dan kembali lagi hingga genap 7 kali, diakhiri dengan tahallul (mencukur/memotong rambut).",
  },
];

export const SHOLAT_LIST: TextEntry[] = [
  {
    id: "sholat-1",
    title: "1. Berdiri Tegak & Takbiratul Ihram",
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    translation: "Menghadap kiblat, berniat dalam hati, lalu mengangkat kedua tangan sejajar bahu/telinga sambil mengucapkan Allahu Akbar.",
  },
  {
    id: "sholat-2",
    title: "2. Membaca Al-Fatihah & Surat Pendek",
    translation: "Membaca doa iftitah, dilanjutkan Surat Al-Fatihah (rukun sholat) dan membaca surat/ayat Al-Qur'an.",
  },
  {
    id: "sholat-3",
    title: "3. Ruku' dengan Thuma'ninah",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ",
    latin: "Subhana rabbiyal 'azhimi wa bihamdih (3x)",
    translation: "Membungkukkan badan hingga punggung rata, kedua tangan memegang lutut, dan membaca tasbih ruku' dengan tenang.",
  },
  {
    id: "sholat-4",
    title: "4. Sujud dengan Thuma'ninah",
    arabic: "سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ",
    latin: "Subhana rabbiyal a'la wa bihamdih (3x)",
    translation: "Meletakkan dahi, hidung, kedua telapak tangan, kedua lutut, dan ujung jari kaki ke lantai sambil membaca tasbih sujud.",
  },
  {
    id: "sholat-5",
    title: "5. Tasyahud Akhir & Salam",
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    latin: "Assalamu'alaikum wa rahmatullah",
    translation: "Membaca bacaan tasyahud akhir dan shalawat Nabi, lalu menoleh ke kanan dan ke kiri sambil mengucap salam.",
  },
];

export const JENAZAH_LIST: TextEntry[] = [
  {
    id: "jenazah-1",
    title: "1. Memandikan Jenazah",
    translation: "Dilakukan oleh orang yang sejenis (atau mahram/pasangan), menutup aurat jenazah, membersihkan najis, lalu memandikan dengan air bersih dan sabun/daun bidara secara ganjil (3 atau 5 kali).",
  },
  {
    id: "jenazah-2",
    title: "2. Mengkafani Jenazah",
    translation: "Menggunakan kain putih yang bersih. Untuk laki-laki disunnahkan 3 lapis kain, sedangkan untuk perempuan 5 lapis (kain basahan, baju kurung, kerudung, dan 2 lapis pembungkus).",
  },
  {
    id: "jenazah-3",
    title: "3. Menyolatkan Jenazah (4 Takbir)",
    translation: "Takbir 1: membaca Al-Fatihah. Takbir 2: membaca shalawat Nabi. Takbir 3: mendoakan jenazah (Allahummaghfir lahu...). Takbir 4: doa penutup lalu salam.",
  },
  {
    id: "jenazah-4",
    title: "4. Menguburkan Jenazah",
    translation: "Memasukkan jenazah ke liang lahat dengan posisi miring ke kanan menghadap kiblat, membuka tali ikatan kafan, lalu menimbun dengan tanah dan mendoakannya.",
  },
];

export const KISAH_NABI_LIST: TextEntry[] = [
  {
    id: "nabi-1",
    title: "Nabi Adam AS",
    subtitle: "Manusia & Nabi Pertama",
    translation: "Allah menciptakan Nabi Adam AS dari tanah dan menjadikannya khalifah di bumi. Kisahnya mengajarkan tentang taubat yang tulus dan keutamaan ilmu.",
  },
  {
    id: "nabi-2",
    title: "Nabi Nuh AS",
    subtitle: "Kesabaran dalam Dakwah",
    translation: "Berdakwah selama ratusan tahun dengan penuh kesabaran. Atas perintah Allah, beliau membuat bahtera besar yang menyelamatkan orang-orang beriman dari banjir bandang.",
  },
  {
    id: "nabi-3",
    title: "Nabi Ibrahim AS",
    subtitle: "Khalilullah (Kekasih Allah)",
    translation: "Dikenal karena keteguhan tauhidnya, keberaniannya menghancurkan berhala, serta ketaatannya bersama Nabi Ismail AS dalam membangun Ka'bah.",
  },
  {
    id: "nabi-4",
    title: "Nabi Muhammad SAW",
    subtitle: "Penutup Para Nabi (Khatamul Anbiya)",
    translation: "Membawa risalah Islam sebagai rahmat bagi seluruh alam (rahmatan lil 'alamin), dengan akhlak mulia yang menjadi teladan utama umat manusia.",
  },
];

export const KISAH_SAHABAT_LIST: TextEntry[] = [
  {
    id: "sahabat-1",
    title: "Abu Bakar Ash-Shiddiq RA",
    subtitle: "Khalifah Pertama",
    translation: "Sahabat terdekat Rasulullah SAW yang langsung membenarkan peristiwa Isra' Mi'raj. Beliau terkenal sangat dermawan dan lembut hatinya.",
  },
  {
    id: "sahabat-2",
    title: "Umar bin Khattab RA",
    subtitle: "Al-Faruq (Pembeda Kebenaran)",
    translation: "Pemimpin yang tegas, adil, dan sederhana. Pada masa kekhalifahannya, Islam berkembang pesat dengan sistem pemerintahan yang tertata rapi.",
  },
  {
    id: "sahabat-3",
    title: "Utsman bin Affan RA",
    subtitle: "Dzun Nurain",
    translation: "Dikenal karena sifat pemalu dan kedermawanannya yang luar biasa, serta jasanya dalam membukukan mushaf Al-Qur'an standar (Mushaf Utsmani).",
  },
  {
    id: "sahabat-4",
    title: "Ali bin Abi Thalib RA",
    subtitle: "Babul Ilmi (Pintu Ilmu)",
    translation: "Sepupu sekaligus menantu Rasulullah SAW yang masuk Islam sejak usia muda, terkenal dengan kecerdasan, keberanian, dan kefasihannya.",
  },
];
