# 12 teknik grafis untuk game berkendara 3D

Panduan ini untuk tahap pengembangan berikutnya setelah starter Canvas. Pakai satu ruas uji dengan aspal, kendaraan, pohon, dan genangan supaya perubahan mudah dibandingkan. Implementasi di bawah ini adalah arahan desain untuk Three.js.

| No. | Teknik | Cara menerapkan | Alternatif hemat |
| --- | --- | --- | --- |
| 1 | **Procedural noise** | Campur pola acak halus dan kasar untuk variasi warna aspal dan tanah. Jaga kontras supaya marka tetap terbaca. | Buat pola sekali dan simpan sebagai tekstur kecil. |
| 2 | **Normal mapping** | Pakai peta normal pada aspal, ban, dan dinding agar retakan terlihat saat terkena cahaya miring. | Batasi ke permukaan yang paling sering dekat kamera. |
| 3 | **Roughness map** | Atur aspal kering lebih kasar daripada genangan dan logam poles. Pisahkan variasi kilap dari warna dasar. | Gunakan satu nilai roughness per material. |
| 4 | **Ambient occlusion (AO)** | Gelapkan kolong kendaraan dan sambungan bangunan untuk memberi kedalaman. | Simpan AO di tekstur atau warna vertex. |
| 5 | **Soft directional shadows** | Pakai satu sumber cahaya matahari dan batasi area bayangan dinamis di sekitar pemain. | Pakai bayangan elips di bawah kendaraan dan bayangan statis untuk lingkungan. |
| 6 | **Subsurface scattering (SSS)** | Buat daun dan kain tipis tampak sedikit bercahaya saat disinari dari belakang. | Pakai warna tembus cahaya sederhana pada daun, tanpa simulasi hamburan penuh. |
| 7 | **Planar reflection** | Render pantulan dari kamera cermin untuk permukaan datar seperti kolam atau genangan besar. | Pakai pantulan lingkungan atau kilau material. Jika perlu pantulan nyata, turunkan resolusi dan batasi jumlah permukaannya. |
| 8 | **Water caustics** | Gerakkan pola cahaya di dasar air jernih. Efek paling terbaca saat dasar air masih terlihat. | Pakai tekstur bergerak dan abaikan efek ini untuk banjir keruh. |
| 9 | **Fresnel rim light** | Buat kilau tipis pada tepi kendaraan saat dilihat dari sudut miring. Pakai intensitas rendah agar bentuk tetap jelas. | Batasi ke kendaraan pemain atau pakai pantulan material yang sudah ada. |
| 10 | **Volumetric fog** | Tambahkan kabut yang menangkap cahaya di kejauhan untuk memperjelas kedalaman. Atur jarak pandang agar rintangan tetap terlihat. | Pakai kabut berdasarkan jarak dengan warna hangat ke arah matahari. |
| 11 | **Emissive bloom** | Biarkan lampu rem dan lampu jalan memendar. Batasi ambang kecerahan supaya marka dan UI tetap terbaca. | Pakai halo kecil pada lampu penting tanpa pemrosesan seluruh layar. |
| 12 | **ACES Filmic tone mapping** | Atur exposure sambil membandingkan siang, senja, dan hujan. Periksa detail area gelap dan sorotan lampu. | Mulai dari setelan tetap dan pakai satu metode tone mapping untuk seluruh adegan. |

## Urutan penerapan

1. **Material dan cahaya.** Mulai dari noise, normal, roughness, AO, dan bayangan. Ambil tangkapan layar dari kamera yang sama sebelum dan sesudah.
2. **Keterbacaan.** Atur exposure, kabut, dan kilau tepi. Coba melihat marka, kendaraan, serta bonus pada siang, senja, dan hujan.
3. **Efek khusus.** Tambahkan pantulan dan efek air hanya di tempat yang membutuhkannya. Coba pendar lampu dan cahaya dari balik daun pada adegan uji.
4. **Mode HP.** Pada mode **Enteng**, mulai dengan warna material sederhana, AO statis dan kabut jarak. Pada **Hemat**, tambahkan peta normal dan bayangan dekat pemain. Pada **Apik**, coba pantulan, bloom, dan kabut yang lebih kompleks satu per satu. Bandingkan FPS dan lonjakan waktu per frame di HP yang sama sebelum mengaktifkan efek sebagai bawaan.

Referensi ide awal dari [@ali.builds.things](https://www.instagram.com/p/DhVKMwOzeMP/). Contoh penerapannya disesuaikan untuk game berkendara.
