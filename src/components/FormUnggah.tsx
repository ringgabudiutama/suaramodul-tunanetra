"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function FormUnggah() {
  const router = useRouter();
  const [kirim, setKirim] = useState(false);
  const [pesan, setPesan] = useState<{ teks: string; baik: boolean } | null>(null);

  async function unggah(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setKirim(true);
    setPesan(null);
    try {
      const jawab = await fetch("/api/modul", { method: "POST", body: new FormData(form) });
      const isi = await jawab.json();
      setPesan({ teks: isi.pesan, baik: jawab.ok });
      if (jawab.ok) { form.reset(); router.refresh(); }
    } catch {
      setPesan({ teks: "Berkas tidak terkirim. Periksa koneksi, lalu coba lagi.", baik: false });
    }
    setKirim(false);
  }

  return (
    <form onSubmit={unggah}>
      <div className="isian">
        <label htmlFor="berkas">Berkas modul</label>
        <small id="bantu-berkas">PDF, JPG, atau PNG. Paling besar 30 MB dan 40 halaman.</small>
        <input id="berkas" name="berkas" type="file" accept=".pdf,.jpg,.jpeg,.png" required aria-describedby="bantu-berkas" />
      </div>
      <div className="isian"><label htmlFor="judul">Judul modul</label><input id="judul" name="judul" required maxLength={150} /></div>
      <div className="isian"><label htmlFor="mk">Mata kuliah</label><input id="mk" name="mataKuliah" required maxLength={100} /></div>
      <div className="isian"><label htmlFor="pengajar">Nama pengajar</label><input id="pengajar" name="pengajar" required maxLength={100} /></div>
      <label className="centang"><input type="checkbox" name="izin" required />Modul ini buatan saya, atau pembuatnya sudah mengizinkan.</label>
      <button className="tombol" disabled={kirim}>{kirim ? "Mengunggah..." : "Unggah modul"}</button>
      <div role="status">{pesan && <p className={`pesan ${pesan.baik ? "pesan-baik" : "pesan-gagal"}`} style={{ marginTop: "1.2rem" }}>{pesan.teks}</p>}</div>
    </form>
  );
}
