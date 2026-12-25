import Image from "next/image";
import Link from "next/link";
import { CaraPakai } from "@/components/CaraPakai";
import { DaftarModul, FormCari, Ikon } from "@/components/Potongan";
import { Sorotan } from "@/components/Sorotan";
import { fotoTengah, keunggulan, langkah, situs, sorotan, tanyaJawab } from "@/isi/situs";
import { modulTerbit } from "@/lib/modul";

export const dynamic = "force-dynamic";

export default async function Beranda() {
  const terbaru = (await modulTerbit()).slice(0, 3);
  return (
    <>
      <Sorotan slide={sorotan}>
        <h1>Modul kuliah yang bisa didengar</h1>
        <p>{situs.nama} mengubah modul hasil scan menjadi teks yang rapi, supaya mahasiswa netra bisa membaca dan mendengarnya sendiri.</p>
        <FormCari />
        <p><Link href="/panduan">Baru pertama kali? Baca panduannya</Link></p>
      </Sorotan>

      <section className="bagian wadah" aria-labelledby="terbaru">
        <div className="kepala-bagian">
          <h2 id="terbaru">Modul terbaru</h2>
          <Link href="/modul">Lihat semua modul</Link>
        </div>
        {terbaru.length ? <DaftarModul modul={terbaru} /> : <p>Belum ada modul yang terbit.</p>}
      </section>

      <section className="bagian bagian-lembut" aria-labelledby="kenapa">
        <div className="wadah berdua">
          <div className="foto">
            <Image src={fotoTengah.gambar} alt={fotoTengah.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div>
            <h2 id="kenapa">Dibuat supaya bisa belajar mandiri</h2>
            <ul className="unggul">
              {keunggulan.map((k) => (
                <li key={k.judul}><Ikon nama={k.ikon} /><div><h3>{k.judul}</h3><p>{k.isi}</p></div></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bagian wadah" aria-labelledby="cara">
        <h2 id="cara">Cara memakainya</h2>
        <CaraPakai alur={[{ peran: "Mahasiswa", langkah: langkah.mahasiswa }, { peran: "Dosen dan relawan", langkah: langkah.pengajar }]} />
      </section>

      <section className="bagian bagian-lembut" aria-labelledby="tanya">
        <div className="wadah tanya-jawab">
          <h2 id="tanya">Pertanyaan umum</h2>
          <div>
            {tanyaJawab.map((t) => (
              <details className="tanya" key={t.tanya}><summary>{t.tanya}</summary><p>{t.jawab}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="bagian wadah" aria-labelledby="ajak">
        <div className="ajakan">
          <Image src="/gambar/braille.jpg" alt="" fill sizes="100vw" />
          <div>
            <h2 id="ajak">Punya modul hasil scan?</h2>
            <p>Unggah dan bantu periksa. Satu modul yang rapi bisa dipakai banyak angkatan.</p>
            <Link className="tombol" href="/petugas">Unggah modul</Link>
          </div>
        </div>
      </section>
    </>
  );
}
