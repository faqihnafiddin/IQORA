"use client";

import React, { useState, useEffect } from "react";
import AppShell from "@/components/AppShell";
import HomeView from "@/components/HomeView";
import SusunKalamGame from "@/components/SusunKalamGame";
import QuranModule from "@/components/modules/QuranModule";
import IqraModule from "@/components/modules/IqraModule";
import DzikirModule from "@/components/modules/DzikirModule";
import KiblatModule from "@/components/modules/KiblatModule";
import JadwalSholatModule from "@/components/modules/JadwalSholatModule";
import ListContentModule from "@/components/modules/ListContentModule";
import {
  ProfilModule,
  PengaturanModule,
  SupportModule,
} from "@/components/modules/AccountModules";
import {
  DOA_LIST,
  HADITS_LIST,
  RAMADHAN_LIST,
  UMROH_LIST,
  SHOLAT_LIST,
  JENAZAH_LIST,
  KISAH_NABI_LIST,
  KISAH_SAHABAT_LIST,
} from "@/data/islamicContent";
import { MenuId } from "@/lib/menus";

const STORAGE_KEY = "iqora_stars_v1";

export default function Page() {
  const [activeMenu, setActiveMenu] = useState<MenuId>("home");
  const [starsBySurah, setStarsBySurah] = useState<Record<number, number>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setStarsBySurah(JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleCompleteSurah = (surahId: number, stars: number) => {
    setStarsBySurah((prev) => {
      const next = {
        ...prev,
        [surahId]: Math.max(prev[surahId] ?? 0, stars),
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleResetProgress = () => {
    setStarsBySurah({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const totalStars = Object.values(starsBySurah).reduce((a, b) => a + b, 0);
  const completedSurahs = Object.keys(starsBySurah).length;

  const renderContent = () => {
    switch (activeMenu) {
      case "home":
        return (
          <HomeView
            totalStars={totalStars}
            completedSurahs={completedSurahs}
            onSelectMenu={setActiveMenu}
          />
        );
      case "susun-kalam":
        return (
          <SusunKalamGame
            starsBySurah={starsBySurah}
            onCompleteSurah={handleCompleteSurah}
          />
        );
      case "quran":
        return <QuranModule />;
      case "iqra":
        return <IqraModule />;
      case "dzikir":
        return <DzikirModule />;
      case "kiblat":
        return <KiblatModule />;
      case "jadwal-sholat":
        return <JadwalSholatModule />;
      case "doa":
        return (
          <ListContentModule
            title="Doa Harian"
            description="Kumpulan doa sehari-hari beserta bacaan latin, arti, dan sumbernya."
            entries={DOA_LIST}
          />
        );
      case "hadits":
        return (
          <ListContentModule
            title="Hadits Pilihan"
            description="Koleksi hadits shahih lengkap dengan perawi dan terjemahan."
            entries={HADITS_LIST}
          />
        );
      case "ramadhan":
        return (
          <ListContentModule
            title="Panduan Ramadhan"
            description="Niat puasa, doa berbuka, dan amalan utama di bulan Ramadhan."
            entries={RAMADHAN_LIST}
          />
        );
      case "umroh":
        return (
          <ListContentModule
            title="Panduan Umroh"
            description="Tata cara, niat ihram, talbiyah, thawaf, dan sa'i."
            entries={UMROH_LIST}
          />
        );
      case "sholat":
        return (
          <ListContentModule
            title="Tata Cara Sholat"
            description="Panduan gerakan dan bacaan sholat dari takbir hingga salam."
            entries={SHOLAT_LIST}
          />
        );
      case "jenazah":
        return (
          <ListContentModule
            title="Pengurusan Jenazah"
            description="Panduan memandikan, mengkafani, menyolatkan, dan menguburkan jenazah."
            entries={JENAZAH_LIST}
          />
        );
      case "kisah-nabi":
        return (
          <ListContentModule
            title="Kisah Nabi & Rasul"
            description="Sirah dan keteladanan para Nabi dan Rasul Allah."
            entries={KISAH_NABI_LIST}
          />
        );
      case "kisah-sahabat":
        return (
          <ListContentModule
            title="Kisah Sahabat Nabi"
            description="Kisah inspiratif para sahabat utama Rasulullah SAW."
            entries={KISAH_SAHABAT_LIST}
          />
        );
      case "profil":
        return (
          <ProfilModule
            totalStars={totalStars}
            completedSurahs={completedSurahs}
          />
        );
      case "pengaturan":
        return <PengaturanModule onResetProgress={handleResetProgress} />;
      case "support":
        return <SupportModule />;
    }
  };

  return (
    <AppShell
      activeMenu={activeMenu}
      onSelectMenu={setActiveMenu}
      totalStars={totalStars}
    >
      {renderContent()}
    </AppShell>
  );
}
