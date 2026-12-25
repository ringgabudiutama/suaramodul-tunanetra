import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Panduan" };

export default function Panduan() {
  return (
    <div className="wadah halaman prosa">
      <h1>Panduan</h1>
      <nav aria-label="Isi panduan">
        <ul>
          <li><a href="#pembaca-layar">Membaca dengan pembaca layar</a></li>
          <li><a href="#dengar">Mendengarkan tanpa pembaca layar</a></li>
          <li><a href="#tampilan">Memperbesar huruf dan mengganti warna</a></li>
          <li><a href="#unggah">Mengunggah modul</a></li>
          <li><a href="#periksa">Memeriksa teks</a></li>
          <li><a href="#gambar">Menjelaskan gambar, tabel, dan rumus</a></li>
        </ul>
      </nav>

      <h2 id="pembaca-layar">Membaca dengan pembaca layar</h2>
      <p>Kamu tidak perlu menekan tombol Dengarkan. Isi modul sudah punya judul dan daftar yang dikenali pembaca layar.</p>
      <ul>
        <li><strong>NVDA di Windows:</strong> tekan <kbd>H</kbd> untuk pindah antarjudul, <kbd>L</kbd> untuk daftar, dan <kbd>Insert</kbd> + <kbd>F7</kbd> untuk melihat semua judul.</li>
        <li><strong>TalkBack di Android:</strong> pilih kontrol baca Judul, lalu usap ke bawah untuk pindah ke judul berikutnya.</li>
        <li><strong>VoiceOver di iPhone:</strong> putar rotor ke Judul, lalu usap ke bawah.</li>
      </ul>

      <h2 id="dengar">Mendengarkan tanpa pembaca layar</h2>
      <ol>
        <li>Buka modulnya, lalu tekan <strong>Dengarkan</strong> di bagian bawah halaman.</li>
        <li>Paragraf yang sedang dibaca diberi latar kuning.</li>
        <li>Pakai <strong>Mundur</strong> dan <strong>Maju</strong> untuk pindah paragraf. Kecepatannya juga bisa diatur.</li>
      </ol>
      <p>Suaranya berasal dari browser. Kalau pengucapannya aneh, coba buka lewat Microsoft Edge atau Google Chrome versi terbaru.</p>

      <h2 id="tampilan">Memperbesar huruf dan mengganti warna</h2>
      <p>Tekan <strong>Atur tampilan</strong> di bagian atas. Ada tiga ukuran huruf, dan pilihan warna kuning di atas hitam untuk mata yang mudah silau. Pilihanmu diingat di perangkat itu.</p>

      <h2 id="unggah">Mengunggah modul</h2>
      <ol>
        <li>Masuk lewat <Link href="/masuk">Untuk pengajar</Link> memakai kode petugas.</li>
        <li>Pilih PDF atau foto halaman modul, lalu isi judul dan nama pengajarnya.</li>
        <li>Tunggu komputer membacanya. Lamanya tergantung jumlah halaman.</li>
      </ol>
      <p>Unggah hanya modul buatan sendiri, atau yang sudah diizinkan pembuatnya. Hasil terbaik didapat dari scan yang lurus, terang, dan tidak terlipat.</p>

      <h2 id="periksa">Memeriksa teks</h2>
      <p>Komputer bisa salah baca, dan mahasiswa netra tidak bisa membandingkannya dengan kertas asli. Karena itu setiap halaman harus diperiksa orang.</p>
      <ul>
        <li>Bandingkan teks di kanan dengan gambar asli di kiri.</li>
        <li>Perhatikan kata yang ditandai, juga angka, nama orang, dan istilah asing.</li>
        <li>Pastikan judul bagian memakai jenis Judul atau Subjudul, supaya bisa dilompati.</li>
        <li>Centang halaman kalau sudah benar. Modul baru bisa terbit setelah semua halaman dicentang.</li>
      </ul>

      <h2 id="gambar">Menjelaskan gambar, tabel, dan rumus</h2>
      <p>Tambahkan bagian dengan jenis Penjelasan gambar atau tabel, lalu tulis apa yang penting untuk dipahami.</p>
      <ul>
        <li><strong>Gambar:</strong> sebutkan isinya, bukan hanya judulnya. Misalnya, "Grafik batang. Penjualan naik dari 20 di Januari menjadi 45 di Maret."</li>
        <li><strong>Tabel:</strong> sebutkan kolomnya dulu, lalu isi tiap baris.</li>
        <li><strong>Rumus:</strong> tulis seperti diucapkan. Misalnya, "x kuadrat ditambah dua x".</li>
      </ul>
    </div>
  );
}
