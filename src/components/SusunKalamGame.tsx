"use client";

import React, { useState, useMemo } from "react";
import { ArrowLeft, RotateCcw, CheckCircle2, Sparkles, Star, Lightbulb } from "lucide-react";
import { SURAHS, SurahData } from "@/data/surahs";

interface SusunKalamGameProps {
  starsBySurah: Record<number, number>;
  onCompleteSurah: (surahId: number, stars: number) => void;
}

function shuffleWithIndex(words: string[]) {
  const indexed = words.map((word, idx) => ({ id: `${idx}-${word}`, word }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  return indexed;
}

export default function SusunKalamGame({
  starsBySurah,
  onCompleteSurah,
}: SusunKalamGameProps) {
  const [selectedSurah, setSelectedSurah] = useState<SurahData | null>(null);
  const [ayahIndex, setAyahIndex] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);

  const currentAyah = selectedSurah?.ayat[ayahIndex] ?? null;

  const shuffledPool = useMemo(() => {
    if (!currentAyah) return [];
    return shuffleWithIndex(currentAyah.words);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSurah?.id, ayahIndex]);

  const startSurah = (surah: SurahData) => {
    setSelectedSurah(surah);
    setAyahIndex(0);
    setSelectedIds([]);
    setStatus("idle");
    setMistakes(0);
    setFinished(false);
    setConfirmExit(false);
  };

  const handlePickWord = (id: string) => {
    if (status === "correct") return;
    setStatus("idle");
    setSelectedIds((prev) => [...prev, id]);
  };

  const handleRemoveWord = (id: string) => {
    if (status === "correct") return;
    setStatus("idle");
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleHint = () => {
    if (!currentAyah || status === "correct") return;
    // Find first index where selected word is missing or wrong
    let prefixLen = 0;
    while (
      prefixLen < selectedIds.length &&
      prefixLen < currentAyah.words.length
    ) {
      const chosenWord = shuffledPool.find((p) => p.id === selectedIds[prefixLen])?.word;
      if (chosenWord === currentAyah.words[prefixLen]) {
        prefixLen++;
      } else {
        break;
      }
    }
    const validPrefix = selectedIds.slice(0, prefixLen);
    if (prefixLen >= currentAyah.words.length) return;
    const targetWord = currentAyah.words[prefixLen];
    const nextPoolItem = shuffledPool.find(
      (p) => p.word === targetWord && !validPrefix.includes(p.id)
    );
    if (nextPoolItem) {
      setSelectedIds([...validPrefix, nextPoolItem.id]);
      setStatus("idle");
    }
  };

  const handleCheck = () => {
    if (!currentAyah) return;
    const chosenWords = selectedIds.map(
      (id) => shuffledPool.find((p) => p.id === id)?.word ?? ""
    );
    const isCorrect =
      chosenWords.length === currentAyah.words.length &&
      chosenWords.every((w, i) => w === currentAyah.words[i]);

    if (isCorrect) {
      setStatus("correct");
    } else {
      setStatus("wrong");
      setMistakes((m) => m + 1);
    }
  };

  const handleNextAyah = () => {
    if (!selectedSurah) return;
    if (ayahIndex + 1 < selectedSurah.ayat.length) {
      setAyahIndex((i) => i + 1);
      setSelectedIds([]);
      setStatus("idle");
      setConfirmExit(false);
    } else {
      const earnedStars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onCompleteSurah(selectedSurah.id, earnedStars);
      setFinished(true);
    }
  };

  if (!selectedSurah) {
    return (
      <div className="space-y-5">
        <div className="card-parchment rounded-3xl p-5 sm:p-6">
          <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
            Susun Kalam
          </h1>
          <p className="text-sm text-[#7a6855] mt-1">
            Pilih surah di bawah ini, lalu rangkai potongan kata ayat secara
            berurutan dari kanan ke kiri.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SURAHS.map((surah) => {
            const stars = starsBySurah[surah.id] ?? 0;
            return (
              <button
                key={surah.id}
                type="button"
                onClick={() => startSurah(surah)}
                className="card-parchment rounded-2xl p-4 text-left hover:border-[#c8a253] transition-colors flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center font-black text-sm text-[#a68136]">
                    {surah.id}
                  </div>
                  <div>
                    <div className="font-extrabold text-[#33281d]">
                      {surah.name}
                    </div>
                    <div className="text-xs text-[#7a6855]">
                      {surah.meaning} • {surah.ayat.length} Ayat
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-arabic text-xl text-[#a68136] leading-none">
                    {surah.arabicName}
                  </div>
                  <div className="flex items-center justify-end gap-0.5 mt-1.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= stars
                            ? "fill-[#c8a253] text-[#c8a253]"
                            : "text-[#dfd0b0]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (finished) {
    const earnedStars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    return (
      <div className="card-parchment rounded-3xl p-6 sm:p-8 text-center max-w-lg mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center mx-auto text-[#c8a253]">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-[#33281d]">
          MasyaAllah, Selesai!
        </h2>
        <p className="text-sm text-[#7a6855]">
          Kamu telah menyelesaikan Surah <strong>{selectedSurah.name}</strong>.
        </p>
        <div className="flex items-center justify-center gap-2 py-2">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`w-8 h-8 ${
                s <= earnedStars
                  ? "fill-[#c8a253] text-[#c8a253]"
                  : "text-[#dfd0b0]"
              }`}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => startSurah(selectedSurah)}
            className="btn-3d-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Ulangi Surah
          </button>
          <button
            type="button"
            onClick={() => setSelectedSurah(null)}
            className="btn-3d-gold px-5 py-2.5 rounded-xl text-sm font-bold"
          >
            Pilih Surah Lain
          </button>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(
    ((ayahIndex + (status === "correct" ? 1 : 0)) / selectedSurah.ayat.length) * 100
  );

  const handleBackClick = () => {
    if (ayahIndex > 0 || selectedIds.length > 0) {
      setConfirmExit(true);
    } else {
      setSelectedSurah(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBackClick}
          className="btn-3d-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          Daftar Surah
        </button>
        <div className="text-sm font-extrabold text-[#33281d]">
          {selectedSurah.name} • Ayat {currentAyah?.number} /{" "}
          {selectedSurah.ayat.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div
        className="w-full h-2.5 rounded-full bg-[#efe4c8] overflow-hidden border border-[#e5d8bc]"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progres ayat"
      >
        <div
          className="h-full bg-[#9c7424] transition-all duration-300 rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Exit Confirmation Banner */}
      {confirmExit && (
        <div className="card-parchment rounded-2xl p-4 bg-amber-50/90 border-amber-300 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-[#33281d]">
            Keluar dari Surah {selectedSurah.name}? Progres ayat saat ini belum tersimpan.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmExit(false)}
              className="btn-3d-white px-3 py-1.5 rounded-xl text-xs font-bold"
            >
              Lanjut Main
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmExit(false);
                setSelectedSurah(null);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700"
            >
              Ya, Keluar
            </button>
          </div>
        </div>
      )}

      {/* Game Card */}
      <div className="card-parchment rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="bg-[#f9f1dc] border border-[#e5d8bc] rounded-2xl p-4 text-center">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#6b5947] mb-1">
            Terjemahan Ayat
          </div>
          <p className="text-sm sm:text-base font-medium text-[#33281d]">
            &ldquo;{currentAyah?.translation}&rdquo;
          </p>
        </div>

        {/* Answer Drop Zone (RTL) */}
        <div>
          <div className="text-xs font-bold text-[#6b5947] mb-2">
            Susunan Jawaban (klik kata untuk menghapus):
          </div>
          <div
            dir="rtl"
            className={`min-h-[76px] rounded-2xl border-2 border-dashed p-3 flex flex-wrap items-center gap-2 transition-colors ${
              status === "correct"
                ? "border-emerald-500 bg-emerald-50/70"
                : status === "wrong"
                ? "border-rose-400 bg-rose-50/70"
                : "border-[#dfd0b0] bg-[#fffdf7]"
            }`}
          >
            {selectedIds.length === 0 ? (
              <span className="text-xs text-[#6b5947] mx-auto" dir="ltr">
                Pilih potongan kata di bawah untuk menyusun ayat...
              </span>
            ) : (
              selectedIds.map((id, idx) => {
                const item = shuffledPool.find((p) => p.id === id);
                if (!item) return null;
                const isWrongSlot =
                  status === "wrong" &&
                  currentAyah &&
                  item.word !== currentAyah.words[idx];
                const isRightSlot =
                  status === "wrong" &&
                  currentAyah &&
                  item.word === currentAyah.words[idx];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleRemoveWord(id)}
                    className={`px-3.5 py-1.5 rounded-xl font-arabic text-xl sm:text-2xl text-[#33281d] transition-colors ${
                      isWrongSlot
                        ? "bg-rose-100 border-2 border-rose-500"
                        : isRightSlot
                        ? "bg-emerald-50 border-2 border-emerald-500"
                        : "btn-3d-white"
                    }`}
                  >
                    {item.word}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Word Pool (RTL) */}
        <div>
          <div className="text-xs font-bold text-[#6b5947] mb-2">
            Potongan Kata:
          </div>
          <div dir="rtl" className="flex flex-wrap items-center gap-2.5">
            {shuffledPool.map((item) => {
              const isUsed = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isUsed || status === "correct"}
                  onClick={() => handlePickWord(item.id)}
                  className={`px-3.5 py-1.5 rounded-xl font-arabic text-xl sm:text-2xl transition-all ${
                    isUsed
                      ? "bg-[#f3ead3]/50 text-[#c5b599] border border-[#e5d8bc] cursor-not-allowed"
                      : "btn-3d-white text-[#33281d]"
                  }`}
                >
                  {item.word}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback & Actions */}
        <div className="pt-2 border-t border-[#e5d8bc] flex flex-wrap items-center justify-between gap-3">
          <div>
            {status === "correct" && (
              <span className="text-sm font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Tepat sekali!
              </span>
            )}
            {status === "wrong" && (
              <span className="text-sm font-bold text-rose-700">
                Urutan belum tepat — kata bertanda merah perlu diperbaiki.
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            {status !== "correct" ? (
              <>
                <button
                  type="button"
                  onClick={handleHint}
                  className="btn-3d-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 text-[#825f1b]"
                  title="Bantu letakkan kata berikutnya yang benar"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  Petunjuk
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIds([]);
                    setStatus("idle");
                  }}
                  className="btn-3d-white px-3.5 py-2 rounded-xl text-xs font-bold"
                >
                  Reset
                </button>
                <button
                  type="button"
                  disabled={selectedIds.length === 0}
                  onClick={handleCheck}
                  className="btn-3d-gold px-5 py-2 rounded-xl text-sm font-bold disabled:opacity-50"
                >
                  Periksa Jawaban
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleNextAyah}
                className="btn-3d-gold px-5 py-2 rounded-xl text-sm font-bold"
              >
                {ayahIndex + 1 < selectedSurah.ayat.length
                  ? "Ayat Berikutnya →"
                  : "Selesaikan Surah ★"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
