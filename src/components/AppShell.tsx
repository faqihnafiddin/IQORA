"use client";

import React, { useState, useEffect } from "react";
import {
  Home,
  Puzzle,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  ScrollText,
  MoonStar,
  Compass,
  Clock,
  Plane,
  PersonStanding,
  Flower2,
  BookMarked,
  Users,
  User,
  Settings,
  Heart,
  Menu,
  X,
} from "lucide-react";
import { MENU_ITEMS, MenuId } from "@/lib/menus";

const ICON_MAP: Record<MenuId, React.ComponentType<{ className?: string }>> = {
  home: Home,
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
  profil: User,
  pengaturan: Settings,
  support: Heart,
};

const CATEGORY_LABELS: Record<string, string> = {
  utama: "Menu Utama",
  ibadah: "Panduan & Ibadah",
  kisah: "Sirah & Kisah",
  lainnya: "Lainnya",
};

interface AppShellProps {
  activeMenu: MenuId;
  onSelectMenu: (id: MenuId) => void;
  totalStars: number;
  children: React.ReactNode;
}

export default function AppShell({
  activeMenu,
  onSelectMenu,
  totalStars,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleSelect = (id: MenuId) => {
    onSelectMenu(id);
    setMobileOpen(false);
  };

  const categories = ["utama", "ibadah", "kisah", "lainnya"] as const;

  const renderNavContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className="p-4 pb-3 border-b border-[#e5d8bc] flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="flex items-center gap-2.5 text-left rounded-xl"
        >
          <div className="w-10 h-10 rounded-xl bg-[#9c7424] border border-[#825f1b] shadow-[0_2px_0_#684b12] flex items-center justify-center text-white font-black text-lg">
            ا
          </div>
          <div>
            <div className="font-black text-base tracking-tight text-[#33281d] leading-none">
              IQORA
            </div>
            <div className="text-[11px] font-medium text-[#6b5947] mt-0.5">
              Rangkai Kalam &amp; Ibadah
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-[#6b5947] hover:bg-[#f3ead3]"
          aria-label="Tutup Menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Stars Summary */}
      <div className="px-4 py-2.5 bg-[#f9f1dc]/70 border-b border-[#e5d8bc] flex items-center justify-between text-xs">
        <span className="font-semibold text-[#6b5947]">Total Bintang</span>
        <span className="font-extrabold text-[#825f1b] flex items-center gap-1">
          ★ {totalStars}
        </span>
      </div>

      {/* Menu List */}
      <nav aria-label="Navigasi Utama" className="flex-1 overflow-y-auto p-3 space-y-4">
        {categories.map((cat) => {
          const items = MENU_ITEMS.filter((m) => m.category === cat);
          return (
            <div key={cat}>
              <div className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6b5947]">
                {CATEGORY_LABELS[cat]}
              </div>
              <div className="space-y-1">
                {items.map((item) => {
                  const Icon = ICON_MAP[item.id];
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all text-left ${
                        isActive
                          ? "bg-[#9c7424] text-white shadow-[0_2px_0_#684b12]"
                          : "text-[#33281d] hover:bg-[#f3ead3]"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-white" : "text-[#825f1b]"
                        }`}
                      />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                            isActive
                              ? "bg-white/25 text-white"
                              : "bg-[#f3ead3] text-[#825f1b]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Mobile Sticky Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#fdf8ea]/95 backdrop-blur border-b border-[#e5d8bc] shadow-[0_2px_10px_rgba(58,42,24,0.04)] px-3 py-2.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Buka Menu"
          aria-expanded={mobileOpen}
          className="w-9 h-9 rounded-xl btn-3d-white flex items-center justify-center shrink-0"
        >
          <Menu className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="flex-1 min-w-0 text-center"
        >
          <span className="font-black text-sm tracking-tight text-[#33281d] truncate block">
            IQORA
          </span>
        </button>
        <div className="px-2.5 py-1 rounded-xl bg-[#fffdf7] border border-[#e5d8bc] text-xs font-extrabold text-[#a68136] shrink-0">
          ★ {totalStars}
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6 lg:flex lg:items-start lg:gap-6">
        {/* Sidebar */}
        <aside
          className={`fixed top-0 left-0 z-50 h-screen w-64 shrink-0 bg-[#fdf8ea] border-r border-[#e5d8bc] flex flex-col overflow-hidden transition-transform duration-200 lg:sticky lg:top-6 lg:z-10 lg:h-auto lg:max-h-[calc(100vh-3rem)] lg:rounded-3xl lg:border-[1.5px] lg:border-[#e5d8bc] lg:shadow-[0_3px_0_#dfd0b0,0_10px_24px_rgba(58,42,24,0.045)] ${
            mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          {renderNavContent()}
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#e5d8bc] bg-[#faf2de]/60 py-4 px-4 text-center text-xs text-[#7a6855]">
        IQORA • Latihan Merangkai Urutan Kata Ayat Al-Qur&apos;an &amp; Panduan Ibadah
      </footer>
    </div>
  );
}
