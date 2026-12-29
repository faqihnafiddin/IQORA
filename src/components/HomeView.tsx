"use client";

import React from "react";
import {
  Puzzle,
  Star,
  BookOpen,
  Sparkles,
  GraduationCap,
  HeartHandshake,
  ScrollText,
  MoonStar,
  Compass,
  Clock,
  Plane,
  PersonStanding,
  Flower2,
  BookMarked,
  Users,
  Trophy,
  ArrowRight,
} from "lucide-react";
import { MENU_ITEMS, MenuId } from "@/lib/menus";

const MODULE_ICONS: Partial<Record<MenuId, React.ComponentType<{ className?: string }>>> = {
  "susun-kalam": Puzzle,
  quran: BookOpen,
  iqra: GraduationCap,
  doa: HeartHandshake,
  dzikir: Sparkles,
  hadits: ScrollText,
  ramadhan: MoonStar,
  kiblat: Compass,
  "jadwal-sholat": Clock,
  umroh: Plane,
  sholat: PersonStanding,
  jenazah: Flower2,
  "kisah-nabi": BookMarked,
  "kisah-sahabat": Users,
};

interface HomeViewProps {
  totalStars: number;
  completedSurahs: number;
  onSelectMenu: (id: MenuId) => void;
}

export default function HomeView({
  totalStars,
  completedSurahs,
  onSelectMenu,
}: HomeViewProps) {
  const quickModules = MENU_ITEMS.filter(
    (m) =>
      m.id !== "home" &&
      m.id !== "profil" &&
      m.id !== "pengaturan" &&
      m.id !== "support"
  );

  const level =
    totalStars >= 10 ? "Hafidz Muda" : totalStars >= 4 ? "Penghafal Aktif" : "Pemula";

  return (
    <div className="space-y-6">
      {/* Greeting & Daily Quote */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#a68136]">
            Assalamu&apos;alaikum, Sahabat IQORA
          </p>
          <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
            Siap Melanjutkan Hafalan Hari Ini?
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#fffdf7] border border-[#e5d8bc] text-xs font-bold text-[#33281d] self-start">
          <Trophy className="w-4 h-4 text-[#c8a253]" />
          <span>Level: {level}</span>
        </div>
      </div>

      {/* Hero Banner with Arabic Watermark */}
      <section className="relative overflow-hidden card-parchment rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#fffdf7] via-[#fbf3df] to-[#f4e5c0]">
        <div
          aria-hidden="true"
          className="font-arabic text-[110px] sm:text-[140px] text-[#c8a253]/15 absolute -right-2 -bottom-6 select-none pointer-events-none leading-none"
        >
          اِقْرَأْ
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#e5d8bc] text-xs font-bold text-[#a68136] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Game Edukasi Al-Qur&apos;an
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#33281d] tracking-tight leading-snug">
            Latih Hafalan dengan Memilih Urutan Kata demi Kata!
          </h2>
          <p className="text-sm text-[#6b5947] mt-2">
            Pilih surah Al-Qur&apos;an, rangkai potongan katanya dengan tepat,
            dan kumpulkan bintang di setiap surah.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectMenu("susun-kalam")}
              className="btn-3d-gold px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2"
            >
              <Puzzle className="w-4 h-4" />
              Main Susun Kalam
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectMenu("quran")}
              className="btn-3d-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#a68136]" />
              Baca Al-Qur&apos;an
            </button>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="card-parchment rounded-2xl p-4 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center text-[#c8a253] shrink-0">
            <Star className="w-6 h-6 fill-[#c8a253]" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[#7a6855]">
              Total Bintang
            </div>
            <div className="text-2xl font-black text-[#33281d]">
              {totalStars}
            </div>
          </div>
        </div>

        <div className="card-parchment rounded-2xl p-4 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center text-[#a68136] font-black text-lg shrink-0">
            ✓
          </div>
          <div>
            <div className="text-xs font-semibold text-[#7a6855]">
              Surah Selesai
            </div>
            <div className="text-2xl font-black text-[#33281d]">
              {completedSurahs}
            </div>
          </div>
        </div>

        <div className="card-parchment rounded-2xl p-4 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center text-[#a68136] shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[#6b5947]">
              Modul Tersedia
            </div>
            <div className="text-2xl font-black text-[#33281d]">
              {quickModules.length}
            </div>
          </div>
        </div>
      </section>

      {/* Daily Inspiration Card */}
      <section className="card-parchment rounded-2xl p-4 sm:p-5 bg-[#f9f1dc]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#a68136]">
            Mutiara Hadits Hari Ini
          </div>
          <p className="text-sm font-semibold text-[#33281d]">
            &ldquo;Sebaik-baik kalian adalah yang belajar Al-Qur&apos;an dan
            mengajarkannya.&rdquo;
          </p>
          <p className="text-xs text-[#7a6855]">— HR. Bukhari</p>
        </div>
        <button
          type="button"
          onClick={() => onSelectMenu("hadits")}
          className="btn-3d-white px-4 py-2 rounded-xl text-xs font-bold shrink-0 self-start sm:self-center"
        >
          Lihat Hadits Lainnya
        </button>
      </section>

      {/* All Modules Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#33281d]">
            Jelajahi Semua Fitur
          </h2>
          <span className="text-xs font-semibold text-[#7a6855]">
            {quickModules.length} Modul
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {quickModules.map((item) => {
            const Icon = MODULE_ICONS[item.id] ?? Sparkles;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMenu(item.id)}
                className="card-parchment rounded-2xl p-4 text-left hover:border-[#c8a253] hover:-translate-y-0.5 transition-all flex items-start gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center text-[#a68136] shrink-0 group-hover:bg-[#c8a253] group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-sm text-[#33281d] truncate">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#f3ead3] text-[#a68136] font-bold shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#7a6855] mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
