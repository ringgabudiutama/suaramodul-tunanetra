import { TABEL_KOSONG, type Blok, type JenisBlok } from "./jenis";

/** Satu baris tulisan beserta letaknya di halaman. */
export type Baris = {
  teks: string;
  kiri: number;
  kanan: number;
  atas: number;
  tinggi: number;
  ragu: string[];
};

const tengah = (angka: number[]) => [...angka].sort((a, b) => a - b)[Math.floor(angka.length / 2)] ?? 0;

// Tanda butir sering terbaca sebagai huruf "e" atau "o" oleh komputer.
const BUTIR = /^(?:[•●▪◦*»©¢–-]|[eo](?=\s+[A-Z0-9]))\s*(?=\S)/;

// Garis tabel terbaca sebagai tanda "|".
const TABEL = (teks: string) => (teks.match(/[|\[\]]/g)?.length ?? 0) >= 2;

/**
 * Menyusun baris-baris lepas menjadi judul, paragraf, dan daftar.
 * Petunjuknya: ukuran huruf, jarak antarbaris, dan panjang baris.
 */
export function susunBlok(baris: Baris[]): Blok[] {
  const isi = baris.filter((b) => b.teks.trim());
  // Nomor halaman yang berdiri sendiri di paling bawah tidak perlu ikut dibacakan.
  if (isi.length > 1 && /^\d{1,4}$/.test(isi[isi.length - 1].teks.trim())) isi.pop();
  if (!isi.length) return [];

  const tinggiBiasa = tengah(isi.map((b) => b.tinggi));
  const batasKiri = Math.min(...isi.map((b) => b.kiri));
  const batasKanan = Math.max(...isi.map((b) => b.kanan));
  const lebar = batasKanan - batasKiri || 1;
  const jarak = isi.slice(1).map((b, i) => b.atas - isi[i].atas).filter((j) => j > 0);
  const jarakBiasa = tengah(jarak) || tinggiBiasa * 1.4;

  const hasil: (Blok & { ragu: string[] })[] = [];
  let sebelum: Baris | null = null;

  for (const b of isi) {
    if (TABEL(b.teks)) {
      if (hasil[hasil.length - 1]?.teks !== TABEL_KOSONG) hasil.push({ id: crypto.randomUUID(), jenis: "gambar", teks: TABEL_KOSONG, ragu: ["isi tabel"] });
      sebelum = null;
      continue;
    }
    const rasio = b.tinggi / tinggiBiasa;
    const butir = b.kiri - batasKiri > lebar * 0.015 && BUTIR.test(b.teks);
    let jenis: JenisBlok = "paragraf";
    if (rasio >= 1.18 && b.teks.length < 120) jenis = rasio >= 1.6 ? "judul" : "subjudul";
    else if (butir) jenis = "daftar";

    const teks = butir ? b.teks.replace(BUTIR, "").trim() : b.teks.trim();
    const akhir = hasil[hasil.length - 1];
    const jauh = sebelum !== null && b.atas - sebelum.atas > jarakBiasa * 1.35;
    const sebelumPendek = sebelum !== null && sebelum.kanan < batasKanan - lebar * 0.08;
    const lanjutanButir =
      akhir?.jenis === "daftar" && jenis === "paragraf" && !jauh && b.kiri - batasKiri > lebar * 0.015;

    if (akhir && jenis === "daftar" && akhir.jenis === "daftar") {
      akhir.teks += `\n${teks}`;
      akhir.ragu.push(...b.ragu);
    } else if (
      akhir &&
      (lanjutanButir ||
        (akhir.jenis === jenis && (jenis !== "paragraf" ? !jauh : !jauh && !sebelumPendek)))
    ) {
      // Kata yang terpotong di ujung baris disambung lagi.
      akhir.teks = /[a-z]-$/.test(akhir.teks) ? akhir.teks.slice(0, -1) + teks : `${akhir.teks} ${teks}`;
      akhir.ragu.push(...b.ragu);
    } else {
      hasil.push({ id: crypto.randomUUID(), jenis, teks, ragu: [...b.ragu] });
    }
    sebelum = b;
  }
  return hasil;
}
