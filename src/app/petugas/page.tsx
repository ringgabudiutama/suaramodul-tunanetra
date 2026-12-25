import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FormUnggah } from "@/components/FormUnggah";
import { SegarkanOtomatis, TombolModul } from "@/components/TombolModul";
import { sedangDibaca } from "@/lib/baca";
import { LABEL_STATUS } from "@/lib/jenis";
import { semuaModul } from "@/lib/modul";
import { keluarkanPetugas, wajibPetugas } from "@/lib/petugas";

export const metadata: Metadata = { title: "Kelola modul" };

async function keluar() {
  "use server";
  await keluarkanPetugas();
  redirect("/");
}

export default async function Petugas() {
  await wajibPetugas();
  const modul = await semuaModul();
  return (
    <div className="wadah halaman">
      <h1>Kelola modul</h1>
      <div className="dua">
        <section aria-labelledby="unggah">
          <h2 id="unggah">Unggah modul baru</h2>
          <FormUnggah />
        </section>
        <section aria-labelledby="daftar">
          <h2 id="daftar">Modul yang ada</h2>
          {modul.length === 0 && <p>Belum ada modul. Unggah yang pertama lewat formulir di halaman ini.</p>}
          <ul className="kelola">
            {modul.map((m) => {
              // Kalau aplikasi sempat dimatikan di tengah proses, modulnya perlu dibaca ulang.
              const terputus = m.status === "diproses" && !sedangDibaca(m.id);
              return (
                <li key={m.id}>
                  <h3>{m.judul}</h3>
                  <p>{m.mataKuliah}, {m.pengajar}</p>
                  <p><strong>{terputus ? "Terhenti di tengah jalan" : LABEL_STATUS[m.status]}</strong>{m.status === "diproses" && m.progres && !terputus && `, ${m.progres.selesai} dari ${m.progres.total} halaman`}</p>
                  {m.pesan && <p>{m.pesan}</p>}
                  <div className="aksi">
                    {(m.status === "diperiksa" || m.status === "terbit") && <Link href={`/petugas/${m.id}`}>{m.status === "terbit" ? "Perbaiki teks" : "Periksa teks"}<span className="lompat-baca"> {m.judul}</span></Link>}
                    {m.status === "terbit" && <Link href={`/modul/${m.id}`}>Lihat<span className="lompat-baca"> {m.judul}</span></Link>}
                    <TombolModul id={m.id} judul={m.judul} bacaUlang={terputus || (m.status === "gagal" && Boolean(m.berkas))} />
                  </div>
                </li>
              );
            })}
          </ul>
          <SegarkanOtomatis aktif={modul.some((m) => sedangDibaca(m.id))} />
          <form action={keluar}><button className="tombol-teks">Keluar</button></form>
        </section>
      </div>
    </div>
  );
}
