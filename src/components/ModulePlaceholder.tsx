"use client";

import React from "react";
import { Construction, ArrowLeft } from "lucide-react";
import { MENU_ITEMS, MenuId } from "@/lib/menus";

interface ModulePlaceholderProps {
  menuId: MenuId;
  onBackHome: () => void;
}

export default function ModulePlaceholder({
  menuId,
  onBackHome,
}: ModulePlaceholderProps) {
  const item = MENU_ITEMS.find((m) => m.id === menuId);

  return (
    <div className="card-parchment rounded-3xl p-6 sm:p-8 text-center max-w-xl mx-auto space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-[#f3ead3] border border-[#e5d8bc] flex items-center justify-center mx-auto text-[#a68136]">
        <Construction className="w-7 h-7" />
      </div>
      <h1 className="text-2xl font-black text-[#33281d]">
        {item?.label ?? "Modul"}
      </h1>
      <p className="text-sm text-[#7a6855]">
        {item?.description ?? "Fitur ini siap dikembangkan pada tahap berikutnya."}
      </p>
      <div className="inline-block px-3 py-1 rounded-full bg-[#f9f1dc] border border-[#e5d8bc] text-xs font-semibold text-[#a68136]">
        Tahap Pengembangan Berikutnya
      </div>
      <div className="pt-2">
        <button
          type="button"
          onClick={onBackHome}
          className="btn-3d-white px-4 py-2 rounded-xl text-sm font-bold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}
