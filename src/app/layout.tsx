import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "IQORA — Aplikasi Edukasi Islami & Susun Kalam",
  description:
    "Game edukasi melatih hafalan Al-Qur'an dengan merangkai urutan kata demi kata ayat secara interaktif, dilengkapi Al-Qur'an, Iqra, Doa, Dzikir, Hadits, dan Panduan Ibadah.",
  appleWebApp: {
    capable: true,
    title: "IQORA",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#fdf8ea",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#fdf8ea] text-[#33281d]">
        {children}
      </body>
    </html>
  );
}
