import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import localFont from "next/font/local";
import "./globals.css";
import { AturTampilan } from "@/components/AturTampilan";
import { situs } from "@/isi/situs";
import { adalahPetugas } from "@/lib/petugas";

const poppins = localFont({
  variable: "--poppins",
  src: [
    { path: "../fonts/poppins-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/poppins-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/poppins-latin-700-normal.woff2", weight: "700" },
    { path: "../fonts/poppins-latin-800-normal.woff2", weight: "800" },
  ],
});

export const metadata: Metadata = {
  title: { default: `${situs.nama}, modul kuliah yang bisa didengar`, template: `%s | ${situs.nama}` },
  description: situs.keterangan,
};
export const viewport: Viewport = { themeColor: "#ffc726" };

// Dijalankan sebelum halaman tampil, supaya pilihan huruf dan warna tidak berkedip.
const pilihanAwal = `try{var d=document.documentElement;d.dataset.huruf=localStorage.huruf||"biasa";d.dataset.warna=localStorage.warna||"biasa"}catch(e){}`;

export default async function Layout({ children }: { children: React.ReactNode }) {
  const petugas = await adalahPetugas();
  return (
    <html lang="id" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pilihanAwal }} />
      </head>
      <body>
        <a className="lompat" href="#isi">Langsung ke isi</a>
        <header className="kepala">
          <div className="wadah kepala-isi">
            <Link className="merek" href="/">
              <Logo />
              <span>{situs.nama}</span>
            </Link>
            <nav aria-label="Menu utama">
              <ul>
                <li><Link href="/modul">Cari modul</Link></li>
                <li><Link href="/panduan">Panduan</Link></li>
                <li><Link href={petugas ? "/petugas" : "/masuk"}>{petugas ? "Kelola modul" : "Untuk pengajar"}</Link></li>
              </ul>
            </nav>
            <AturTampilan />
          </div>
        </header>
        <main id="isi" tabIndex={-1}>{children}</main>
        <footer className="kaki">
          <div className="wadah kaki-isi">
            <div>
              <p className="merek"><Logo /><span>{situs.nama}</span></p>
              <p>{situs.keterangan}</p>
            </div>
            <ul>
              <li><Link href="/modul">Cari modul</Link></li>
              <li><Link href="/panduan">Panduan</Link></li>
              <li><Link href="/masuk">Untuk pengajar dan relawan</Link></li>
              {situs.email && <li><a href={`mailto:${situs.email}`}>{situs.email}</a></li>}
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
      <rect width="32" height="32" rx="6" className="logo-dasar" />
      <g className="logo-garis">
        <rect x="5" y="12" width="4" height="8" rx="2" /><rect x="11" y="7" width="4" height="18" rx="2" />
        <rect x="17" y="10" width="4" height="12" rx="2" /><rect x="23" y="13" width="4" height="6" rx="2" />
      </g>
    </svg>
  );
}
