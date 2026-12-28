# Lintas Kota Starter

Blueprint untuk membuat game perjalanan seperti Tuwek Nang Dalan. Contohnya memakai rute fiktif tiga lajur, kendaraan penghalang, bonus waktu, dan garis finis. Grafik digambar dengan Canvas dan bisa diganti dengan Three.js saat prototipe membutuhkan dunia 3D.

## Preview demo

![Tangkapan layar Lintas Kota saat berkendara di rute Terminal Pagi menuju Kebun Kota](docs/preview.png)

Untuk mengembangkan visual demo Canvas menjadi dunia 3D, ikuti [panduan 12 teknik grafis](docs/grafis-3d.md).

Lihat juga [cara membuat ilustrasi layar muat dengan Gemini](docs/loading-screen-gemini.md), lengkap dengan contoh prompt.

## Jalankan demo

Butuh Node.js 18 atau lebih baru. Jalankan dari folder ini, lalu buka http://127.0.0.1:4187/ di browser.

```sh
node serve.mjs
```

Tekan **Mulai**. Geser lajur dengan panah keyboard atau tombol di layar. Kotak merah mengurangi 4 detik dan kotak kuning menambah 2 detik.

## Buat rute pertama

1. Ganti nama, jarak, batas waktu, dan kecepatan di `route.mjs`.
2. Susun objek berdasarkan `at` dari kecil ke besar. Pakai meter, dengan posisi lebih dari 0 dan maksimal sepanjang rute. Lajur `0` di kiri, `1` di tengah, dan `2` di kanan. Pilih `traffic` atau `bonus`.
3. Selesaikan satu perjalanan. Coba juga sengaja tertabrak dan kehabisan waktu. Cek apakah rute masih bisa diselesaikan tanpa bonus.
4. Ganti warna serta bentuk di `game.js`, dan ubah tulisan di `index.html`. Sebelum menambah rute, pastikan rute pertama enak dimainkan di HP.

| Berkas | Tugas |
| --- | --- |
| `route.mjs` | Data rute dan posisi objek |
| `rules.mjs` | Gerak, tabrakan, bonus, dan hasil perjalanan |
| `game.js` | Gambar Canvas, masukan pemain, dan tampilan status |
| `index.html` dan `style.css` | Tampilan dan tombol |
| `serve.mjs` | Server lokal tanpa paket tambahan |

## Kembangkan dari sini

- **Peta dan 3D.** Ganti fungsi gambar dengan Three.js, simpan jalur sebagai garis tengah, lalu tempatkan objek memakai jarak sepanjang garis dan jarak ke samping. Mulai dengan satu koridor. Jika memakai data atau aset pihak ketiga, simpan sumber dan atribusinya sebelum membagikan proyek.
- **Beberapa rute.** Jadikan tiap rute berkas berbeda dengan ID yang tetap. Muat rute saat dipilih. Buat titik start sebagai jarak di sepanjang jalur.
- **Cuaca dan rintangan.** Tambahkan satu jenis terlebih dahulu dan beri petunjuk visual sebelum rintangan. Pastikan perubahan punya dampak yang bisa dipahami pemain.
- **Papan skor dan Mabar.** Pisahkan sebagai layanan server setelah versi solo stabil. Lakukan validasi skor di server dan buat data permainan bisa disinkronkan. Paket awal ini tidak membawa layanan produksi atau konfigurasi akun.
- **Hosting.** Situs statis hanya memerlukan `index.html`, `style.css`, `game.js`, `route.mjs`, dan `rules.mjs`. Semua tautan modul memakai jalur relatif, sehingga cocok untuk subfolder proyek.

Kode dan contoh visual ditulis khusus untuk starter ini. Kode starter tersedia dengan [lisensi MIT](LICENSE).
