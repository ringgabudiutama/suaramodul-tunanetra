"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { gambar: string; alt: string; judul: string };
const JEDA = 7000;

/**
 * Gambar latar yang berganti sendiri. Tulisan utamanya (children) tidak ikut berganti,
 * supaya pembaca layar tidak kehilangan tempat.
 */
export function Sorotan({ slide, children }: { slide: Slide[]; children: React.ReactNode }) {
  const [aktif, setAktif] = useState(0);
  const [jalan, setJalan] = useState(false);

  useEffect(() => {
    // Hormati pengaturan "kurangi gerakan" di perangkat pengunjung.
    setJalan(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!jalan) return;
    const waktu = setTimeout(() => setAktif((a) => (a + 1) % slide.length), JEDA);
    return () => clearTimeout(waktu);
  }, [jalan, aktif, slide.length]);

  return (
    <div className="hero">
      <div className="hero-gambar">
        {slide.map((s, i) => (
          <Image key={s.gambar} src={s.gambar} alt={s.alt} fill priority={i === 0} sizes="100vw" quality={85}
            className={i === aktif ? "tampil" : ""} aria-hidden={i !== aktif} />
        ))}
      </div>
      <div className="wadah hero-isi">{children}</div>
      <section className="wadah hero-tab" aria-label="Gambar latar">
        <ul>
          {slide.map((s, i) => (
            <li key={s.judul}>
              <button type="button" aria-current={i === aktif} onClick={() => { setAktif(i); setJalan(false); }}>
                <span className="garis" aria-hidden="true"><i data-jalan={jalan && i === aktif} /></span>
                <span className="nama">{s.judul}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="henti" onClick={() => setJalan(!jalan)} aria-label={jalan ? "Hentikan gambar" : "Jalankan gambar"}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">{jalan ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}</svg>
        </button>
      </section>
    </div>
  );
}
