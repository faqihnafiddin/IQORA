import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IQORA — Edukasi Islami & Susun Kalam",
    short_name: "IQORA",
    description:
      "Game edukasi melatih hafalan Al-Qur'an dengan merangkai urutan kata demi kata ayat secara interaktif.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdf8ea",
    theme_color: "#fdf8ea",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
