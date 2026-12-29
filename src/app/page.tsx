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
import { MENU_ITEMS, MenuId } from "@/lib/menus";

const STORAGE_KEY = "iqora_stars_v1";
const VALID_MENU_IDS = new Set<MenuId>(MENU_ITEMS.map((m) => m.id));

function getMenuFromHash(): MenuId {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.replace(/^#/, "") as MenuId;
  return VALID_MENU_IDS.has(hash) ? hash : "home";
}

export default function Page() {
  const [activeMenu, setActiveMenu] = useState<MenuId>("home");
  const [starsBySurah, setStarsBySurah] = useState<Record<number, number>>({});

  useEffect(() => {
    const onHashChange = () => setActiveMenu(getMenuFromHash());
    queueMicrotask(onHashChange);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setStarsBySurah(JSON.parse(raw));
        }
      } catch {
        // Ignore storage errors
      }
    });
  }, []);

  const handleSelectMenu = (id: MenuId) => {
    setActiveMenu(id);
    if (typeof window !== "undefined") {
      const nextHash = id === "home" ? "" : `#${id}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, "", nextHash || window.location.pathname);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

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
            onSelectMenu={handleSelectMenu}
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
            key="doa"
            title="Doa Harian"
            description="Kumpulan doa sehari-hari beserta bacaan latin, arti, dan sumbernya."
            entries={DOA_LIST}
          />
        );
      case "hadits":
        return (
          <ListContentModule
            key="hadits"
            title="Hadits Pilihan"
            description="Koleksi hadits shahih lengkap dengan perawi dan terjemahan."
            entries={HADITS_LIST}
          />
        );
      case "ramadhan":
        return (
          <ListContentModule
            key="ramadhan"
            title="Panduan Ramadhan"
            description="Niat puasa, doa berbuka, dan amalan utama di bulan Ramadhan."
            entries={RAMADHAN_LIST}
          />
        );
      case "umroh":
        return (
          <ListContentModule
            key="umroh"
            title="Panduan Umroh"
            description="Tata cara, niat ihram, talbiyah, thawaf, dan sa'i."
            entries={UMROH_LIST}
          />
        );
      case "sholat":
        return (
          <ListContentModule
            key="sholat"
            title="Tata Cara Sholat"
            description="Panduan gerakan dan bacaan sholat dari takbir hingga salam."
            entries={SHOLAT_LIST}
          />
        );
      case "jenazah":
        return (
          <ListContentModule
            key="jenazah"
            title="Pengurusan Jenazah"
            description="Panduan memandikan, mengkafani, menyolatkan, dan menguburkan jenazah."
            entries={JENAZAH_LIST}
          />
        );
      case "kisah-nabi":
        return (
          <ListContentModule
            key="kisah-nabi"
            title="Kisah Nabi & Rasul"
            description="Sirah dan keteladanan para Nabi dan Rasul Allah."
            entries={KISAH_NABI_LIST}
          />
        );
      case "kisah-sahabat":
        return (
          <ListContentModule
            key="kisah-sahabat"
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
      onSelectMenu={handleSelectMenu}
      totalStars={totalStars}
    >
      {renderContent()}
    </AppShell>
  );
}
