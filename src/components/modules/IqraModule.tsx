"use client";

import React, { useState } from "react";
import { GraduationCap } from "lucide-react";
import { HIJAIYAH_LETTERS, HijaiyahLetter } from "@/data/islamicContent";

export default function IqraModule() {
  const [selected, setSelected] = useState<HijaiyahLetter>(HIJAIYAH_LETTERS[0]);

  return (
    <div className="space-y-5">
      <div className="card-parchment rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-6 h-6 text-[#a68136]" />
          <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
            Belajar Iqra &amp; Huruf Hijaiyah
          </h1>
        </div>
        <p className="text-sm text-[#7a6855] mt-1">
          Klik salah satu huruf hijaiyah di bawah untuk melihat nama dan
          perubahan harakatnya (Fathah, Kasrah, Dhammah).
        </p>
      </div>

      {/* Selected Letter Detail */}
      <div className="card-parchment rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <div className="text-xs font-bold uppercase tracking-wider text-[#9a8670]">
            Huruf Terpilih
          </div>
          <div className="text-2xl font-black text-[#33281d] mt-0.5">
            {selected.name}{" "}
            <span className="text-[#a68136]">({selected.latin})</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {[
            { label: "Fathah", char: selected.fathah },
            { label: "Kasrah", char: selected.kasrah },
            { label: "Dhammah", char: selected.dhammah },
          ].map((h) => (
            <div
              key={h.label}
              className="px-4 py-2.5 rounded-2xl bg-[#f9f1dc] border border-[#e5d8bc] text-center min-w-[76px]"
            >
              <div className="font-arabic text-3xl text-[#33281d] leading-normal">
                {h.char}
              </div>
              <div className="text-[11px] font-bold text-[#7a6855]">
                {h.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hijaiyah Grid */}
      <div
        dir="rtl"
        className="grid grid-cols-4 sm:grid-cols-7 gap-2.5"
      >
        {HIJAIYAH_LETTERS.map((item) => {
          const isActive = selected.name === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelected(item)}
              className={`rounded-2xl p-3 text-center transition-all ${
                isActive
                  ? "btn-3d-gold text-white"
                  : "btn-3d-white text-[#33281d]"
              }`}
            >
              <div className="font-arabic text-3xl leading-normal">
                {item.letter}
              </div>
              <div
                dir="ltr"
                className={`text-[11px] font-bold mt-1 ${
                  isActive ? "text-white/90" : "text-[#7a6855]"
                }`}
              >
                {item.name}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
