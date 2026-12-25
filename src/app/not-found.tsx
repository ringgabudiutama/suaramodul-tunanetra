import Link from "next/link";

export default function TidakAda() {
  return (
    <div className="wadah halaman sempit">
      <h1>Halaman tidak ditemukan</h1>
      <p>Mungkin modulnya sudah dihapus atau alamatnya salah ketik.</p>
      <Link className="tombol" href="/modul">Cari modul</Link>
    </div>
  );
}
