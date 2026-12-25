/** Bentuk data yang dipakai di seluruh aplikasi. */
export const JENIS_BLOK = {
  judul: "Judul bagian",
  subjudul: "Subjudul",
  paragraf: "Paragraf",
  daftar: "Daftar (satu baris satu butir)",
  gambar: "Penjelasan gambar atau tabel",
} as const;

export type JenisBlok = keyof typeof JENIS_BLOK;

export type Blok = {
  id: string;
  jenis: JenisBlok;
  teks: string;
  /** Kata yang kurang yakin dibaca komputer, supaya pemeriksa tahu harus melihat ke mana. */
  ragu?: string[];
};

export type Halaman = { nomor: number; sudahDiperiksa: boolean; blok: Blok[] };

export type StatusModul = "diproses" | "diperiksa" | "terbit" | "gagal";

export type Modul = {
  id: string;
  judul: string;
  mataKuliah: string;
  pengajar: string;
  status: StatusModul;
  dibuat: string;
  diterbitkan?: string;
  pemeriksa?: string;
  berkas?: string;
  progres?: { selesai: number; total: number };
  pesan?: string;
  /** Hanya untuk modul contoh bawaan. */
  contoh?: boolean;
  halaman: Halaman[];
};

/** Diisikan otomatis di tempat tabel, karena isi tabel jarang terbaca utuh. */
export const TABEL_KOSONG = "Ada tabel di sini. Ganti tulisan ini dengan penjelasan isinya.";

export const LABEL_STATUS: Record<StatusModul, string> = {
  diproses: "Sedang dibaca komputer",
  diperiksa: "Perlu diperiksa",
  terbit: "Sudah terbit",
  gagal: "Gagal dibaca",
};
