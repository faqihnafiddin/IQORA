"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Clock, MapPin, Globe, Search, RefreshCw } from "lucide-react";

interface PrayerTimings {
  Imsak: string;
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

const INDONESIA_CITIES = [
  { city: "Jakarta", country: "Indonesia" },
  { city: "Bandung", country: "Indonesia" },
  { city: "Surabaya", country: "Indonesia" },
  { city: "Yogyakarta", country: "Indonesia" },
  { city: "Semarang", country: "Indonesia" },
  { city: "Medan", country: "Indonesia" },
  { city: "Makassar", country: "Indonesia" },
  { city: "Palembang", country: "Indonesia" },
  { city: "Denpasar", country: "Indonesia" },
  { city: "Banda Aceh", country: "Indonesia" },
];

const WORLD_CITIES = [
  { city: "Makkah", country: "Saudi Arabia" },
  { city: "Madinah", country: "Saudi Arabia" },
  { city: "Kuala Lumpur", country: "Malaysia" },
  { city: "Singapore", country: "Singapore" },
  { city: "Cairo", country: "Egypt" },
  { city: "Istanbul", country: "Turkey" },
  { city: "Tokyo", country: "Japan" },
  { city: "London", country: "United Kingdom" },
  { city: "New York", country: "United States" },
  { city: "Sydney", country: "Australia" },
];

function parseMinutes(timeStr: string): number {
  const clean = timeStr.split(" ")[0];
  const [h, m] = clean.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

export default function JadwalSholatModule() {
  const [regionTab, setRegionTab] = useState<"indonesia" | "dunia">("indonesia");
  const [city, setCity] = useState("Jakarta");
  const [country, setCountry] = useState("Indonesia");
  const [customCity, setCustomCity] = useState("");
  const [customCountry, setCustomCountry] = useState("");
  const [formError, setFormError] = useState("");
  const [timings, setTimings] = useState<PrayerTimings | null>(null);
  const [hijriDate, setHijriDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchTimings = useCallback(async (targetCity: string, targetCountry: string) => {
    setLoading(true);
    setError("");
    try {
      const method = targetCountry.toLowerCase() === "indonesia" ? 20 : 3;
      const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
        targetCity
      )}&country=${encodeURIComponent(targetCountry)}&method=${method}`;
      const res = await fetch(url);
      const json = await res.json();
      if (json.code === 200 && json.data?.timings) {
        setTimings(json.data.timings);
        const h = json.data.date?.hijri;
        if (h) {
          setHijriDate(`${h.day} ${h.month?.en ?? ""} ${h.year} H`);
        }
      } else {
        setError("Lokasi tidak ditemukan. Periksa nama kota dan negara.");
      }
    } catch {
      setError("Gagal memuat jadwal sholat. Periksa koneksi internet Anda.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      void fetchTimings(city, country);
    });
  }, [city, country, fetchTimings]);

  const handleSelectPreset = (c: string, co: string) => {
    setCity(c);
    setCountry(co);
    setFormError("");
  };

  const handleCustomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCity.trim() || !customCountry.trim()) {
      setFormError("Mohon isi nama kota dan negara terlebih dahulu.");
      return;
    }
    setFormError("");
    setCity(customCity.trim());
    setCountry(customCountry.trim());
  };

  const prayerList = useMemo(
    () =>
      timings
        ? [
            { name: "Imsak", time: timings.Imsak },
            { name: "Subuh", time: timings.Fajr },
            { name: "Terbit", time: timings.Sunrise },
            { name: "Dzuhur", time: timings.Dhuhr },
            { name: "Ashar", time: timings.Asr },
            { name: "Maghrib", time: timings.Maghrib },
            { name: "Isya", time: timings.Isha },
          ]
        : [],
    [timings]
  );

  const nextPrayerInfo = useMemo(() => {
    if (prayerList.length === 0) return null;
    const nowSeconds =
      now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const obligatory = prayerList.filter(
      (p) => p.name !== "Imsak" && p.name !== "Terbit"
    );
    let target = obligatory.find((p) => parseMinutes(p.time) * 60 > nowSeconds);
    let diffSec = 0;
    if (target) {
      diffSec = parseMinutes(target.time) * 60 - nowSeconds;
    } else {
      target = obligatory[0];
      diffSec = 24 * 3600 - nowSeconds + parseMinutes(target.time) * 60;
    }
    const hrs = Math.floor(diffSec / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    const countdown = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
    return { name: target.name, time: target.time, countdown };
  }, [prayerList, now]);

  return (
    <div className="space-y-5">
      <div className="card-parchment rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Clock className="w-6 h-6 text-[#825f1b]" />
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#33281d]">
                Jadwal Azan &amp; Sholat
              </h1>
              <p className="text-xs sm:text-sm text-[#6b5947]">
                Wilayah Indonesia (Kemenag) &amp; Seluruh Dunia
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#825f1b] bg-[#f3ead3] px-3 py-1.5 rounded-xl">
              <MapPin className="w-3.5 h-3.5" />
              {city}, {country}
            </div>
            {hijriDate && (
              <div className="text-[11px] font-semibold text-[#6b5947] mt-1">
                {hijriDate}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Next Prayer Countdown Banner */}
      {nextPrayerInfo && !loading && !error && (
        <div className="card-parchment rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-[#fffdf7] to-[#f9f1dc] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#6b5947]">
              Waktu Sholat Berikutnya
            </div>
            <div className="text-lg sm:text-xl font-black text-[#33281d]">
              {nextPrayerInfo.name} — {nextPrayerInfo.time}
            </div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-[#9c7424] text-white font-mono text-base sm:text-lg font-black shadow-[0_2px_0_#684b12]">
            -{nextPrayerInfo.countdown}
          </div>
        </div>
      )}

      {/* Region Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setRegionTab("indonesia");
            handleSelectPreset("Jakarta", "Indonesia");
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
            regionTab === "indonesia" ? "btn-3d-gold" : "btn-3d-white"
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          Wilayah Indonesia
        </button>
        <button
          type="button"
          onClick={() => {
            setRegionTab("dunia");
            handleSelectPreset("Makkah", "Saudi Arabia");
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
            regionTab === "dunia" ? "btn-3d-gold" : "btn-3d-white"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          Seluruh Dunia
        </button>
      </div>

      {/* Preset Cities */}
      <div className="flex flex-wrap gap-2">
        {(regionTab === "indonesia" ? INDONESIA_CITIES : WORLD_CITIES).map((item) => {
          const isActive =
            city.toLowerCase() === item.city.toLowerCase() &&
            country.toLowerCase() === item.country.toLowerCase();
          return (
            <button
              key={`${item.city}-${item.country}`}
              type="button"
              onClick={() => handleSelectPreset(item.city, item.country)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? "bg-[#33281d] text-white"
                  : "bg-[#fffdf7] border border-[#e5d8bc] text-[#33281d] hover:border-[#9c7424]"
              }`}
            >
              {item.city}
            </button>
          );
        })}
      </div>

      {/* Custom City Search */}
      <form
        onSubmit={handleCustomSearch}
        className="card-parchment rounded-2xl p-4 space-y-2.5"
      >
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={customCity}
            onChange={(e) => {
              setCustomCity(e.target.value);
              if (formError) setFormError("");
            }}
            placeholder="Ketik nama kota (misal: Malang, Tokyo, Paris)"
            className="flex-1 px-3.5 py-2 rounded-xl bg-[#fffdf7] border border-[#e5d8bc] text-xs sm:text-sm focus:outline-none focus:border-[#9c7424]"
          />
          <input
            type="text"
            value={customCountry}
            onChange={(e) => {
              setCustomCountry(e.target.value);
              if (formError) setFormError("");
            }}
            placeholder="Negara (misal: Indonesia, Japan)"
            className="sm:w-48 px-3.5 py-2 rounded-xl bg-[#fffdf7] border border-[#e5d8bc] text-xs sm:text-sm focus:outline-none focus:border-[#9c7424]"
          />
          <button
            type="submit"
            className="btn-3d-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shrink-0"
          >
            <Search className="w-3.5 h-3.5" />
            Cari Lokasi
          </button>
        </div>
        {formError && (
          <p className="text-xs font-semibold text-rose-700">{formError}</p>
        )}
      </form>

      {/* Prayer Times Grid */}
      {loading ? (
        <div className="card-parchment rounded-3xl p-8 text-center text-sm font-semibold text-[#6b5947] flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-[#825f1b]" />
          Memuat jadwal sholat...
        </div>
      ) : error ? (
        <div className="card-parchment rounded-3xl p-6 text-center space-y-3">
          <div className="text-sm font-semibold text-rose-700">{error}</div>
          <button
            type="button"
            onClick={() => fetchTimings(city, country)}
            className="btn-3d-gold px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Coba Lagi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {prayerList.map((p) => {
            const isNext = nextPrayerInfo?.name === p.name;
            return (
              <div
                key={p.name}
                className={`rounded-2xl p-4 text-center space-y-1 transition-all ${
                  isNext
                    ? "bg-[#9c7424] text-white border-[1.5px] border-[#825f1b] shadow-[0_3px_0_#684b12]"
                    : "card-parchment"
                }`}
              >
                <div
                  className={`text-xs font-bold uppercase tracking-wider ${
                    isNext ? "text-white/90" : "text-[#6b5947]"
                  }`}
                >
                  {p.name}
                </div>
                <div
                  className={`text-xl font-black ${
                    isNext ? "text-white" : "text-[#33281d]"
                  }`}
                >
                  {p.time}
                </div>
                {isNext && (
                  <div className="text-[10px] font-bold uppercase tracking-wider bg-white/20 rounded-md px-1.5 py-0.5 inline-block">
                    Berikutnya
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
