import "server-only";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createCanvas } from "@napi-rs/canvas";
import sharp from "sharp";
import { createWorker, type Worker } from "tesseract.js";
import type { Halaman } from "./jenis";
import { bacaModul, folderModul, simpanModul } from "./modul";
import { susunBlok, type Baris } from "./susun";

export const MAKS_HALAMAN = 40;
const LEBAR_GAMBAR = 1654; // setara scan A4 200 dpi
const paket = (nama: string) => join(process.cwd(), "node_modules", nama).replaceAll("\\", "/") + "/";

// Disimpan di globalThis supaya tetap ada walaupun Next memuat ulang kode.
const antre = globalThis as unknown as { sedangDibaca?: Set<string>; giliran?: Promise<unknown> };
antre.sedangDibaca ??= new Set();
antre.giliran ??= Promise.resolve();

export const sedangDibaca = (id: string) => antre.sedangDibaca!.has(id);

/** Masukkan modul ke antrean. Dikerjakan satu per satu supaya laptop tidak berat. */
export function mulaiBaca(id: string) {
  if (sedangDibaca(id)) return;
  antre.sedangDibaca!.add(id);
  antre.giliran = antre.giliran!
    .then(() => bacaBerkas(id))
    .catch(async (galat) => {
      console.error("Gagal membaca modul", id, galat);
      const modul = await bacaModul(id);
      if (!modul) return;
      const pesan = galat instanceof PesanJelas ? galat.message : "Berkas tidak bisa dibaca. Coba simpan ulang sebagai PDF, lalu unggah lagi.";
      await simpanModul({ ...modul, status: "gagal", pesan });
    })
    .finally(() => antre.sedangDibaca!.delete(id));
}

class PesanJelas extends Error {}

async function bacaBerkas(id: string) {
  const modul = await bacaModul(id);
  if (!modul?.berkas) return;
  const folder = folderModul(id);
  const isi = await readFile(join(folder, modul.berkas));

  let pembaca: Worker | undefined;
  // Pembaca gambar baru dinyalakan kalau memang ada halaman berupa scan.
  const bacaGambar = async (gambar: Buffer) => {
    pembaca ??= await createWorker(["ind", "eng"], 1, {
      langPath: join(process.cwd(), "data", "bahasa"),
      gzip: true,
      cacheMethod: "none",
    });
    return barisDariGambar(pembaca, gambar);
  };

  const halaman: Halaman[] = [];
  const catat = async (nomor: number, total: number, gambar: Buffer, baris: Baris[]) => {
    await writeFile(join(folder, `halaman-${nomor}.jpg`), await sharp(gambar).jpeg({ quality: 80 }).toBuffer());
    halaman.push({ nomor, sudahDiperiksa: false, blok: susunBlok(baris) });
    await simpanModul({ ...modul, progres: { selesai: nomor, total } });
  };

  try {
    if (modul.berkas.endsWith(".pdf")) {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      const tugas = pdfjs.getDocument({
        data: new Uint8Array(isi),
        wasmUrl: paket("pdfjs-dist/wasm"),
        cMapUrl: paket("pdfjs-dist/cmaps"),
        cMapPacked: true,
        standardFontDataUrl: paket("pdfjs-dist/standard_fonts"),
      });
      const dokumen = await tugas.promise.catch((galat: Error) => {
        if (galat.name === "PasswordException") throw new PesanJelas("PDF ini dikunci kata sandi. Buka kuncinya dulu, lalu unggah lagi.");
        throw galat;
      });
      if (dokumen.numPages > MAKS_HALAMAN) {
        throw new PesanJelas(`PDF ini ${dokumen.numPages} halaman. Pecah dulu, paling banyak ${MAKS_HALAMAN} halaman per berkas.`);
      }
      for (let nomor = 1; nomor <= dokumen.numPages; nomor++) {
        const lembar = await dokumen.getPage(nomor);
        const skala = LEBAR_GAMBAR / lembar.getViewport({ scale: 1 }).width;
        const ukuran = lembar.getViewport({ scale: skala });
        const kanvas = createCanvas(Math.round(ukuran.width), Math.round(ukuran.height));
        await lembar.render({
          canvas: kanvas as unknown as HTMLCanvasElement,
          canvasContext: kanvas.getContext("2d") as unknown as CanvasRenderingContext2D,
          viewport: ukuran,
        }).promise;
        const gambar = await sharp(kanvas.toBuffer("image/png")).grayscale().normalise().png().toBuffer();

        const teks = await lembar.getTextContent();
        const potongan = teks.items.flatMap((p) => ("str" in p && p.str.trim() ? [p] : []));
        const jumlahHuruf = potongan.reduce((n, p) => n + p.str.length, 0);
        // PDF dari Word sudah punya teks asli, jadi tidak perlu ditebak dari gambar.
        const baris =
          jumlahHuruf > 60
            ? barisDariPotongan(potongan.map((p) => ({ teks: p.str, x: p.transform[4], y: ukuran.height / skala - p.transform[5], lebar: p.width, tinggi: p.height || Math.abs(p.transform[3]) })))
            : await bacaGambar(gambar);
        await catat(nomor, dokumen.numPages, gambar, baris);
        lembar.cleanup();
      }
      await tugas.destroy();
    } else {
      // Foto dari HP: luruskan sesuai arah kamera, lalu perjelas.
      const gambar = await sharp(isi).rotate().resize({ width: 2200, withoutEnlargement: true }).grayscale().normalise().png().toBuffer();
      await catat(1, 1, gambar, await bacaGambar(gambar));
    }
  } finally {
    await pembaca?.terminate();
  }

  if (!halaman.some((h) => h.blok.length)) {
    throw new PesanJelas("Tidak ada tulisan yang terbaca. Coba scan ulang dengan cahaya lebih terang dan posisi lurus.");
  }
  await simpanModul({ ...modul, status: "diperiksa", halaman, progres: undefined, pesan: undefined });
}

async function barisDariGambar(pembaca: Worker, gambar: Buffer): Promise<Baris[]> {
  const { data } = await pembaca.recognize(gambar, {}, { blocks: true });
  return (data.blocks ?? [])
    .flatMap((b) => b.paragraphs)
    .flatMap((p) => p.lines)
    .filter((l) => l.confidence > 25)
    .map((l) => {
      const ukuran = l.rowAttributes as { rowHeight?: number; row_height?: number } | undefined;
      return {
        teks: l.text.trim(),
        kiri: l.bbox.x0,
        kanan: l.bbox.x1,
        // Garis dasar huruf lebih stabil daripada tepi kotaknya.
        atas: l.baseline?.y0 ?? l.bbox.y0,
        tinggi: ukuran?.rowHeight ?? ukuran?.row_height ?? l.bbox.y1 - l.bbox.y0,
        ragu: l.words.filter((k) => k.confidence < 75 && /[\p{L}\p{N}]{2}/u.test(k.text)).map((k) => k.text),
      };
    });
}

type Potongan = { teks: string; x: number; y: number; lebar: number; tinggi: number };

/** PDF menyimpan teks per potongan. Yang tingginya sejajar digabung menjadi satu baris. */
function barisDariPotongan(potongan: Potongan[]): Baris[] {
  const baris: Potongan[][] = [];
  for (const p of potongan) {
    const sama = baris.find((b) => Math.abs(b[0].y - p.y) < Math.max(b[0].tinggi, p.tinggi) * 0.5);
    if (sama) sama.push(p);
    else baris.push([p]);
  }
  return baris
    .sort((a, b) => a[0].y - b[0].y)
    .map((b) => {
      b.sort((a, c) => a.x - c.x);
      let teks = "";
      b.forEach((p, i) => {
        const celah = i ? p.x - (b[i - 1].x + b[i - 1].lebar) : 0;
        teks += (celah > p.tinggi * 0.15 && !teks.endsWith(" ") ? " " : "") + p.teks;
      });
      const akhir = b[b.length - 1];
      return {
        teks: teks.replace(/\s+/g, " ").trim(),
        kiri: b[0].x,
        kanan: akhir.x + akhir.lebar,
        atas: b[0].y,
        tinggi: Math.max(...b.map((p) => p.tinggi)),
        ragu: [],
      };
    });
}
