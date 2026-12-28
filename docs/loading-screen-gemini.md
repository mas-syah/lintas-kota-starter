# Membuat ilustrasi layar muat dengan Gemini

Gunakan Gemini untuk membuat gambar latar. Pasang judul, tips, dan status pemuatan lewat HTML agar teks mudah dibaca, bisa diterjemahkan, dan mengikuti proses muat game.

## Buat ilustrasi

1. Buka [Gemini](https://gemini.google.com/), masuk ke akun, dan gunakan fitur pembuatan gambar. Tempel prompt di bawah. Jika perlu acuan, unggah sketsa atau tangkapan layar game yang kamu berhak gunakan. [Panduan resmi Google](https://support.google.com/gemini/answer/14286560?hl=id)
2. Cek hasilnya. Periksa bentuk kendaraan, marka, arah jalan, dan apakah objek utama tetap tampak saat gambar dipotong. Minta Gemini memperbaiki satu hal per revisi.
3. Unduh ukuran penuh. Buat versi lanskap dan potret jika pemotongan otomatis menghilangkan bagian penting. Misalnya, ekspor versi lanskap 1280 × 720 dan potret 720 × 1280 sebagai WebP. Target awal sekitar 150 KB per gambar, lalu sesuaikan jika kualitas turun atau gambar terasa lambat di HP.

## Prompt siap pakai

```text
Buat satu ilustrasi latar loading screen untuk game arcade berkendara
dengan rute fiktif [nama rute]. Gaya ilustrasi kartun 3D orisinal.
Tampilkan [kendaraan pemain] dengan sudut kamera rendah dari belakang,
melaju di [ciri jalan dan lingkungan] saat [cuaca dan waktu].
Gunakan warna yang kontras dan siluet kendaraan yang jelas. Tempatkan
kendaraan dan objek utama dekat tengah agar aman saat gambar dipotong.
Sisakan ruang tenang di bawah untuk status muat dan tips. Ilustrasi
lanskap rasio 16:9. Tanpa teks, logo, merek, atau elemen antarmuka.
```

Untuk versi potret, minta Gemini menyusun ulang adegan yang sama dalam rasio 9:16 dan mempertahankan bentuk serta warna kendaraan. Periksa ruang kosong untuk teks di hasil baru.

## Pasang di game

- Simpan hasil ekspor di folder aset game. Gunakan satu gambar ringan dengan warna latar cadangan. Jika membuat dua versi, pilih potret atau lanskap dengan elemen HTML `picture`.
- Munculkan layar muat sebelum mengunduh peta atau menyiapkan adegan. Beri pesan status selama proses berjalan. Pakai indikator tanpa angka jika jumlah pekerjaan yang sudah selesai belum bisa diukur.
- Tutup layar saat level siap dimainkan. Jika aset penting gagal dimuat, tampilkan pesan dan tombol coba lagi. Kegagalan unduh ilustrasi cukup memakai warna cadangan.
- Coba di HP potret, lanskap, dan koneksi lambat. Pastikan teks tetap terbaca dan game berjalan walau gambar gagal dimuat. Catat sumber gambar acuan serta periksa hak pakainya sebelum rilis.

Panduan ini untuk proyek lanjutan. Demo Lintas Kota Starter tetap berjalan tanpa akun Gemini atau aset layar muat.
