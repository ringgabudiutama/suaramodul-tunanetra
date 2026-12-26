# SuaraModul

Modul kuliah yang bisa dibaca dan didengar mahasiswa netra.

Banyak modul hanya berupa hasil scan, jadi pembaca layar tidak bisa membacanya. SuaraModul mengubah scan menjadi teks yang rapi, meminta orang memeriksanya, lalu menerbitkannya.

## Cara menjalankan

Butuh [Node.js](https://nodejs.org) versi 22.13 ke atas (pilih yang LTS).

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Kode petugas muncul di terminal, dan bisa dilihat lagi dengan `npm run kode`.

## Coba dulu

1. Buka modul **Pengantar Basis Data**, lalu tekan **Dengarkan**.
2. Klik **Untuk pengajar**, lalu masuk dengan kode petugas.
3. Unggah `contoh/modul-contoh-scan.pdf`, periksa teksnya, lalu terbitkan.

## Mengganti gambar dan tulisan depan

- **Gambar berganti:** timpa `public/gambar/slide-1.jpg` sampai `slide-4.jpg`. Ukuran yang pas 1920 x 1080 piksel, dengan orangnya di sisi kanan, karena sisi kiri tertutup tulisan.
- **Gambar tengah:** timpa `public/gambar/belajar.jpg`.
- **Tulisan, nama situs, dan pertanyaan umum:** ubah `src/isi/situs.ts`. Setiap gambar punya `alt`, yaitu penjelasan yang dibacakan ke pengunjung netra. Sesuaikan dengan foto barumu.
- **Warna:** ubah bagian paling atas `src/app/globals.css`.

Foto orang yang terpasang sekarang (`slide-1`, `slide-2`, dan `belajar`) belum jelas izinnya. Ganti sebelum situs ini dipasang online atau dipakai lomba. Minta juga izin orang yang ada di dalam foto.

## Susunan kode

| Letak | Isi |
| --- | --- |
| `src/isi/situs.ts` | Semua tulisan dan gambar halaman depan |
| `src/app/` | Halaman dan API |
| `src/components/` | Gambar berganti, pemutar suara, formulir, dan editor |
| `src/lib/baca.ts` | Mengubah PDF atau foto menjadi baris teks |
| `src/lib/susun.ts` | Menyusun baris menjadi judul, paragraf, dan daftar |
| `src/lib/modul.ts` | Menyimpan modul (saat ini di folder `data/`) |
| `src/lib/petugas.ts` | Kode masuk petugas |

## Batasan versi ini

- Rumus, tulisan tangan, dan isi tabel harus ditulis sendiri oleh pemeriksa.
- Suara berasal dari browser, jadi kualitasnya berbeda di tiap perangkat.
- Data disimpan di folder `data/`, cocok untuk dicoba di laptop. Sebelum dipasang online di Vercel, pindahkan ke database dan penyimpanan berkas.
- Belum diuji oleh pengguna netra. Pemeriksaan aksesibilitas otomatis tidak bisa menggantikan itu.

## Catatan pengerjaan

Versi awal dibuat dengan bantuan AI (Claude). Memakai Next.js, Tesseract.js, PDF.js, huruf Poppins untuk tampilan, dan Atkinson Hyperlegible dari Braille Institute untuk isi modul.
