// Menyiapkan kebutuhan pertama kali: kode petugas, data bahasa, dan modul contoh.
// Aman dijalankan berulang kali, karena yang sudah ada tidak ditimpa.
import { randomBytes, randomInt } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const akar = join(dirname(fileURLToPath(import.meta.url)), "..");
const env = join(akar, ".env.local");

const [besar, kecil] = process.versions.node.split(".").map(Number);
if (besar < 22 || (besar === 22 && kecil < 13)) {
  console.error(`\nNode.js kamu versi ${process.versions.node}. Pasang versi LTS terbaru dari https://nodejs.org lalu ulangi.\n`);
  process.exit(1);
}

if (!existsSync(env)) {
  const kode = String(randomInt(10_000_000, 100_000_000));
  writeFileSync(env, `KODE_PETUGAS=${kode}\nRAHASIA_SESI=${randomBytes(32).toString("hex")}\n`);
}

const bahasa = join(akar, "data", "bahasa");
mkdirSync(bahasa, { recursive: true });
for (const b of ["ind", "eng"]) {
  const tujuan = join(bahasa, `${b}.traineddata.gz`);
  const asal = join(akar, "node_modules", "@tesseract.js-data", b, "4.0.0_best_int", `${b}.traineddata.gz`);
  if (!existsSync(tujuan) && existsSync(asal)) copyFileSync(asal, tujuan);
}

const contoh = join(akar, "data", "modul", "contoh-basis-data");
// Penanda ini membuat modul contoh tidak muncul lagi setelah kamu hapus.
const penanda = join(akar, "data", "contoh-sudah-dipasang");
if (!existsSync(penanda)) {
  mkdirSync(contoh, { recursive: true });
  copyFileSync(join(akar, "contoh", "modul-contoh.json"), join(contoh, "modul.json"));
  writeFileSync(penanda, "");
}

const kode = readFileSync(env, "utf8").match(/^KODE_PETUGAS=(.+)$/m)?.[1]?.trim();
console.log(`\n  Kode petugas (untuk mengunggah dan memeriksa modul): ${kode}\n`);
