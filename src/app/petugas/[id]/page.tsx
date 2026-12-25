import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorHalaman } from "@/components/EditorHalaman";
import { bacaModul } from "@/lib/modul";
import { wajibPetugas } from "@/lib/petugas";

export const metadata: Metadata = { title: "Periksa teks" };

export default async function Periksa({ params }: { params: Promise<{ id: string }> }) {
  await wajibPetugas();
  const modul = await bacaModul((await params).id);
  if (!modul?.halaman.length) notFound();
  return (
    <div className="wadah halaman">
      <p className="jejak"><Link href="/petugas">Kembali ke daftar</Link></p>
      <h1>Periksa: {modul.judul}</h1>
      <EditorHalaman modul={modul} adaGambar={Boolean(modul.berkas)} />
    </div>
  );
}
