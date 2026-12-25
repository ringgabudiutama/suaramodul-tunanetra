import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PemutarSuara } from "@/components/PemutarSuara";
import type { Blok } from "@/lib/jenis";
import { bacaModul } from "@/lib/modul";
import { adalahPetugas } from "@/lib/petugas";

type Props = { params: Promise<{ id: string }> };

/** Modul yang belum terbit hanya bisa dilihat petugas. */
async function ambil(id: string) {
  const modul = await bacaModul(id);
  if (!modul?.halaman.length) return null;
  return modul.status === "terbit" || (await adalahPetugas()) ? modul : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const modul = await ambil((await params).id);
  return { title: modul?.judul ?? "Modul tidak ditemukan" };
}

export default async function BacaModul({ params }: Props) {
  const modul = await ambil((await params).id);
  if (!modul) notFound();
  const bagian = modul.halaman.flatMap((h) => h.blok).filter((b) => b.jenis === "judul" || b.jenis === "subjudul");

  return (
    <>
      <div className="wadah halaman">
        <p className="jejak"><Link href="/modul">Kembali ke daftar modul</Link></p>
        <h1>{modul.judul}</h1>
        <div className="info">
          <span>{modul.mataKuliah}</span>
          <span>{modul.pengajar}</span>
          <a href={`/modul/${modul.id}/teks`} download>Unduh sebagai teks</a>
        </div>
        {modul.contoh ? <p className="pesan">Ini modul contoh bawaan aplikasi.</p> : modul.status === "terbit"
          ? <p className="pesan pesan-baik">Teks ini sudah diperiksa oleh {modul.pemeriksa}.</p>
          : <p className="pesan">Modul ini belum terbit. Hanya petugas yang bisa melihatnya.</p>}

        <div className="baca">
          <aside>
            <nav aria-labelledby="daftar-isi">
              <h2 id="daftar-isi">Daftar isi</h2>
              {bagian.length ? (
                <ol>
                  {bagian.map((b) => (
                    <li key={b.id} className={b.jenis === "subjudul" ? "dalam" : undefined}><a href={`#b-${b.id}`}>{b.teks}</a></li>
                  ))}
                </ol>
              ) : <p>Modul ini tidak punya judul bagian.</p>}
            </nav>
          </aside>
          <article className="isi-modul">
            {modul.halaman.map((h) => (
              <div key={h.nomor}>
                <p className="no-halaman">Halaman {h.nomor} di modul asli</p>
                {h.blok.map((b) => <IsiBlok key={b.id} blok={b} />)}
              </div>
            ))}
          </article>
        </div>
      </div>
      <PemutarSuara />
    </>
  );
}

/** data-suara menandai bagian yang ikut dibacakan tombol Dengarkan. */
function IsiBlok({ blok }: { blok: Blok }) {
  const tanda = { id: `b-${blok.id}`, "data-suara": "" };
  switch (blok.jenis) {
    case "judul": return <h2 {...tanda}>{blok.teks}</h2>;
    case "subjudul": return <h3 {...tanda}>{blok.teks}</h3>;
    case "daftar": return <ul>{blok.teks.split("\n").filter(Boolean).map((t, i) => <li key={i} data-suara="">{t}</li>)}</ul>;
    case "gambar": return <p {...tanda} className="gambar"><strong>Penjelasan gambar:</strong> {blok.teks}</p>;
    default: return <p {...tanda}>{blok.teks}</p>;
  }
}
