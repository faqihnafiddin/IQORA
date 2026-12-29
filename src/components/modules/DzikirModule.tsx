"use client";

import React, { useState } from "react";
import { RotateCcw, Sparkles, CheckCircle2 } from "lucide-react";

const DZIKIR_PRESETS = [
  {
    id: "tasbih",
    label: "Tasbih",
    arabic: "سُبْحَانَ اللَّهِ",
    latin: "Subhanallah",
    meaning: "Maha Suci Allah",
    target: 33,
  },
  {
    id: "tahmid",
    label: "Tahmid",
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillah",
    meaning: "Segala puji bagi Allah",
    target: 33,
  },
  {
    id: "takbir",
    label: "Takbir",
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    meaning: "Allah Maha Besar",
    target: 33,
  },
  {
    id: "istighfar",
    label: "Istighfar",
    arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
    latin: "Astaghfirullahal 'azhim",
    meaning: "Aku memohon ampun kepada Allah Yang Maha Agung",
    target: 99,
  },
];

export default function DzikirModule() {
  const [activeId, setActiveId] = useState(DZIKIR_PRESETS[0].id);
  const [count, setCount] = useState(0);

  const active = DZIKIR_PRESETS.find((d) => d.id === activeId) ?? DZIKIR_PRESETS[0];
  const progress = Math.min(100, Math.round((count / active.target) * 100));
  const isCompleted = count >= active.target;

  const handleSelectPreset = (id: string) => {
    setActiveId(id);
    setCount(0);
  };

  const handleIncrement = () => {
    const next = count + 1;
    setCount(next);
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      if (next === active.target) {
        navigator.vibrate([60, 40, 60]);
      } else {
        navigator.vibrate(20);
      }
    }
  };

  return (
    <div className="space-y-5">
      <div className="card-parchment rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-[#825f1b]" />
          <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
            Dzikir &amp; Tasbih Digital
          </h1>
        </div>
        <p className="text-sm text-[#6b5947] mt-1">
          Pilih bacaan dzikir dan ketuk tombol hitung untuk mencatat jumlah
          dzikir Anda.
        </p>
      </div>

      {/* Preset Tabs */}
      <div className="flex flex-wrap gap-2">
        {DZIKIR_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => handleSelectPreset(preset.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              activeId === preset.id ? "btn-3d-gold" : "btn-3d-white"
            }`}
          >
            {preset.label} ({preset.target}x)
          </button>
        ))}
      </div>

      {/* Counter Card */}
      <div className="card-parchment rounded-3xl p-6 sm:p-8 text-center space-y-5 max-w-lg mx-auto">
        <div className="font-arabic text-4xl text-[#33281d] leading-loose">
          {active.arabic}
        </div>
        <div>
          <div className="font-extrabold text-base text-[#825f1b]">
            {active.latin}
          </div>
          <div className="text-xs text-[#6b5947] mt-0.5">{active.meaning}</div>
        </div>

        <div className="space-y-2 py-1">
          <div className="text-5xl font-black text-[#33281d] tabular-nums">
            {count}
          </div>
          <div className="text-xs font-semibold text-[#6b5947]">
            Target: {active.target} kali ({progress}%)
          </div>
          <div
            className="w-full h-2.5 rounded-full bg-[#efe4c8] overflow-hidden border border-[#e5d8bc]"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres dzikir"
          >
            <div
              className={`h-full transition-all duration-200 rounded-full ${
                isCompleted ? "bg-emerald-600" : "bg-[#9c7424]"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          {isCompleted && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Alhamdulillah, target {active.target}x tercapai!
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setCount(0)}
            className="btn-3d-white w-full sm:w-auto px-5 py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleIncrement}
            className="btn-3d-gold w-full sm:w-auto px-10 py-4 rounded-2xl text-base font-black"
          >
            + Hitung Dzikir
          </button>
        </div>
      </div>
    </div>
  );
}
