# DRAF — halaman klien: Prisma Advertising

> Dokumen kerja untuk direview. Belum jadi halaman.
> Bagian bertanda `[?]` adalah yang belum gua punya datanya.

---

```yaml
---
title: "Prisma Advertising"
sector: "Out-of-Home Advertising"
location: "Indonesia"
role: "Software Engineer"
period: "[?] perlu diisi"
systems:
  - name: "Integrated Custom ERP"
    replaces: "Spreadsheet terpisah antar departemen"
    duration: "1 tahun"
  - name: "Online Recruitment System"
    replaces: "Lamaran dan tes tulis di atas kertas"
    duration: "3 bulan"
  - name: "OOH Asset Management"
    replaces: "Excel dan telepon ke lapangan"
    duration: "2 tahun"
---
```

---

# Prisma Advertising

**Out-of-Home Advertising · Indonesia**
Peran: Software Engineer

> Tiga sistem untuk salah satu perusahaan OOH terbesar di Indonesia — dari pengadaan barang sampai titik tayang di seluruh negeri.

---

## Keadaan awal

Prisma menjual ruang di banyak kota: billboard, videotron, dan aset luar ruang lain. Masalahnya, ruang itu **tidak punya satu tempat untuk dilihat**.

Ketersediaan slot dicek dengan menelepon lapangan. Jadwal tayang hidup di spreadsheet yang berbeda dari jadwal sales, yang berbeda lagi dari data keuangan. Pengadaan barang berjalan di atas kertas, dari permintaan sampai persetujuan direksi. Lamaran kerja datang lewat email dan tumpukan berkas.

Akibatnya bukan cuma lambat. **Dua orang bisa menjual slot yang sama**, dan tidak ada yang bisa membuktikan sebaliknya tanpa menelepon orang ketiga.

---

## Keputusan: integrasi sebagai syarat, bukan tambahan

Cara termudah membangun tiga sistem adalah membangunnya sendiri-sendiri — satu untuk pengadaan, satu untuk rekrutmen, satu untuk aset. Cepat, dan tiap departemen langsung senang.

Tapi itu **mengulang masalah yang sama dalam bentuk lebih rapi**. Tiga sistem yang tidak bicara satu sama lain tetap menghasilkan tiga versi angka, hanya sekarang versinya lebih mahal.

Jadi syaratnya dibalik: setiap sistem harus menulis ke gambaran yang sama. Bukan fitur tambahan di akhir, tapi batasan sejak awal.

Pilihan membangun sendiri juga bukan soal gengsi. SAP dan Oracle bisa membeli disiplin, tapi tidak bisa membeli kecepatan berubah — dan software akuntansi standar terlalu sempit untuk proses yang tidak standar. Yang dibutuhkan bukan sistem yang lebih besar, tapi sistem yang bisa diubah.

---

## Tiga sistem

**1. Integrated Custom ERP** · 1 tahun · *menggantikan spreadsheet terpisah antar departemen*

Backbone-nya. Alur pengadaan didigitalkan dari permintaan sampai persetujuan direksi, lengkap dengan jejak siapa menyetujui apa dan kapan. Stok dicatat ketat masuk-keluar dengan FIFO, sehingga selisih barang ketahuan di titik kejadiannya — bukan saat tutup buku. Dibangun modular di atas PostgreSQL, karena proses perusahaan berubah lebih cepat daripada siklus rilis software enterprise.

**2. Online Recruitment System** · 3 bulan · *menggantikan lamaran dan tes tulis di atas kertas*

Lamaran yang menumpuk di email diganti tes berbasis komputer dengan timer dan pengacakan soal. Penilaian keluar otomatis berdasarkan passing grade yang ditetapkan HR, dan kandidat yang tidak lolos tetap tersimpan di database yang bisa dicari — bukan dibuang.

Sistem kecil, tiga bulan, dikerjakan sendiri. Efeknya besar: tes tulis fisik berarti menyewa tempat dan mengoreksi ratusan lembar dengan tangan.

**3. OOH Asset Management** · 2 tahun · *menggantikan Excel dan telepon ke lapangan*

Yang paling dekat dengan bisnis intinya. Ratusan titik aset luar ruang di berbagai kota dikumpulkan ke satu inventaris, dengan kalender ketersediaan yang bisa dibuka sales tanpa menelepon lapangan. Klien korporat mendapat portal sendiri untuk melihat bukti tayang — foto aset yang benar-benar menyala, bukan laporan yang diketik ulang.

Di sinilah double-booking berhenti: satu slot tidak bisa dipesan dua kali karena hanya ada satu tempat yang mencatatnya.

---

## Hasil

- **Slot tidak lagi terjual dua kali.** Ketersediaan punya satu sumber, bukan versi per sales.
- **Sales berhenti menelepon lapangan** untuk mengecek stok — jawabannya ada di kalender.
- **Klien melihat bukti tayangnya sendiri**, tanpa menunggu laporan disusun manual.
- **Pengadaan punya jejak**, dari permintaan sampai persetujuan direksi.
- **Kandidat tidak hilang setelah ditolak.** Database kandidat tetap bisa dicari untuk posisi berikutnya.

---

## Catatan untuk review (bukan bagian halaman)

### Bedanya dengan halaman ElKabron

Section "Keputusan" **tidak memakai pola build-vs-buy** seperti ElKabron. Di sini keputusannya soal **integrasi vs sistem terpisah** — karena masalah aslinya bukan "vendor mahal", tapi "tidak ada sinkronisasi". Kalau dua halaman memakai kerangka keputusan yang sama, pembaca akan sadar itu template.

### Yang gua buang

| Klaim lama | Alasan |
|---|---|
| "Memangkas waktu screening hingga 70%" | Tidak ada dasar pengukurannya. Kalau lu punya angkanya, ini justru statistik yang bagus |
| "Meningkatkan occupancy rate" | Tidak ada angkanya, jadi cuma klaim arah |
| "SAP/Oracle" disebut sebagai yang dipertimbangkan | Gua pertahankan karena ada di file lama, tapi **konfirmasi**: Prisma benar-benar membandingkan dengan SAP/Oracle, atau itu tambahan dari penulis lama? |

### Yang masih perlu dari lu

1. **Tahun mulai dan selesai.** Sekarang kosong.
2. **Berapa titik billboard** yang dikelola sekarang? Ini angka terkuat yang mungkin dimiliki halaman ini — "ratusan titik" terlalu kabur, sedangkan "1.400 titik di 30 kota" langsung dipercaya.
3. **Berapa orang yang memakai sistemnya?** Jumlah sales, jumlah departemen.
4. **Double-booking-nya dulu sesering apa?** Kalau lu ingat, ini cerita yang paling mudah diingat orang.

Tanpa angka, halaman ini tetap layak terbit — tapi kekuatannya bergantung pada gambaran skala, dan itu belum ada satu pun.
