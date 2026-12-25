"use client";
import { useEffect, useRef, useState } from "react";

type Keadaan = "diam" | "bicara" | "jeda";

/**
 * Membacakan modul memakai suara bawaan browser, paragraf demi paragraf.
 * Paragraf yang sedang dibaca diberi latar kuning.
 */
export function PemutarSuara() {
  const [keadaan, setKeadaan] = useState<Keadaan>("diam");
  const [cepat, setCepat] = useState(1);
  const [bisa, setBisa] = useState(true);
  const [adaSuara, setAdaSuara] = useState(true);
  const posisi = useRef(0);
  const giliran = useRef(0); // naik setiap kali bacaan diganti, supaya bacaan lama tidak ikut lanjut
  const kecepatan = useRef(1);

  const bagian = () => [...document.querySelectorAll<HTMLElement>("[data-suara]")];
  const suaraIndonesia = () => speechSynthesis.getVoices().find((s) => /^(id|in)([-_]|$)/i.test(s.lang));

  useEffect(() => {
    if (!("speechSynthesis" in window)) return setBisa(false);
    const cek = () => { if (speechSynthesis.getVoices().length) setAdaSuara(Boolean(suaraIndonesia())); };
    cek();
    speechSynthesis.addEventListener("voiceschanged", cek);
    return () => { giliran.current++; speechSynthesis.cancel(); speechSynthesis.removeEventListener("voiceschanged", cek); };
  }, []);

  const bersihkan = () => document.querySelectorAll(".sedang-dibaca").forEach((e) => e.classList.remove("sedang-dibaca"));

  function bacakan(nomor: number) {
    const semua = bagian();
    const nomorIni = ++giliran.current;
    speechSynthesis.cancel();
    bersihkan();
    if (nomor >= semua.length) { posisi.current = 0; return setKeadaan("diam"); }
    posisi.current = Math.max(0, nomor);
    const unsur = semua[posisi.current];
    unsur.classList.add("sedang-dibaca");
    const halus = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    unsur.scrollIntoView({ block: "center", behavior: halus ? "smooth" : "auto" });

    // Kalimat dipecah, karena sebagian browser berhenti sendiri kalau teksnya terlalu panjang.
    const kalimat = (unsur.textContent ?? "").match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)|[.!?]+/g)?.map((k) => k.trim()).filter(Boolean) ?? [];
    const lanjut = (i: number) => {
      if (nomorIni !== giliran.current) return;
      if (i >= kalimat.length) return bacakan(posisi.current + 1);
      const ucapan = new SpeechSynthesisUtterance(kalimat[i]);
      ucapan.lang = "id-ID";
      ucapan.voice = suaraIndonesia() ?? null;
      ucapan.rate = kecepatan.current;
      ucapan.onend = () => lanjut(i + 1);
      ucapan.onerror = (e) => { if (nomorIni === giliran.current && e.error !== "canceled" && e.error !== "interrupted") berhenti(); };
      speechSynthesis.speak(ucapan);
    };
    setKeadaan("bicara");
    lanjut(0);
  }

  function berhenti() {
    giliran.current++;
    speechSynthesis.cancel();
    bersihkan();
    posisi.current = 0;
    setKeadaan("diam");
  }

  function tombolUtama() {
    if (keadaan === "bicara") { giliran.current++; speechSynthesis.cancel(); setKeadaan("jeda"); }
    else bacakan(posisi.current);
  }

  if (!bisa) return null;
  return (
    <section className="pemutar" aria-label="Dengarkan modul">
      <div className="wadah">
        <button type="button" className="tombol utama" onClick={tombolUtama}>
          {keadaan === "bicara" ? "Jeda" : keadaan === "jeda" ? "Lanjutkan" : "Dengarkan"}
        </button>
        <button type="button" className="tombol" disabled={keadaan === "diam"} onClick={() => bacakan(posisi.current - 1)}>Mundur</button>
        <button type="button" className="tombol" disabled={keadaan === "diam"} onClick={() => bacakan(posisi.current + 1)}>Maju</button>
        <button type="button" className="tombol" disabled={keadaan === "diam"} onClick={berhenti}>Berhenti</button>
        <label>
          Kecepatan
          <select value={cepat} onChange={(e) => {
            const nilai = Number(e.target.value);
            kecepatan.current = nilai;
            setCepat(nilai);
            if (keadaan === "bicara") bacakan(posisi.current);
          }}>
            <option value={0.75}>Pelan</option><option value={1}>Biasa</option><option value={1.4}>Cepat</option><option value={1.9}>Sangat cepat</option>
          </select>
        </label>
        {!adaSuara && <p>Perangkat ini belum punya suara bahasa Indonesia, jadi pengucapannya bisa aneh. Coba buka lewat Microsoft Edge.</p>}
      </div>
    </section>
  );
}
