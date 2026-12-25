import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Modul } from "./jenis";

/**
 * Penyimpanan modul memakai file biasa di folder data/modul.
 * Kalau nanti pindah ke PostgreSQL, cukup ganti isi file ini.
 */
const FOLDER = join(process.cwd(), "data", "modul");

export const idSah = (id: string) => /^[a-z0-9-]{6,60}$/.test(id);

export function folderModul(id: string) {
  // Tanpa pengecekan ini, id seperti "../../rahasia" bisa membuka folder lain.
  if (!idSah(id)) throw new Error("Id modul tidak sah.");
  return join(FOLDER, id);
}

export async function bacaModul(id: string): Promise<Modul | null> {
  if (!idSah(id)) return null;
  try {
    return JSON.parse(await readFile(join(folderModul(id), "modul.json"), "utf8"));
  } catch {
    return null;
  }
}

export async function simpanModul(modul: Modul) {
  const folder = folderModul(modul.id);
  await mkdir(folder, { recursive: true });
  // Tulis ke file sementara dulu, supaya data lama tidak rusak kalau laptop mati di tengah jalan.
  const sementara = join(folder, `modul-${randomUUID()}.tmp`);
  await writeFile(sementara, JSON.stringify(modul, null, 2));
  await rename(sementara, join(folder, "modul.json"));
}

export async function semuaModul(): Promise<Modul[]> {
  const nama = await readdir(FOLDER).catch(() => [] as string[]);
  const isi = await Promise.all(nama.map(bacaModul));
  return isi
    .filter((m): m is Modul => m !== null)
    .sort((a, b) => b.dibuat.localeCompare(a.dibuat));
}

export async function modulTerbit(cari = "") {
  const kunci = cari.trim().toLowerCase();
  return (await semuaModul()).filter(
    (m) =>
      m.status === "terbit" &&
      `${m.judul} ${m.mataKuliah} ${m.pengajar}`.toLowerCase().includes(kunci),
  );
}

export async function hapusModul(id: string) {
  await rm(folderModul(id), { recursive: true, force: true });
}
