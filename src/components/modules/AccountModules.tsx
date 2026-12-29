"use client";

import React, { useState } from "react";
import { User, Settings, Heart, Star, Trash2, CheckCircle2 } from "lucide-react";

interface ProfilModuleProps {
  totalStars: number;
  completedSurahs: number;
}

export function ProfilModule({
  totalStars,
  completedSurahs,
}: ProfilModuleProps) {
  return (
    <div className="space-y-5">
      <div className="card-parchment rounded-3xl p-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-[#c8a253] text-white flex items-center justify-center shadow-[0_3px_0_#94712a]">
          <User className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-xl font-black text-[#33281d]">Sahabat IQORA</h1>
          <p className="text-xs text-[#7a6855] mt-0.5">
            Progres belajar tersimpan otomatis di perangkat ini.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="card-parchment rounded-2xl p-5 text-center">
          <Star className="w-7 h-7 fill-[#c8a253] text-[#c8a253] mx-auto mb-1" />
          <div className="text-2xl font-black text-[#33281d]">{totalStars}</div>
          <div className="text-xs text-[#7a6855]">Total Bintang</div>
        </div>
        <div className="card-parchment rounded-2xl p-5 text-center">
          <div className="text-2xl font-black text-[#a68136] mb-1">✓</div>
          <div className="text-2xl font-black text-[#33281d]">
            {completedSurahs}
          </div>
          <div className="text-xs text-[#7a6855]">Surah Selesai</div>
        </div>
      </div>
    </div>
  );
}

interface PengaturanModuleProps {
  onResetProgress: () => void;
}

export function PengaturanModule({ onResetProgress }: PengaturanModuleProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmReset(false);
    setResetDone(true);
    setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="card-parchment rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-[#825f1b]" />
          <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
            Pengaturan
          </h1>
        </div>
        <p className="text-sm text-[#6b5947] mt-1">
          Kelola preferensi dan data progres aplikasi IQORA.
        </p>
      </div>

      <div className="card-parchment rounded-2xl p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-extrabold text-sm text-[#33281d]">
              Reset Progres Bintang
            </div>
            <div className="text-xs text-[#6b5947]">
              Hapus semua bintang dan riwayat surah yang sudah diselesaikan.
            </div>
          </div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="btn-3d-white px-4 py-2 rounded-xl text-xs font-bold text-rose-700 flex items-center gap-1.5 shrink-0 self-start sm:self-center"
            >
              <Trash2 className="w-4 h-4" />
              Reset
            </button>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn-3d-white px-3.5 py-2 rounded-xl text-xs font-bold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white border border-rose-700 shadow-[0_3px_0_#9f1239] hover:bg-rose-700 active:translate-y-0.5 transition-all"
              >
                Ya, Hapus Semua
              </button>
            </div>
          )}
        </div>

        {confirmReset && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
            Tindakan ini akan menghapus seluruh bintang yang sudah terkumpul dan tidak dapat dibatalkan.
          </div>
        )}

        {resetDone && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Progres bintang berhasil direset.
          </div>
        )}
      </div>
    </div>
  );
}

export function SupportModule() {
  return (
    <div className="card-parchment rounded-3xl p-6 sm:p-8 text-center max-w-lg mx-auto space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center mx-auto text-[#c8a253]">
        <Heart className="w-7 h-7 fill-[#c8a253]" />
      </div>
      <h1 className="text-2xl font-black text-[#33281d]">Dukung IQORA</h1>
      <p className="text-sm text-[#7a6855] leading-relaxed">
        Dukungan Anda membantu pengembangan fitur belajar Al-Qur&apos;an,
        Hadits, dan panduan ibadah agar tetap gratis dan bermanfaat untuk semua
        umat.
      </p>
      <div className="p-4 rounded-2xl bg-[#f9f1dc] border border-[#e5d8bc] text-xs font-semibold text-[#a68136]">
        Jazakumullahu Khairan Katsiran atas doa dan dukungannya.
      </div>
    </div>
  );
}
