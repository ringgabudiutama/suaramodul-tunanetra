import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const KUKI = "petugas";
const LAMA = 60 * 60 * 12; // 12 jam

function rahasia(nama: "KODE_PETUGAS" | "RAHASIA_SESI") {
  const isi = process.env[nama];
  // Sengaja tidak ada nilai cadangan. Kode bawaan yang diketahui semua orang sama saja tanpa kunci.
  if (!isi) throw new Error(`${nama} belum ada. Jalankan: npm run kode`);
  return isi;
}

const sidik = (teks: string) => createHash("sha256").update(teks).digest();
const tanda = (batas: string) => createHmac("sha256", rahasia("RAHASIA_SESI")).update(batas).digest("hex");

export const kodeBenar = (kode: string) => timingSafeEqual(sidik(kode.trim()), sidik(rahasia("KODE_PETUGAS")));

export async function masukkanPetugas() {
  const batas = String(Date.now() + LAMA * 1000);
  (await cookies()).set(KUKI, `${batas}.${tanda(batas)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production" && process.env.TANPA_HTTPS !== "1",
    maxAge: LAMA,
    path: "/",
  });
}

export async function keluarkanPetugas() {
  (await cookies()).delete(KUKI);
}

export async function adalahPetugas() {
  const [batas, cap] = ((await cookies()).get(KUKI)?.value ?? "").split(".");
  if (!batas || !cap || Number(batas) < Date.now()) return false;
  return timingSafeEqual(sidik(cap), sidik(tanda(batas)));
}

export async function wajibPetugas() {
  if (!(await adalahPetugas())) redirect("/masuk");
}

// Batasi tebakan: 8 kali gagal, tunggu 10 menit.
const tebakan = globalThis as unknown as { gagalMasuk?: number[] };
export function terlaluSering() {
  tebakan.gagalMasuk = (tebakan.gagalMasuk ?? []).filter((t) => t > Date.now() - 10 * 60 * 1000);
  return tebakan.gagalMasuk.length >= 8;
}
export const catatGagal = () => (tebakan.gagalMasuk ??= []).push(Date.now());
