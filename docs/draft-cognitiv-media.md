# DRAF — halaman klien: Cognitiv Media

> Dokumen kerja untuk direview. Belum jadi halaman.
> Bagian bertanda `[?]` adalah yang belum gua punya datanya.

---

```yaml
---
title: "Cognitiv Media"
sector: "Media & Advertising"
location: "Indonesia"
role: "Lead Engineer · Founder (AdMeasurement, UrbanCounting)"
period: "[?] perlu diisi"
stats:
  - value: "15"
    label: "titik pengukuran aktif"
  - value: "90–98%"
    label: "akurasi deteksi"
  - value: "3"
    label: "sistem berjalan"
systems:
  - name: "AdTech Revenue Sharing"
    replaces: "Rekap bagi hasil manual di Excel"
    duration: "6 bulan"
    role: "Lead Engineer"
  - name: "AdMeasurement"
    replaces: "Penyedia pengukuran OOH yang mahal"
    duration: "8 bulan"
    role: "Founder"
  - name: "UrbanCounting"
    replaces: "Presentasi data trafik berbentuk lembaran"
    duration: "1 bulan"
    role: "Founder"
---
```

---

# Cognitiv Media

**Media & Advertising · Indonesia**
Peran: Lead Engineer · Founder (AdMeasurement, UrbanCounting)

> **15** titik pengukuran aktif · akurasi **90–98%** · tiga sistem berjalan

---

## Klien, sekaligus pelanggan

Ada dua hubungan yang berjalan bersamaan di sini — dan keduanya ditulis terang-terangan, bukan disembunyikan.

Sebagian sistem di halaman ini **dibangun untuk** Cognitiv. Sebagian lagi **produk yang dibangun dan dimiliki sendiri**, yang mereka pakai dan bayar. Artinya Cognitiv bukan cuma pernah menyewa jasa — mereka memilih produknya bertahan setelah proyeknya selesai.

---

## Keadaan awal

Dalam iklan luar ruang berbasis programmatic, satu tayangan menghasilkan uang yang harus dibagi ke beberapa pihak: pemilik lahan, pemilik layar LED, agency, dan pengelola. Perhitungannya berjalan di Excel.

Masalah Excel bukan soal rumusnya. Rumusnya benar. Masalahnya **kepercayaan**: setiap pihak menyimpan versinya sendiri, dan tidak ada yang bisa memeriksa angka pihak lain tanpa duduk di satu ruang rapat yang sama.

Sementara itu, di sisi pengukuran, klien membayar mahal untuk billboard tapi tidak pernah tahu berapa orang yang benar-benar melihatnya. Satu-satunya penyedia yang ada menawarkan perangkat mahal, rumit, dan tidak lengkap — dan itu pun tidak menjawab pertanyaan audiens.

---

## Keputusan: angka yang tidak bisa diperiksa bukan angka

Ada dua cara menyelesaikan sengketa bagi hasil. Yang pertama membuat perhitungannya **lebih adil**. Yang kedua membuatnya **bisa diperiksa**.

Yang pertama gagal, karena keadilan versi siapa? Yang kedua bekerja, karena tidak perlu ada yang saling percaya — cukup melihat angka yang sama.

Prinsip itu yang dipakai di kedua sisi: bagi hasil dihitung dari data tayang, bukan dari rekap bulanan; dan data tayang itu sendiri harus diukur, bukan diperkirakan. Karena itu pengukurannya dibangun sendiri — bukan mengganti vendor, tapi memindahkan pertanyaannya dari *"berapa menurut vendor?"* ke *"berapa menurut alat yang kita kalibrasi sendiri?"*

---

## Tiga sistem

**1. AdTech Revenue Sharing** · 6 bulan · Lead Engineer · *menggantikan rekap bagi hasil manual*

Mesin perhitungan yang membagi pendapatan berdasarkan impresi iklan, bukan berdasarkan kesepakatan yang dihitung ulang tiap bulan. Penyelesaian berjalan harian, dan setiap pemilik aset punya portal sendiri untuk melihat pendapatannya — tanpa perlu meminta laporan ke siapa pun.

**2. AdMeasurement** · 8 bulan · Founder · *menggantikan penyedia pengukuran yang mahal*

Perangkat pengukuran berbasis edge computing: Raspberry Pi 5 dengan akselerator Hailo-8L, memproses video langsung di lokasi. Yang dihitung bukan sekadar jumlah orang — ada jumlah kendaraan, waktu pandang, dan lama berhenti, per detik. Video tidak dikirim ke cloud; hanya statistiknya. **Saat ini 15 titik aktif, dengan akurasi 90–98%.**

Ini juga yang membuat biaya perangkatnya jatuh di bawah penyedia lama — bukan karena komponennya lebih murah, tapi karena desainnya tidak membutuhkan server mahal.

**3. UrbanCounting** · 1 bulan · Founder · *menggantikan presentasi data berbentuk lembaran*

Sisi yang dilihat klien: dashboard dan laporan yang mengubah keluaran teknis menjadi angka yang bisa dibaca tim marketing. Cognitiv berlangganan produk ini sampai sekarang.

---

## Hasil

- **Bagi hasil jadi harian, bukan rekap bulanan.** Penyelesaian tidak lagi menunggu tutup buku.
- **Setiap pihak melihat angkanya sendiri**, dan tidak perlu saling meminta versi.
- **15 titik aktif menghasilkan data per detik** — kendaraan, orang, waktu pandang, dan lama berhenti.
- **Akurasi 90–98%** dengan perangkat di bawah harga penyedia lama.
- **Privasi bukan klaim, tapi desain.** Video tidak pernah meninggalkan lokasi; hanya statistik yang dikirim.
- **Hubungan berlanjut setelah proyek selesai.** Cognitiv berlangganan produk yang dibangun terpisah dari pekerjaan mereka.

---

## Catatan untuk review (bukan bagian halaman)

### Keputusan desain yang perlu lu setujui

**1. Hubungan ganda ditulis terbuka.**
Di halaman ini gua nyatakan langsung bahwa sebagian sistem dibangun untuk Cognitiv dan sebagian lagi produk sendiri yang mereka bayar. Kalau ini disembunyikan, orang akan menemukannya di tempat lain dan curiga. Kalau dinyatakan, ini justru bukti terkuat: **klien mau membayar produknya, bukan cuma jasanya.**

**2. AdMeasurement dan UrbanCounting juga akan muncul di halaman Ventures.**
Itu duplikasi yang disengaja, tapi sudutnya beda: di sini keduanya dibahas sebagai **pemasangan di klien**, di Ventures sebagai **bisnis**. Kalau lu rasa itu mengulang, alternatifnya halaman Cognitiv hanya memuat Revenue Sharing dan menautkan ke halaman Ventures. Gua condong mempertahankan yang sekarang.

**3. Klaim akurasi ditulis sebagai rentang 90–98%.** Sesuai yang lu berikan. Rentang lebih dipercaya daripada angka tunggal, dan tidak mengundang perdebatan presisi.

### Yang masih perlu dari lu

1. **Tahun mulai dan selesai.** Sekarang kosong.
2. **Nama "AdMobilize"** — boleh disebut sebagai pembanding, atau cukup "penyedia lama"? Gua belum menyebutnya di draf ini.
3. **Apakah Revenue Sharing dan AdMeasurement dipakai bersama-sama**, atau Revenue Sharing menghitung dari sumber data lain? Ini memengaruhi seberapa kuat kalimat "bagi hasil dihitung dari data tayang".
4. **Berapa pihak** yang biasanya terlibat dalam satu bagi hasil? Tiga, empat, lebih?
