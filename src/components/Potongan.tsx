import Link from "next/link";
import type { Modul } from "@/lib/jenis";

export function FormCari({ nilai = "" }: { nilai?: string }) {
  return (
    <form className="cari" action="/modul" role="search">
      <label className="hanya-suara" htmlFor="cari">Cari modul</label>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
      <input id="cari" name="cari" type="search" defaultValue={nilai} placeholder="Cari judul atau mata kuliah" />
      <button className="tombol">Cari</button>
    </form>
  );
}

/** Tiap modul mendapat sampul sendiri. Tinggi gelombangnya dihitung dari judul. */
function Sampul({ judul, nomor }: { judul: string; nomor: number }) {
  const batang = Array.from({ length: 18 }, (_, i) => 18 + ((judul.charCodeAt(i % judul.length) * (i + 7)) % 82));
  return (
    <div className={`sampul sampul-${nomor % 3}`} aria-hidden="true">
      <div className="gelombang">{batang.map((t, i) => <i key={i} style={{ height: `${t}%` }} />)}</div>
    </div>
  );
}

export function DaftarModul({ modul, tingkat: Judul = "h3" }: { modul: Modul[]; tingkat?: "h2" | "h3" }) {
  return (
    <ul className="rak">
      {modul.map((m, i) => (
        <li key={m.id}>
          <Sampul judul={m.judul} nomor={i} />
          <div className="rak-isi">
            <p className="mk">{m.mataKuliah}</p>
            <Judul><Link href={`/modul/${m.id}`}>{m.judul}</Link></Judul>
            <p className="kecil">{m.pengajar}</p>
            <p className="kecil">{m.halaman.length} halaman, {m.contoh ? "contoh bawaan" : `diperiksa ${m.pemeriksa}`}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const GAMBAR_IKON = {
  suara: <><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3" /></>,
  layar: <><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M8 21h8M7 9h6M7 13h9" /></>,
  huruf: <><path d="M3 19L9 5l6 14M5 14.5h8M17 19v-7M17 15.5a2.5 2.5 0 105 0 2.5 2.5 0 10-5 0" /></>,
  bebas: <><path d="M4 12.5l5 5L20 6.5" /></>,
};
export const Ikon = ({ nama }: { nama: keyof typeof GAMBAR_IKON }) => (
  <svg className="ikon" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">{GAMBAR_IKON[nama]}</svg>
);
