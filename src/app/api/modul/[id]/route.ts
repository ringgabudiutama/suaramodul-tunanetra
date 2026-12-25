import { mulaiBaca, sedangDibaca } from "@/lib/baca";
import { JENIS_BLOK, TABEL_KOSONG, type Halaman, type JenisBlok } from "@/lib/jenis";
import { bacaModul, hapusModul, simpanModul } from "@/lib/modul";
import { adalahPetugas } from "@/lib/petugas";

type Konteks = { params: Promise<{ id: string }> };
const jawab = (pesan: string, status = 200) => Response.json({ pesan }, { status });

async function siapkan({ params }: Konteks) {
  if (!(await adalahPetugas())) return { tolak: jawab("Masuk dulu sebagai petugas.", 401) };
  const modul = await bacaModul((await params).id);
  return modul ? { modul } : { tolak: jawab("Modul tidak ditemukan.", 404) };
}

/** Ambil hanya bagian yang dikenal, supaya data aneh tidak ikut tersimpan. */
function rapikan(masuk: unknown, asli: Halaman[]): Halaman[] | null {
  if (!Array.isArray(masuk) || masuk.length !== asli.length) return null;
  return asli.map((h, i) => ({
    nomor: h.nomor,
    sudahDiperiksa: masuk[i]?.sudahDiperiksa === true,
    blok: (Array.isArray(masuk[i]?.blok) ? masuk[i].blok : []).slice(0, 500).flatMap((b: Record<string, unknown>) => {
      const teks = typeof b?.teks === "string" ? b.teks.trim().slice(0, 20_000) : "";
      if (!teks || typeof b.jenis !== "string" || !(b.jenis in JENIS_BLOK)) return [];
      const id = typeof b.id === "string" && /^[\w-]{1,64}$/.test(b.id) ? b.id : crypto.randomUUID();
      // Tanda "cek lagi" hilang setelah halamannya dinyatakan benar.
      const ragu = (masuk[i].sudahDiperiksa !== true || teks === TABEL_KOSONG) && Array.isArray(b.ragu) ? b.ragu.filter((r) => typeof r === "string").slice(0, 100) : [];
      return [{ id, jenis: b.jenis as JenisBlok, teks, ...(ragu.length && { ragu }) }];
    }),
  }));
}

export async function PUT(permintaan: Request, konteks: Konteks) {
  const { modul, tolak } = await siapkan(konteks);
  if (!modul) return tolak;
  const isi = await permintaan.json().catch(() => null);
  const halaman = rapikan(isi?.halaman, modul.halaman);
  if (!halaman) return jawab("Data halamannya tidak lengkap. Muat ulang halaman ini.", 400);

  const semuaBenar = halaman.every((h) => h.sudahDiperiksa);
  const pemeriksa = String(isi.pemeriksa ?? "").trim().slice(0, 100);
  if (isi.terbitkan) {
    if (!semuaBenar) return jawab("Masih ada halaman yang belum diperiksa.", 400);
    if (halaman.some((h) => h.blok.some((b) => b.teks === TABEL_KOSONG))) return jawab("Masih ada tabel yang belum dijelaskan. Cari bagian bertanda Cek lagi: isi tabel.", 400);
    if (!pemeriksa) return jawab("Isi dulu nama pemeriksanya.", 400);
    if (!halaman.some((h) => h.blok.length)) return jawab("Modul ini belum ada isinya.", 400);
    await simpanModul({ ...modul, halaman, pemeriksa, contoh: undefined, status: "terbit", diterbitkan: new Date().toISOString() });
    return jawab("Modul sudah terbit.");
  }
  // Modul terbit yang centangnya dilepas harus diperiksa lagi sebelum tampil.
  const status = modul.status === "terbit" && semuaBenar ? "terbit" : "diperiksa";
  await simpanModul({ ...modul, halaman, status });
  return jawab(modul.status === "terbit" && status !== "terbit" ? "Tersimpan. Modul ditarik dulu sampai semua halaman diperiksa." : "Tersimpan.");
}

/** Baca ulang berkas yang gagal atau terhenti. */
export async function POST(_: Request, konteks: Konteks) {
  const { modul, tolak } = await siapkan(konteks);
  if (!modul) return tolak;
  if (!modul.berkas || (modul.status !== "gagal" && modul.status !== "diproses")) return jawab("Modul ini tidak perlu dibaca ulang.", 400);
  await simpanModul({ ...modul, status: "diproses", pesan: undefined, progres: undefined, halaman: [] });
  mulaiBaca(modul.id);
  return jawab("Dibaca ulang.");
}

export async function DELETE(_: Request, konteks: Konteks) {
  const { modul, tolak } = await siapkan(konteks);
  if (!modul) return tolak;
  if (sedangDibaca(modul.id)) return jawab("Tunggu sampai selesai dibaca.", 409);
  await hapusModul(modul.id);
  return jawab("Modul dihapus.");
}
