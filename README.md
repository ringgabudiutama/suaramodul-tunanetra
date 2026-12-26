# SuaraModul

![SuaraModul](docs/gambar/sampul.jpg)

Banyak modul kuliah hanya berupa hasil scan, jadi pembaca layar tidak bisa membacanya. SuaraModul mengubahnya menjadi teks rapi yang bisa dibaca dan didengarkan mahasiswa tunanetra.

| | |
| --- | --- |
| **Peran** | Full-stack dan UI/UX |
| **Teknologi** | Next.js, TypeScript, Tesseract OCR, PDF.js |
| **Tahun** | 2026 |

## Cara kerjanya

1. Pengajar mengunggah PDF atau foto modul.
2. SuaraModul membaca teksnya, lalu menyusunnya menjadi judul, paragraf, dan daftar.
3. Pengajar memeriksa dan membetulkan hasilnya sebelum terbit.
4. Mahasiswa membaca atau mendengarkan modul, paragraf demi paragraf.

Tampilannya disiapkan untuk pembaca layar, huruf besar, dan pilihan warna.

## Menjalankan di laptop

Butuh Node.js 22.13 ke atas.

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Kode petugas muncul di terminal. Coba unggah `contoh/modul-contoh-scan.pdf`.

## Batas versi ini

- Rumus, tulisan tangan, dan isi tabel masih harus ditulis sendiri oleh pemeriksa.
- Belum diuji langsung oleh pengguna tunanetra.
- Versi awal dibuat dengan bantuan AI (Claude).

Susunan kode dan cara mengganti isinya ada di [docs/PANDUAN.md](docs/PANDUAN.md).

## Pembuat

Ringga Budi Utama, mahasiswa D-IV Teknik Informatika Politeknik Negeri Malang.
[Portofolio](https://ringgabudiutama.vercel.app) | [LinkedIn](https://www.linkedin.com/in/ringgabudiutama) | [Email](mailto:ringgabudiutama819@gmail.com)
