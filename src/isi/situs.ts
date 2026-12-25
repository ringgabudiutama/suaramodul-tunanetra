/**
 * Semua tulisan dan gambar halaman depan ada di sini.
 * Mau ganti nama, gambar, atau pertanyaan? Cukup ubah file ini.
 */
export const situs = {
  nama: "SuaraModul",
  keterangan: "Modul kuliah yang bisa dibaca dan didengar mahasiswa netra.",
  // Isi kalau sudah ada. Selama kosong, bagian kontak tidak ditampilkan.
  email: "",
};

/**
 * Gambar yang berganti di halaman depan. Simpan fotonya di folder public/gambar.
 * "alt" wajib diisi: itu yang dibacakan ke pengunjung netra. Jelaskan apa yang terlihat.
 */
export const sorotan = [
  { gambar: "/gambar/slide-1.jpg", alt: "Seorang guru mendampingi murid berkursi roda belajar bersama temannya.", judul: "Semua orang berhak belajar" },
  { gambar: "/gambar/slide-2.jpg", alt: "Dua anak saling tos di taman, salah satunya memakai kursi roda.", judul: "Maju bareng, tanpa ada yang tertinggal" },
  { gambar: "/gambar/slide-3.jpg", alt: "Headphone tergeletak di atas buku yang terbuka.", judul: "Modul yang bisa didengar" },
  { gambar: "/gambar/slide-4.jpg", alt: "Tongkat putih di atas ubin pemandu kuning.", judul: "Belajar tanpa menunggu dibacakan" },
];

/** Gambar di sebelah daftar keunggulan. */
export const fotoTengah = { gambar: "/gambar/belajar.jpg", alt: "Seorang guru membacakan buku bergambar untuk sekelompok anak." };

export const keunggulan = [
  { ikon: "suara", judul: "Tinggal tekan Dengarkan", isi: "Dibacakan per paragraf, bisa diulang, dilompati, atau dipercepat." },
  { ikon: "layar", judul: "Cocok dengan pembaca layar", isi: "Judul dan daftar tersusun rapi, jadi mudah dilompati lewat NVDA atau TalkBack." },
  { ikon: "huruf", judul: "Nyaman untuk mata lelah", isi: "Huruf bisa diperbesar, warnanya bisa diganti menjadi kuning di atas hitam." },
  { ikon: "bebas", judul: "Tanpa akun, tanpa biaya", isi: "Buka situsnya, cari modulnya, lalu langsung baca atau dengar." },
] as const;

export const langkah = {
  mahasiswa: [
    { judul: "Cari modulnya", isi: "Ketik judul, mata kuliah, atau nama dosen. Tidak perlu membuat akun." },
    { judul: "Baca dengan caramu", isi: "Pakai pembaca layar, perbesar huruf, atau tekan tombol Dengarkan." },
    { judul: "Lompat ke bagian yang dicari", isi: "Setiap modul punya daftar isi, jadi tidak harus mendengar dari awal." },
  ],
  pengajar: [
    { judul: "Unggah hasil scan", isi: "PDF atau foto halaman modul. Komputer membacanya menjadi teks." },
    { judul: "Periksa teksnya", isi: "Gambar asli dan teksnya tampil berdampingan. Betulkan yang salah baca." },
    { judul: "Terbitkan", isi: "Modul langsung bisa dibuka mahasiswa setelah semua halaman diperiksa." },
  ],
};

export const tanyaJawab = [
  { tanya: "Apakah saya harus membuat akun untuk membaca?", jawab: "Tidak. Semua modul yang sudah terbit bisa langsung dibuka." },
  { tanya: "Saya sudah memakai pembaca layar. Apakah tombol Dengarkan tetap perlu?", jawab: "Tidak perlu. Isi modul sudah tersusun dengan judul dan daftar, jadi pembaca layarmu bisa langsung membacanya." },
  { tanya: "Apakah teksnya pasti benar?", jawab: "Setiap halaman harus diperiksa orang sebelum terbit, dan nama pemeriksanya ditulis di modul. Kalau menemukan kesalahan, beri tahu dosenmu." },
  { tanya: "Bagaimana dengan rumus dan tulisan tangan?", jawab: "Komputer sering salah membacanya. Pemeriksa perlu menuliskannya sendiri, misalnya \"x kuadrat ditambah dua\"." },
  { tanya: "Modul apa yang boleh diunggah?", jawab: "Modul buatan sendiri, atau yang sudah diizinkan pembuatnya." },
];
