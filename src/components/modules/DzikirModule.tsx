"use client";

import React, { useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";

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

  const handleSelectPreset = (id: string) => {
    setActiveId(id);
    setCount(0);
  };

  return (
    <div className="space-y-5">
      <div className="card-parchment rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-[#a68136]" />
          <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
            Dzikir &amp; Tasbih Digital
          </h1>
        </div>
        <p className="text-sm text-[#7a6855] mt-1">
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
          <div className="font-extrabold text-base text-[#a68136]">
            {active.latin}
          </div>
          <div className="text-xs text-[#7a6855] mt-0.5">{active.meaning}</div>
        </div>

        <div className="py-2">
          <div className="text-5xl font-black text-[#33281d]">{count}</div>
          <div className="text-xs font-semibold text-[#9a8670] mt-1">
            Target: {active.target} kali
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setCount(0)}
            className="btn-3d-white px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="btn-3d-gold px-8 py-3 rounded-2xl text-base font-black"
          >
            + Hitung Dzikir
          </button>
        </div>
      </div>
    </div>
  );
}
