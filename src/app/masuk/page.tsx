import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adalahPetugas, catatGagal, kodeBenar, masukkanPetugas, terlaluSering } from "@/lib/petugas";

export const metadata: Metadata = { title: "Untuk pengajar" };

const PESAN: Record<string, string> = {
  salah: "Kodenya salah. Periksa lagi angkanya.",
  tunggu: "Terlalu banyak percobaan. Tunggu 10 menit, lalu coba lagi.",
};

async function masuk(data: FormData) {
  "use server";
  if (terlaluSering()) redirect("/masuk?pesan=tunggu");
  if (!kodeBenar(String(data.get("kode") ?? ""))) {
    catatGagal();
    redirect("/masuk?pesan=salah");
  }
  await masukkanPetugas();
  redirect("/petugas");
}

export default async function Masuk({ searchParams }: { searchParams: Promise<{ pesan?: string }> }) {
  if (await adalahPetugas()) redirect("/petugas");
  const pesan = PESAN[(await searchParams).pesan ?? ""];
  return (
    <div className="wadah halaman sempit">
      <h1>Untuk pengajar dan relawan</h1>
      <p>Halaman ini untuk mengunggah dan memeriksa modul. Kalau hanya ingin membaca, tidak perlu masuk.</p>
      {pesan && <p className="pesan pesan-gagal" role="alert">{pesan}</p>}
      <form action={masuk}>
        <div className="isian">
          <label htmlFor="kode">Kode petugas</label>
          <small id="bantu-kode">Minta kodenya ke pengelola situs ini.</small>
          <input id="kode" name="kode" type="password" inputMode="numeric" autoComplete="off" required aria-describedby="bantu-kode" />
        </div>
        <button className="tombol">Masuk</button>
      </form>
    </div>
  );
}
