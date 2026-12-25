# Panduan belajar

Baca urut, supaya kamu bisa menjelaskan proyek ini sendiri.

| Urutan | File | Yang dipelajari |
| --- | --- | --- |
| 1 | `src/isi/situs.ts` | Ubah satu judul, lihat hasilnya langsung di browser |
| 2 | `src/app/page.tsx` | Cara halaman depan disusun |
| 3 | `src/components/Sorotan.tsx` | Gambar berganti dan tombol hentinya |
| 4 | `src/components/PemutarSuara.tsx` | Membacakan teks lewat browser |
| 5 | `src/lib/susun.ts` | Menebak mana judul dan mana paragraf |
| 6 | `src/lib/baca.ts` | Alur dari PDF sampai menjadi teks |
| 7 | `src/lib/petugas.ts` | Menjaga supaya tidak semua orang bisa mengunggah |

## Pertanyaan yang mungkin muncul

1. Kenapa tulisan di halaman depan tidak ikut berganti bersama gambarnya?
2. Kenapa setiap halaman wajib diperiksa orang?
3. Kenapa jenis berkas dicek dari isinya, bukan dari namanya?
4. Apa bedanya PDF hasil scan dengan PDF dari Word? *(Lihat `jumlahHuruf` di `baca.ts`.)*

## Latihan

- **Mudah:** tambahkan slide kelima dengan fotomu sendiri.
- **Mudah:** tambahkan pilihan warna ketiga, misalnya putih di atas biru tua.
- **Sedang:** ingat paragraf terakhir yang didengar, supaya bisa dilanjutkan besok.
- **Sedang:** tambahkan tombol "Laporkan kesalahan" di halaman baca.
- **Sulit:** pindahkan penyimpanan di `modul.ts` ke PostgreSQL.
