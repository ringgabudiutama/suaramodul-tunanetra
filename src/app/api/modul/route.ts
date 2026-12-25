import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { mulaiBaca } from "@/lib/baca";
import { folderModul, simpanModul } from "@/lib/modul";
import { adalahPetugas } from "@/lib/petugas";

const MAKS = 30 * 1024 * 1024;
const tolak = (pesan: string, status = 400) => Response.json({ pesan }, { status });

/** Kenali jenis berkas dari isinya, bukan dari namanya. Nama berkas bisa dipalsukan. */
function jenisBerkas(isi: Buffer) {
  if (isi.subarray(0, 1024).includes("%PDF-")) return "asli.pdf";
  if (isi.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "asli.jpg";
  if (isi.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "asli.png";
  return null;
}

export async function POST(permintaan: Request) {
  if (!(await adalahPetugas())) return tolak("Masuk dulu sebagai petugas.", 401);
  if (Number(permintaan.headers.get("content-length") ?? 0) > MAKS + 100_000) return tolak("Berkasnya lebih dari 30 MB. Kecilkan dulu, atau pecah per bab.");

  const data = await permintaan.formData().catch(() => null);
  const berkas = data?.get("berkas");
  const tulisan = (nama: string, maks: number) => String(data?.get(nama) ?? "").trim().slice(0, maks);
  const judul = tulisan("judul", 150), mataKuliah = tulisan("mataKuliah", 100), pengajar = tulisan("pengajar", 100);
  if (!(berkas instanceof File) || !judul || !mataKuliah || !pengajar) return tolak("Lengkapi berkas, judul, mata kuliah, dan nama pengajar.");
  if (data?.get("izin") !== "on") return tolak("Centang dulu pernyataan izinnya.");
  if (berkas.size > MAKS) return tolak("Berkasnya lebih dari 30 MB. Kecilkan dulu, atau pecah per bab.");

  const isi = Buffer.from(await berkas.arrayBuffer());
  const nama = jenisBerkas(isi);
  if (!nama) return tolak("Berkas ini bukan PDF, JPG, atau PNG.");

  const awalan = judul.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "modul";
  const id = `${awalan}-${randomBytes(4).toString("hex")}`;
  await mkdir(folderModul(id), { recursive: true });
  await writeFile(join(folderModul(id), nama), isi);
  await simpanModul({ id, judul, mataKuliah, pengajar, status: "diproses", dibuat: new Date().toISOString(), berkas: nama, halaman: [] });
  mulaiBaca(id);
  return Response.json({ id, pesan: "Berkas diterima. Komputer sedang membacanya." });
}
