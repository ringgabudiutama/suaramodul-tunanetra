"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { JENIS_BLOK, type Blok, type Halaman, type JenisBlok, type Modul } from "@/lib/jenis";

/** Gambar asli di kiri, teks yang bisa diperbaiki di kanan. */
export function EditorHalaman({ modul, adaGambar }: { modul: Modul; adaGambar: boolean }) {
  const router = useRouter();
  const [halaman, setHalaman] = useState<Halaman[]>(modul.halaman);
  const [ke, setKe] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [berubah, setBerubah] = useState(false);
  const [pesan, setPesan] = useState("");
  const [pemeriksa, setPemeriksa] = useState(modul.pemeriksa ?? "");
  const judulHalaman = useRef<HTMLHeadingElement>(null);
  const ini = halaman[ke];
  const beres = halaman.filter((h) => h.sudahDiperiksa).length;

  // Ingatkan kalau halaman ditutup sebelum disimpan.
  useEffect(() => {
    if (!berubah) return;
    const tahan = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", tahan);
    return () => removeEventListener("beforeunload", tahan);
  }, [berubah]);

  function ubahHalaman(baru: Partial<Halaman>) {
    setHalaman((semua) => semua.map((h, i) => (i === ke ? { ...h, ...baru } : h)));
    setBerubah(true);
    setPesan("");
  }
  const ubahBlok = (id: string, baru: Partial<Blok>) => ubahHalaman({ blok: ini.blok.map((b) => (b.id === id ? { ...b, ...baru } : b)) });

  function pindah(i: number, arah: -1 | 1) {
    const blok = [...ini.blok];
    [blok[i], blok[i + arah]] = [blok[i + arah], blok[i]];
    ubahHalaman({ blok });
  }
  function tambah(i: number) {
    const blok = [...ini.blok];
    blok.splice(i + 1, 0, { id: crypto.randomUUID(), jenis: "paragraf", teks: "" });
    ubahHalaman({ blok });
  }

  async function simpan(terbitkan = false) {
    const jawab = await fetch(`/api/modul/${modul.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ halaman, pemeriksa, terbitkan }),
    }).catch(() => null);
    const isi = await jawab?.json().catch(() => null);
    setPesan(isi?.pesan ?? "Belum tersimpan. Periksa koneksi, lalu coba lagi.");
    if (!jawab?.ok) return;
    setBerubah(false);
    if (terbitkan) { router.push(`/modul/${modul.id}`); router.refresh(); }
  }

  function bukaHalaman(i: number) {
    setKe(i);
    setTimeout(() => judulHalaman.current?.focus(), 0);
  }

  return (
    <>
      <p>{beres} dari {halaman.length} halaman sudah diperiksa.</p>
      <nav aria-label="Pilih halaman">
        <ul className="pilih-halaman">
          {halaman.map((h, i) => (
            <li key={h.nomor}><button type="button" aria-current={i === ke} aria-label={`Halaman ${h.nomor}${h.sudahDiperiksa ? ", sudah diperiksa" : ""}`} onClick={() => bukaHalaman(i)}>{h.nomor}{h.sudahDiperiksa && " ✓"}</button></li>
          ))}
        </ul>
      </nav>
      <h2 ref={judulHalaman} tabIndex={-1}>Halaman {ini.nomor}</h2>
      <div className="periksa">
        <div>
          {adaGambar ? (
            <>
              <button type="button" className="tombol-teks" onClick={() => setZoom(!zoom)}>{zoom ? "Kecilkan gambar" : "Perbesar gambar"}</button>
              <div className={`asli${zoom ? " zoom" : ""}`} tabIndex={0} role="region" aria-label="Gambar asli">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/modul/${modul.id}/gambar/${ini.nomor}`} alt={`Hasil scan halaman ${ini.nomor}`} />
              </div>
            </>
          ) : <p className="pesan">Modul contoh ini tidak punya gambar asli. Unggah berkas <strong>contoh/modul-contoh-scan.pdf</strong> untuk mencoba.</p>}
        </div>
        <div>
          {ini.blok.length === 0 && <p>Tidak ada teks yang terbaca di halaman ini.</p>}
          {ini.blok.map((b, i) => (
            <div key={b.id} className={`blok${b.ragu?.length ? " ada-ragu" : ""}`} role="group" aria-label={`Bagian ${i + 1}`}>
              <select aria-label={`Jenis bagian ${i + 1}`} value={b.jenis} onChange={(e) => ubahBlok(b.id, { jenis: e.target.value as JenisBlok })}>
                {Object.entries(JENIS_BLOK).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <textarea aria-label={`Teks bagian ${i + 1}`} value={b.teks} onChange={(e) => ubahBlok(b.id, { teks: e.target.value })} />
              {!!b.ragu?.length && <p className="ragu">Cek lagi: {b.ragu.join(", ")}</p>}
              <div className="aksi">
                {i > 0 && <button type="button" className="tombol-teks" onClick={() => pindah(i, -1)}>Naikkan</button>}
                {i < ini.blok.length - 1 && <button type="button" className="tombol-teks" onClick={() => pindah(i, 1)}>Turunkan</button>}
                <button type="button" className="tombol-teks" onClick={() => tambah(i)}>Tambah di bawah</button>
                <button type="button" className="tombol-teks tombol-hapus" onClick={() => ubahHalaman({ blok: ini.blok.filter((x) => x.id !== b.id) })}>Hapus bagian</button>
              </div>
            </div>
          ))}
          {ini.blok.length === 0 && <button type="button" className="tombol tombol-garis" onClick={() => tambah(-1)}>Tambah bagian</button>}
        </div>
      </div>
      <div className="simpan">
        <label className="centang"><input type="checkbox" checked={ini.sudahDiperiksa} onChange={(e) => ubahHalaman({ sudahDiperiksa: e.target.checked })} />Halaman {ini.nomor} sudah benar</label>
        <button type="button" className="tombol tombol-garis" onClick={() => simpan()}>Simpan</button>
        {ke < halaman.length - 1 && <button type="button" className="tombol-teks" onClick={() => bukaHalaman(ke + 1)}>Halaman berikutnya</button>}
        <span role="status">{pesan || (berubah ? "Ada perubahan yang belum disimpan." : "")}</span>
      </div>
      {beres === halaman.length && (
        <section style={{ marginTop: "2rem", maxWidth: "34rem" }} aria-labelledby="terbit">
          <h2 id="terbit">Terbitkan modul</h2>
          <div className="isian">
            <label htmlFor="pemeriksa">Nama pemeriksa</label>
            <small id="bantu-pemeriksa">Ditampilkan di halaman modul, supaya pembaca tahu siapa yang memeriksanya.</small>
            <input id="pemeriksa" value={pemeriksa} maxLength={100} onChange={(e) => setPemeriksa(e.target.value)} aria-describedby="bantu-pemeriksa" />
          </div>
          <button type="button" className="tombol" onClick={() => simpan(true)}>{modul.status === "terbit" ? "Simpan dan terbitkan ulang" : "Terbitkan"}</button>
        </section>
      )}
    </>
  );
}
