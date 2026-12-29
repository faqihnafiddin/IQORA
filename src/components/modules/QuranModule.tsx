"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  ArrowLeft,
  BookOpen,
  Search,
  RefreshCw,
  Volume2,
  Bookmark,
  Minus,
  Plus,
} from "lucide-react";

interface SurahSummary {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  audioFull?: Record<string, string>;
}

interface AyahItem {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
}

interface SurahDetail extends SurahSummary {
  ayat: AyahItem[];
}

interface LastRead {
  nomor: number;
  namaLatin: string;
  jumlahAyat: number;
}

const LAST_READ_KEY = "iqora_quran_last_read_v1";
const ARABIC_SIZES = ["text-xl sm:text-2xl", "text-2xl sm:text-3xl", "text-3xl sm:text-4xl"];

export default function QuranModule() {
  const [surahs, setSurahs] = useState<SurahSummary[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<SurahDetail | null>(null);
  const [query, setQuery] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [error, setError] = useState("");
  const [fontSizeIdx, setFontSizeIdx] = useState(1);
  const [showLatin, setShowLatin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [lastRead, setLastRead] = useState<LastRead | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(LAST_READ_KEY);
        if (saved) setLastRead(JSON.parse(saved));
      } catch {
        // Ignore storage errors
      }
    });
  }, []);

  const loadSurahs = useCallback(async () => {
    setLoadingList(true);
    setError("");
    try {
      const res = await fetch("https://equran.id/api/v2/surat");
      const json = await res.json();
      if (json.code === 200 && Array.isArray(json.data)) {
        setSurahs(json.data);
      } else {
        setError("Gagal memuat daftar 114 surah.");
      }
    } catch {
      setError("Gagal terhubung ke server Al-Qur'an.");
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      void loadSurahs();
    });
  }, [loadSurahs]);

  const handleSelectSurah = async (nomor: number) => {
    setLoadingDetail(true);
    setError("");
    try {
      const res = await fetch(`https://equran.id/api/v2/surat/${nomor}`);
      const json = await res.json();
      if (json.code === 200 && json.data) {
        setSelectedSurah(json.data);
        const nextLastRead: LastRead = {
          nomor: json.data.nomor,
          namaLatin: json.data.namaLatin,
          jumlahAyat: json.data.jumlahAyat,
        };
        setLastRead(nextLastRead);
        try {
          localStorage.setItem(LAST_READ_KEY, JSON.stringify(nextLastRead));
        } catch {
          // Ignore storage errors
        }
      } else {
        setError("Gagal memuat isi surah.");
      }
    } catch {
      setError("Gagal memuat isi surah. Periksa koneksi internet Anda.");
    } finally {
      setLoadingDetail(false);
    }
  };

  const filtered = surahs.filter(
    (s) =>
      s.namaLatin.toLowerCase().includes(query.toLowerCase()) ||
      s.arti.toLowerCase().includes(query.toLowerCase()) ||
      String(s.nomor) === query.trim()
  );

  if (loadingDetail) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => {
            setLoadingDetail(false);
            setSelectedSurah(null);
          }}
          className="btn-3d-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          Daftar 114 Surah
        </button>
        <div className="card-parchment rounded-3xl p-8 text-center text-sm font-semibold text-[#6b5947] flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-[#825f1b]" />
          Memuat ayat surah...
        </div>
      </div>
    );
  }

  if (selectedSurah) {
    const audioUrl = selectedSurah.audioFull?.["05"] || selectedSurah.audioFull?.["01"];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedSurah(null)}
            className="btn-3d-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Daftar 114 Surah
          </button>
          <div className="text-right">
            <span className="font-extrabold text-sm text-[#33281d]">
              {selectedSurah.namaLatin}
            </span>
            <span className="text-xs text-[#6b5947] ml-2">
              ({selectedSurah.tempatTurun} • {selectedSurah.jumlahAyat} Ayat)
            </span>
          </div>
        </div>

        {/* Reading Controls Toolbar */}
        <div className="card-parchment rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-[#6b5947] mr-1">Ukuran Arab:</span>
            <button
              type="button"
              disabled={fontSizeIdx === 0}
              onClick={() => setFontSizeIdx((i) => Math.max(0, i - 1))}
              aria-label="Perkecil huruf Arab"
              className="btn-3d-white w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-40"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={fontSizeIdx === ARABIC_SIZES.length - 1}
              onClick={() =>
                setFontSizeIdx((i) => Math.min(ARABIC_SIZES.length - 1, i + 1))
              }
              aria-label="Perbesar huruf Arab"
              className="btn-3d-white w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-40"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowLatin((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                showLatin ? "btn-3d-gold" : "btn-3d-white"
              }`}
            >
              Latin
            </button>
            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                showTranslation ? "btn-3d-gold" : "btn-3d-white"
              }`}
            >
              Terjemahan
            </button>
          </div>
        </div>

        <div className="card-parchment rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="text-center border-b border-[#e5d8bc] pb-4 space-y-2">
            <div className="font-arabic text-3xl text-[#825f1b]">
              {selectedSurah.nama}
            </div>
            <div className="text-sm font-bold text-[#33281d]">
              {selectedSurah.namaLatin} — {selectedSurah.arti}
            </div>
            {audioUrl && (
              <div className="pt-2 flex items-center justify-center gap-2">
                <Volume2 className="w-4 h-4 text-[#825f1b]" />
                <audio controls src={audioUrl} className="h-8 max-w-xs" />
              </div>
            )}
          </div>

          <div className="divide-y divide-[#e5d8bc]">
            {selectedSurah.ayat.map((ayah) => (
              <div key={ayah.nomorAyat} className="py-4 space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <span className="w-8 h-8 rounded-lg bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center text-xs font-black text-[#825f1b] shrink-0">
                    {ayah.nomorAyat}
                  </span>
                  <p
                    className={`font-arabic ${ARABIC_SIZES[fontSizeIdx]} text-[#33281d] text-right flex-1 leading-loose`}
                  >
                    {ayah.teksArab}
                  </p>
                </div>
                {showLatin && (
                  <p className="text-xs italic text-[#825f1b] pl-12">
                    {ayah.teksLatin}
                  </p>
                )}
                {showTranslation && (
                  <p className="text-sm text-[#33281d] pl-12">
                    {ayah.teksIndonesia}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="card-parchment rounded-3xl p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-[#825f1b]" />
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
                Al-Qur&apos;an Lengkap (30 Juz)
              </h1>
              <p className="text-xs text-[#6b5947]">
                114 Surah lengkap dengan teks Arab, Latin, Terjemahan &amp; Audio
              </p>
            </div>
          </div>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-[#6b5947] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama surah, arti, atau nomor (1-114)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#fffdf7] border border-[#e5d8bc] text-sm focus:outline-none focus:border-[#9c7424]"
          />
        </div>
      </div>

      {/* Last Read Banner */}
      {lastRead && (
        <div className="card-parchment rounded-2xl p-4 bg-[#f9f1dc]/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#9c7424] text-white flex items-center justify-center shrink-0">
              <Bookmark className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6b5947]">
                Terakhir Dibaca
              </div>
              <div className="font-extrabold text-sm text-[#33281d] truncate">
                Surah {lastRead.namaLatin} ({lastRead.jumlahAyat} Ayat)
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleSelectSurah(lastRead.nomor)}
            className="btn-3d-gold px-4 py-2 rounded-xl text-xs font-bold shrink-0"
          >
            Lanjutkan
          </button>
        </div>
      )}

      {loadingList ? (
        <div className="card-parchment rounded-3xl p-8 text-center text-sm font-semibold text-[#6b5947] flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-[#825f1b]" />
          Memuat 114 Surah Al-Qur&apos;an...
        </div>
      ) : error ? (
        <div className="card-parchment rounded-3xl p-6 text-center space-y-3">
          <div className="text-sm font-semibold text-rose-700">{error}</div>
          <button
            type="button"
            onClick={loadSurahs}
            className="btn-3d-gold px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Coba Lagi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((surah) => (
            <button
              key={surah.nomor}
              type="button"
              onClick={() => handleSelectSurah(surah.nomor)}
              className="card-parchment rounded-2xl p-4 text-left hover:border-[#9c7424] transition-colors flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center font-black text-sm text-[#825f1b] shrink-0">
                  {surah.nomor}
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-[#33281d] truncate">
                    {surah.namaLatin}
                  </div>
                  <div className="text-xs text-[#6b5947] truncate">
                    {surah.arti} • {surah.jumlahAyat} Ayat
                  </div>
                </div>
              </div>
              <div className="font-arabic text-2xl text-[#825f1b] shrink-0">
                {surah.nama}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
