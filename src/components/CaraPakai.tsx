"use client";
import { useState } from "react";

type Langkah = { judul: string; isi: string };

/** Dua alur dalam satu tempat. Pilih peran untuk mengganti langkahnya. */
export function CaraPakai({ alur }: { alur: { peran: string; langkah: Langkah[] }[] }) {
  const [ke, setKe] = useState(0);
  return (
    <>
      <div className="pil" role="group" aria-label="Pilih peran">
        {alur.map((a, i) => <button key={a.peran} type="button" aria-pressed={i === ke} onClick={() => setKe(i)}>{a.peran}</button>)}
      </div>
      <ol className="langkah" aria-live="polite">
        {alur[ke].langkah.map((l, i) => (
          <li key={l.judul}>
            <span className="nomor" aria-hidden="true">{i + 1}</span>
            <h3>{l.judul}</h3>
            <p>{l.isi}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
