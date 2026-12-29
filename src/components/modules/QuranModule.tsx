"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, BookOpen, Search, RefreshCw, Volume2 } from "lucide-react";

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

export default function QuranModule() {
  const [surahs, setSurahs] = useState<SurahSummary[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<SurahDetail | null>(null);
  const [query, setQuery] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadSurahs() {
      setLoadingList(true);
      setError("");
      try {
        const res = await fetch("https://equran.id/api/v2/surat");
        const json = await res.json();
        if (active && json.code === 200 && Array.isArray(json.data)) {
          setSurahs(json.data);
        } else if (active) {
          setError("Gagal memuat daftar 114 surah.");
        }
      } catch {
        if (active) setError("Gagal terhubung ke server Al-Qur'an.");
      } finally {
        if (active) setLoadingList(false);
      }
    }
    loadSurahs();
    return () => {
      active = false;
    };
  }, []);

  const handleSelectSurah = async (nomor: number) => {
    setLoadingDetail(true);
    setError("");
    try {
      const res = await fetch(`https://equran.id/api/v2/surat/${nomor}`);
      const json = await res.json();
      if (json.code === 200 && json.data) {
        setSelectedSurah(json.data);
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
      <div className="card-parchment rounded-3xl p-8 text-center text-sm font-semibold text-[#7a6855] flex items-center justify-center gap-2">
        <RefreshCw className="w-4 h-4 animate-spin text-[#a68136]" />
        Memuat ayat surah...
      </div>
    );
  }

  if (selectedSurah) {
    const audioUrl = selectedSurah.audioFull?.["05"] || selectedSurah.audioFull?.["01"];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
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
            <span className="text-xs text-[#7a6855] ml-2">
              ({selectedSurah.tempatTurun} • {selectedSurah.jumlahAyat} Ayat)
            </span>
          </div>
        </div>

        <div className="card-parchment rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="text-center border-b border-[#e5d8bc] pb-4 space-y-2">
            <div className="font-arabic text-3xl text-[#a68136]">
              {selectedSurah.nama}
            </div>
            <div className="text-sm font-bold text-[#33281d]">
              {selectedSurah.namaLatin} — {selectedSurah.arti}
            </div>
            {audioUrl && (
              <div className="pt-2 flex items-center justify-center gap-2">
                <Volume2 className="w-4 h-4 text-[#a68136]" />
                <audio controls src={audioUrl} className="h-8 max-w-xs" />
              </div>
            )}
          </div>

          <div className="divide-y divide-[#e5d8bc]">
            {selectedSurah.ayat.map((ayah) => (
              <div key={ayah.nomorAyat} className="py-4 space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <span className="w-8 h-8 rounded-lg bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center text-xs font-black text-[#a68136] shrink-0">
                    {ayah.nomorAyat}
                  </span>
                  <p className="font-arabic text-2xl sm:text-3xl text-[#33281d] text-right flex-1 leading-loose">
                    {ayah.teksArab}
                  </p>
                </div>
                <p className="text-xs italic text-[#a68136] pl-12">
                  {ayah.teksLatin}
                </p>
                <p className="text-sm text-[#4a3b2c] pl-12">
                  {ayah.teksIndonesia}
                </p>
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
            <BookOpen className="w-6 h-6 text-[#a68136]" />
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
                Al-Qur&apos;an Lengkap (30 Juz)
              </h1>
              <p className="text-xs text-[#7a6855]">
                114 Surah lengkap dengan teks Arab, Latin, Terjemahan &amp; Audio
              </p>
            </div>
          </div>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-[#9a8670] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama surah, arti, atau nomor (1-114)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#fffdf7] border border-[#e5d8bc] text-sm focus:outline-none focus:border-[#c8a253]"
          />
        </div>
      </div>

      {loadingList ? (
        <div className="card-parchment rounded-3xl p-8 text-center text-sm font-semibold text-[#7a6855] flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-[#a68136]" />
          Memuat 114 Surah Al-Qur&apos;an...
        </div>
      ) : error ? (
        <div className="card-parchment rounded-3xl p-6 text-center text-sm font-semibold text-rose-600">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((surah) => (
            <button
              key={surah.nomor}
              type="button"
              onClick={() => handleSelectSurah(surah.nomor)}
              className="card-parchment rounded-2xl p-4 text-left hover:border-[#c8a253] transition-colors flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center font-black text-sm text-[#a68136] shrink-0">
                  {surah.nomor}
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-[#33281d] truncate">
                    {surah.namaLatin}
                  </div>
                  <div className="text-xs text-[#7a6855] truncate">
                    {surah.arti} • {surah.jumlahAyat} Ayat
                  </div>
                </div>
              </div>
              <div className="font-arabic text-2xl text-[#a68136] shrink-0">
                {surah.nama}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
