"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { TextEntry } from "@/data/islamicContent";

interface ListContentModuleProps {
  title: string;
  description: string;
  entries: TextEntry[];
}

export default function ListContentModule({
  title,
  description,
  entries,
}: ListContentModuleProps) {
  const [query, setQuery] = useState("");

  const filtered = entries.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.translation.toLowerCase().includes(query.toLowerCase()) ||
      (item.subtitle?.toLowerCase().includes(query.toLowerCase()) ?? false)
  );

  return (
    <div className="space-y-4">
      <div className="card-parchment rounded-3xl p-5 sm:p-6 space-y-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
            {title}
          </h1>
          <p className="text-sm text-[#7a6855] mt-1">{description}</p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#9a8670] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Cari di ${title}...`}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#fffdf7] border border-[#e5d8bc] text-sm focus:outline-none focus:border-[#c8a253]"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((entry) => (
          <article
            key={entry.id}
            className="card-parchment rounded-2xl p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-extrabold text-base text-[#33281d]">
                {entry.title}
              </h2>
              {entry.subtitle && (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#f3ead3] text-[#a68136]">
                  {entry.subtitle}
                </span>
              )}
            </div>

            {entry.arabic && (
              <p className="font-arabic text-2xl sm:text-3xl text-[#33281d] text-right leading-loose bg-[#f9f1dc]/60 rounded-xl p-3 border border-[#e5d8bc]/70">
                {entry.arabic}
              </p>
            )}

            {entry.latin && (
              <p className="text-xs sm:text-sm italic font-medium text-[#a68136]">
                {entry.latin}
              </p>
            )}

            <p className="text-sm text-[#4a3b2c] leading-relaxed">
              {entry.translation}
            </p>

            {entry.source && (
              <div className="text-[11px] font-bold text-[#9a8670]">
                Sumber: {entry.source}
              </div>
            )}
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="card-parchment rounded-2xl p-6 text-center text-sm text-[#7a6855]">
            Tidak ada hasil yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        )}
      </div>
    </div>
  );
}
