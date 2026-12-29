"use client";

import React from "react";
import { Compass } from "lucide-react";

export default function KiblatModule() {
  return (
    <div className="space-y-5">
      <div className="card-parchment rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-[#a68136]" />
          <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
            Arah Kiblat
          </h1>
        </div>
        <p className="text-sm text-[#7a6855] mt-1">
          Panduan arah kiblat menuju Ka&apos;bah di Masjidil Haram, Makkah.
        </p>
      </div>

      <div className="card-parchment rounded-3xl p-6 sm:p-8 text-center max-w-lg mx-auto space-y-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f3ead3] border border-[#e5d8bc] text-[11px] font-bold text-[#825f1b]">
          Ilustrasi Statis • Estimasi Wilayah Indonesia
        </div>

        <div className="w-48 h-48 rounded-full border-4 border-[#e5d8bc] bg-[#fffdf7] mx-auto relative flex items-center justify-center shadow-inner">
          <span className="absolute top-2 text-xs font-black text-[#6b5947]">
            U
          </span>
          <span className="absolute bottom-2 text-xs font-black text-[#6b5947]">
            S
          </span>
          <span className="absolute right-3 text-xs font-black text-[#6b5947]">
            T
          </span>
          <span className="absolute left-3 text-xs font-black text-[#6b5947]">
            B
          </span>
          {/* Needle pointing ~295 deg (West-Northwest) */}
          <div
            className="w-1.5 h-28 bg-gradient-to-t from-[#dfd0b0] via-[#c8a253] to-[#825f1b] rounded-full"
            style={{ transform: "rotate(-65deg)" }}
          />
          <div className="w-4 h-4 rounded-full bg-[#33281d] absolute" />
        </div>

        <div>
          <div className="text-2xl font-black text-[#33281d]">
            295° Barat Laut
          </div>
          <p className="text-xs text-[#6b5947] mt-1 leading-relaxed">
            Panduan statis estimasi arah kiblat untuk wilayah Indonesia (sekitar
            295° dari Utara searah jarum jam / menyerong ke Barat Laut). Gunakan
            kompas fisik atau sensor perangkat untuk kalibrasi presisi.
          </p>
        </div>
      </div>
    </div>
  );
}
