"use client";
import { useEffect, useState } from "react";

const HURUF = { biasa: "Biasa", besar: "Besar", jumbo: "Sangat besar" };
const WARNA = { biasa: "Biasa", gelap: "Kuning di atas hitam" };

/** Pilihan ukuran huruf dan warna. Disimpan di browser masing-masing pengunjung. */
export function AturTampilan() {
  const [huruf, setHuruf] = useState("biasa");
  const [warna, setWarna] = useState("biasa");

  useEffect(() => {
    setHuruf(document.documentElement.dataset.huruf ?? "biasa");
    setWarna(document.documentElement.dataset.warna ?? "biasa");
  }, []);

  function ubah(nama: "huruf" | "warna", nilai: string) {
    document.documentElement.dataset[nama] = nilai;
    try { localStorage.setItem(nama, nilai); } catch { /* penyimpanan browser dimatikan */ }
    (nama === "huruf" ? setHuruf : setWarna)(nilai);
  }

  return (
    <details className="atur">
      <summary>Atur tampilan</summary>
      <div className="atur-isi">
        <Pilihan judul="Ukuran huruf" nama="huruf" isi={HURUF} nilai={huruf} ubah={(v) => ubah("huruf", v)} />
        <Pilihan judul="Warna" nama="warna" isi={WARNA} nilai={warna} ubah={(v) => ubah("warna", v)} />
      </div>
    </details>
  );
}

function Pilihan({ judul, nama, isi, nilai, ubah }: { judul: string; nama: string; isi: Record<string, string>; nilai: string; ubah: (v: string) => void }) {
  return (
    <fieldset>
      <legend>{judul}</legend>
      {Object.entries(isi).map(([kunci, label]) => (
        <label key={kunci}>
          <input type="radio" name={nama} value={kunci} checked={nilai === kunci} onChange={() => ubah(kunci)} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
