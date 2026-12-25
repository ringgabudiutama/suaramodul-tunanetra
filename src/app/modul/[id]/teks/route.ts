import { bacaModul } from "@/lib/modul";

/** Unduh modul sebagai teks polos, bisa dibuka di HP mana pun tanpa internet. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const modul = await bacaModul((await params).id);
  if (modul?.status !== "terbit") return new Response("Modul tidak ditemukan.", { status: 404 });

  const isi = modul.halaman.map((h) => {
    const blok = h.blok.map((b) => {
      if (b.jenis === "daftar") return b.teks.split("\n").map((t) => `- ${t}`).join("\n");
      if (b.jenis === "gambar") return `Penjelasan gambar: ${b.teks}`;
      return b.teks;
    });
    return [`Halaman ${h.nomor}`, ...blok].join("\n\n");
  });
  const teks = [modul.judul, `${modul.mataKuliah}, ${modul.pengajar}`, modul.contoh ? "Modul contoh" : `Diperiksa oleh ${modul.pemeriksa}`, ...isi].join("\n\n");
  return new Response("\uFEFF" + teks.replaceAll("\n", "\r\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Disposition": `attachment; filename="${modul.id}.txt"` },
  });
}
