import type { Metadata } from "next";
import { DaftarModul, FormCari } from "@/components/Potongan";
import { modulTerbit } from "@/lib/modul";

export const metadata: Metadata = { title: "Cari modul" };

export default async function CariModul({ searchParams }: { searchParams: Promise<{ cari?: string | string[] }> }) {
  const nilai = (await searchParams).cari;
  const cari = (Array.isArray(nilai) ? nilai[0] : nilai) ?? "";
  const modul = await modulTerbit(cari);
  return (
    <div className="wadah halaman">
      <h1>{cari ? `Hasil pencarian "${cari}"` : "Semua modul"}</h1>
      <FormCari nilai={cari} />
      <p>{modul.length ? `${modul.length} modul ditemukan.` : "Tidak ada modul yang cocok. Coba kata yang lebih pendek, misalnya nama mata kuliahnya."}</p>
      {modul.length > 0 && <DaftarModul modul={modul} tingkat="h2" />}
    </div>
  );
}
