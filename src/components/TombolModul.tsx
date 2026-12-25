"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function TombolModul({ id, judul, bacaUlang }: { id: string; judul: string; bacaUlang: boolean }) {
  const router = useRouter();
  const [gagal, setGagal] = useState("");
  async function kirim(cara: "DELETE" | "POST") {
    if (cara === "DELETE" && !confirm(`Hapus "${judul}"? Modul yang dihapus tidak bisa dikembalikan.`)) return;
    const jawab = await fetch(`/api/modul/${id}`, { method: cara });
    if (jawab.ok) router.refresh();
    else setGagal("Tidak berhasil. Muat ulang halaman, lalu coba lagi.");
  }
  return (
    <>
      {bacaUlang && <button type="button" className="tombol-teks" onClick={() => kirim("POST")}>Baca ulang<span className="lompat-baca"> {judul}</span></button>}
      <button type="button" className="tombol-teks tombol-hapus" onClick={() => kirim("DELETE")}>Hapus<span className="lompat-baca"> {judul}</span></button>
      <span role="alert">{gagal}</span>
    </>
  );
}

/** Memperbarui daftar setiap 2 detik selama masih ada modul yang dibaca. */
export function SegarkanOtomatis({ aktif }: { aktif: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (!aktif) return;
    const waktu = setInterval(() => router.refresh(), 2000);
    return () => clearInterval(waktu);
  }, [aktif, router]);
  return <p role="status">{aktif ? "Komputer sedang membaca modul. Daftar ini diperbarui sendiri." : ""}</p>;
}
