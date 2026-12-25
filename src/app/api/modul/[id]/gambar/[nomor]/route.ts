import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { folderModul, idSah } from "@/lib/modul";
import { adalahPetugas } from "@/lib/petugas";

/** Gambar scan asli hanya untuk petugas. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string; nomor: string }> }) {
  const { id, nomor } = await params;
  if (!(await adalahPetugas()) || !idSah(id) || !/^\d{1,3}$/.test(nomor)) return new Response(null, { status: 404 });
  const isi = await readFile(join(folderModul(id), `halaman-${nomor}.jpg`)).catch(() => null);
  if (!isi) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(isi), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=3600" } });
}
