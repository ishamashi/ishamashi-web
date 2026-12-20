# DRAF — delapan klien tersisa

> Dokumen kerja untuk direview. Belum jadi halaman.
> Delapan klien satu-sistem. Tiap halaman sengaja dibuka dari sudut berbeda,
> supaya tidak terasa satu template diulang delapan kali.

| # | Klien | Sistem | Sudut halaman |
|---|---|---|---|
| 1 | PTN / Celebi | Airport Ground Handling ERP | Kesalahan di darat tidak bisa dibatalkan |
| 2 | Lintas Arta (Indosat) | PSA & PCA Risk System | Keputusan yang tidak bisa dijelaskan tidak bisa dipertahankan |
| 3 | Epson Indonesia | X-Fire Check | Centang di kertas tidak membuktikan apa pun |
| 4 | FansFirst (Kanada) | Event Ticketing | Lonjakan trafik datang tanpa pemberitahuan |
| 5 | Goro Arena | Ecosystem | Dua sistem yang tidak bicara menjual lapangan yang sama dua kali |
| 6 | Playy.World | TCG Marketplace | Orang tidak mau mengirim uang ke orang asing |
| 7 | Rumah Sakit Swasta (Depok) | HIS | Pasien menunggu karena berkas berpindah, bukan karena dokter lambat |
| 8 | MCM | Profile & Price Hub | Proyek awal — yang diajarkan soal harga yang berubah tiap jam |

---

# 1. PTN / Celebi — Airport Ground Handling ERP

```yaml
---
title: "PTN (Pratita Titian Nusantara)"
sector: "Aviation Ground Handling"
location: "Indonesia"
note: "Sejak diakuisisi Celebi Aviation"
role: "Software Engineer"
period: "2023"
systems:
  - name: "Airport Ground Handling ERP"
    replaces: "Spreadsheet manual dan jadwal di papan"
    duration: "1 tahun"
    team: "3 engineer"
---
```

## PTN (Pratita Titian Nusantara)

**Aviation Ground Handling · Indonesia**
Kini bagian dari Celebi Aviation · Peran: Software Engineer

> **3 engineer** · **1 tahun** · **27 bandara** · operator dengan **500–700 karyawan**

---

### Keadaan awal

Ground handling adalah pekerjaan yang dihitung dalam menit. Satu pesawat mendarat, dan sejumlah hal harus terjadi sebelum ia lepas landas lagi: kru di posisi yang benar, peralatan yang tidak rusak, bahan bakar, katering, bagasi. Kalau satu bagian telat, pesawat telat — dan keterlambatan itu dihitung dalam uang.

Tapi penjadwalan kru dan perawatan kendaraan apron masih berjalan di spreadsheet, dan kepatuhan jam kerja kru dicocokkan dengan tangan. Di **27 bandara** dengan **500–700 karyawan**, itu berarti jadwal yang tidak punya satu tempat untuk dilihat.

Masalahnya bukan lambat. Masalahnya: **di darat, kesalahan tidak bisa dibatalkan.** Pesawat sudah berangkat sebelum laporan kesalahannya selesai ditulis.

### Yang dibangun

Sistem terpusat yang memegang tiga hal yang saling bergantung:

**Rostering shift** yang menghitung batas jam kerja kru sesuai regulasi penerbangan. Bukan penjadwal sederhana — jam kerja di aviasi punya batas yang kalau dilanggar berhenti jadi soal operasional dan jadi soal izin.

**Perawatan kendaraan apron (GSE).** Jadwal servis dicatat per unit, sehingga kendaraan yang mendekati batas pemakaian terlihat sebelum rusak di apron — bukan sesudah.

**Audit trail** untuk setiap aktivitas handling. Setiap perubahan tercatat siapa, kapan, apa. Bukan untuk pengawasan, tapi karena industri ini akan diminta menjelaskannya.

### Hasil

- Jadwal kru tidak lagi dicocokkan manual terhadap batas jam kerja.
- Perawatan GSE terjadwal per unit, bukan mengandalkan ingatan.
- Setiap aktivitas handling punya jejak yang bisa ditelusuri.
- Rekap manual antar bagian berhenti.

---

# 2. Lintas Arta (Indosat Ooredoo) — PSA & PCA Risk System

```yaml
---
title: "Lintas Arta"
sector: "Telekomunikasi & Layanan Pembayaran"
location: "Indonesia"
note: "Bagian dari Indosat Ooredoo Hutchison"
role: "Lead Software Engineer"
period: "2023"
systems:
  - name: "PSA & PCA Risk System"
    replaces: "Formulir risiko berbasis Excel dan kertas"
    duration: "1 tahun"
    team: "5 engineer"
---
```

## Lintas Arta

**Telekomunikasi & Layanan Pembayaran · Indonesia**
Bagian dari Indosat Ooredoo Hutchison · Peran: Lead Software Engineer

> **5 engineer** · **1 tahun**

---

### Keadaan awal

Setiap proyek baru di korporasi sebesar ini harus melewati dua gerbang sebelum uang keluar: pengajuan proyek, lalu pemeriksaan risiko. Analisisnya dikerjakan tim, hasilnya disusun di Excel, dan persetujuannya berjalan berjenjang di atas kertas.

Dua hal hilang dalam proses itu. Yang pertama **kecepatan** — berkas berpindah meja, dan tidak ada yang tahu di meja siapa. Yang kedua, dan ini yang lebih mahal: **jejak alasannya**. Beberapa bulan kemudian, ketika auditor bertanya *"mengapa proyek ini dinilai risiko rendah?"*, jawabannya ada di file Excel seseorang yang mungkin sudah pindah departemen.

### Yang dibangun

Sistem yang menyimpan **penilaiannya**, bukan cuma hasilnya.

**Risk scoring** menghitung tingkat risiko dari parameter yang diisi pengaju, dengan ambang yang sama untuk semua orang. Penilaian berhenti bergantung pada siapa yang kebetulan meninjau.

**Persetujuan berjenjang** mengikuti struktur organisasi, dengan posisi berkas terlihat kapan saja. Tidak ada lagi pertanyaan "sekarang di siapa?".

**Jejak keputusan** tersimpan permanen: siapa menilai, atas dasar apa, dan kapan.

### Hasil

- Berkas tidak lagi hilang di antara meja.
- Setiap proyek punya dasar penilaian yang bisa dibaca ulang bertahun kemudian.
- Waktu persetujuan bisa dipantau, bukan ditanyakan.
- Auditor mendapat catatan yang sudah ada, bukan direkonstruksi.

---

# 3. Epson Indonesia — X-Fire Check

```yaml
---
title: "Epson Indonesia"
sector: "Manufaktur & Logistik"
location: "Jakarta, Indonesia"
role: "Software Engineer"
period: "2021"
systems:
  - name: "X-Fire Check"
    replaces: "Kartu gantung kertas di tabung APAR"
    duration: "1 tahun"
    team: "2 engineer"
---
```

## Epson Indonesia

**Manufaktur & Logistik · Jakarta**
Peran: Software Engineer

> **2 engineer** · **1 tahun** · **600+ unit APAR** di gudang

---

### Keadaan awal

Inspeksi lebih dari **600 tabung pemadam** di gudang besar dilakukan dengan kartu kertas yang digantung di tiap tabung. Petugas memeriksa, mencentang, menandatangani, lanjut ke tabung berikutnya.

Sekilas tidak ada masalah. Sampai disadari bahwa **kartu itu tidak membuktikan apa pun**. Centang bisa diisi tanpa mendatangi tabungnya, tulisan bisa dipalsukan, dan kartu bisa hilang atau basah. Yang tercatat adalah niat untuk memeriksa, bukan pemeriksaannya.

Dalam kebakaran, perbedaan antara keduanya adalah seluruh selisih antara alat yang berfungsi dan alat yang sudah kedaluwarsa setahun lalu.

### Yang dibangun

Inspeksi yang tidak bisa dicatat tanpa kehadiran fisik.

**QR di tiap tabung.** Petugas harus memindai kode pada tabung yang benar-benar diperiksa. Centang dari meja tidak lagi mungkin — bukan karena aturannya lebih ketat, tapi karena sistemnya menolak.

**Peringatan kedaluwarsa.** Tabung yang mendekati masa berlaku muncul sendiri di daftar, tanpa menunggu ada yang ingat memeriksa tanggal.

**Riwayat per unit.** Setiap tabung punya catatan inspeksinya sendiri, lengkap dengan siapa dan kapan.

### Hasil

- Inspeksi hanya tercatat kalau tabungnya benar-benar dipindai.
- Tabung kedaluwarsa muncul sebelum jadi masalah, bukan sesudah.
- Riwayat per tabung bisa ditunjukkan saat audit, bukan disusun ulang.
- Kartu kertas tidak lagi bisa hilang, basah, atau dipalsukan.

---

# 4. FansFirst — Event Ticketing (Kanada)

```yaml
---
title: "FansFirst"
sector: "Event Ticketing"
location: "Kanada"
role: "Lead Engineer (remote dari Indonesia)"
period: "2023"
systems:
  - name: "FansFirst Ticketing"
    replaces: "Marketplace tiket sekunder berbasis biaya"
    duration: "2 tahun"
    team: "3 engineer"
---
```

## FansFirst

**Event Ticketing · Kanada**
Peran: Lead Engineer — remote dari Indonesia

> **3 engineer** · **2 tahun** · **20.000 tiket** per acara · model tanpa biaya layanan

---

### Keadaan awal

Tiket acara olahraga di pasar sekunder biasanya dijual dengan biaya layanan yang membuat harga akhirnya jauh di atas harga yang tertulis. FansFirst dibangun dengan premis sebaliknya: tanpa biaya layanan. Itu keputusan bisnis, dan konsekuensinya teknis — margin tidak cukup untuk menutupi sistem yang boros.

Dua masalah datang bersamaan. **Trafik yang melonjak** saat tiket acara besar dirilis, dalam hitungan detik, bukan jam. Dan **penipuan** — di pasar sekunder, penjual bisa menjual tiket yang sama dua kali atau tiket yang tidak pernah ada.

Ditambah satu hal yang bukan soal kode: timnya di Kanada, sedangkan pengerjaannya dari Indonesia.

### Yang dibangun

**Database yang tahan lonjakan.** Basis data kritis dipindahkan ke DynamoDB. Pada acara dengan 20.000 tiket, permintaan datang dalam hitungan detik — dan pada saat itulah sistem yang didesain untuk rata-rata akan jatuh.

**Validasi tiket** untuk memastikan tiket yang dijual benar-benar ada dan belum terpakai — masalah inti pasar sekunder, dan alasan orang takut membelinya.

**Pembersihan technical debt** dari sistem lama, supaya fitur baru bisa ditambahkan tanpa merusak yang sudah jalan.

Memimpin dari zona waktu berbeda berarti keputusan harus ditulis, bukan diucapkan. Itu batasan yang tidak nyaman, tapi menghasilkan jejak yang tidak dimiliki tim yang selalu rapat.

### Hasil

- Lonjakan permintaan acara besar tidak menjatuhkan pembelian.
- Pembeli punya cara memastikan tiket yang dibeli sah.
- Model tanpa biaya layanan bisa berjalan tanpa sistem yang mahal.
- Pengembangan fitur tidak lagi terhambat utang teknis lama.

---

# 5. Goro Arena — Ecosystem

```yaml
---
title: "Goro Arena"
sector: "Fasilitas Olahraga"
location: "Makassar, Indonesia"
role: "Lead Software Engineer"
period: "2023"
systems:
  - name: "Booking & POS Terpadu"
    replaces: "Booking manual dan kasir terpisah"
    duration: "1 tahun"
    team: "2 engineer"
---
```

## Goro Arena

**Fasilitas Olahraga · Makassar**
Peran: Lead Software Engineer

> **2 engineer** · **1 tahun** · **tujuh lapangan** · venue olahraga terbesar di Makassar

---

### Keadaan awal

Booking lapangan dicatat manual, dan kasir berjalan sebagai sistem terpisah. Dua sistem yang tidak saling bicara akan **menjual lapangan yang sama dua kali** — dan yang menemukannya adalah pemain yang sudah datang dan sudah ganti sepatu.

Selain itu, uang masuk dari tiga sumber berbeda: sewa lapangan, kantin, dan penyewaan alat. Semuanya dicatat di tempat masing-masing, lalu direkap di akhir hari.

### Yang dibangun

**Booking dan kasir jadi satu sistem.** Jadwal lapangan yang dipesan online langsung terlihat di kasir fisik, sehingga slot yang sudah terisi tidak bisa dijual lagi — bukan karena stafnya lebih teliti, tapi karena sistemnya tidak menyediakan pilihan itu.

**Satu kasir untuk semua transaksi.** Sewa lapangan, minuman, dan sewa raket masuk ke aliran yang sama, dengan satu laporan di akhir hari.

**Dashboard pemilik.** Omzet harian dari seluruh sumber terlihat tanpa menunggu rekap manual.

### Hasil

- Lapangan tidak lagi terjual dua kali.
- Kasir tidak lagi mencatat di dua tempat berbeda.
- Pemilik melihat omzet harian dari semua sumber sekaligus.
- Rekap tutup buku berhenti dikerjakan tangan.

---

# 6. Playy.World — TCG Marketplace

```yaml
---
title: "Playy.World"
sector: "Marketplace"
location: "Singapura"
role: "Fullstack Developer (remote)"
period: "2020"
systems:
  - name: "TCG Marketplace"
    replaces: "Jual-beli kartu lewat grup Facebook"
    duration: "7 bulan"
    team: "solo"
---
```

## Playy.World

**Marketplace · Singapura**
Peran: Fullstack Developer — remote dari Indonesia

> **7 bulan** · marketplace kartu koleksi (TCG)

---

### Keadaan awal

Komunitas kartu koleksi berjualan di grup Facebook. Cara kerjanya: peminat menulis "minat", lalu mengirim uang lebih dulu lewat transfer, lalu berharap penjualnya mengirim kartu.

Sebagian besar transaksi selesai baik-baik. Sebagian tidak — dan yang tidak, tidak punya tempat mengadu. Masalahnya bukan niat jahat yang luar biasa, tapi **tidak ada perantara** yang menahan uang sampai barangnya terbukti dikirim.

### Yang dibangun

**Listing dengan atribut yang benar.** Kartu bukan barang biasa: nilainya ditentukan kelangkaan, kondisi, dan set asalnya. Daftar jual harus memuat ketiganya, atau pembeli tidak bisa menilai apa yang sebenarnya dibeli.

**Alur escrow.** Uang pembeli ditahan sistem sampai transaksi selesai, sehingga penjual tidak bisa kabur dan pembeli tidak bisa membatalkan setelah kartu dikirim.

**Keranjang dan manajemen pesanan** yang membuat transaksi banyak kartu tetap masuk akal, bukan serangkaian transfer terpisah.

### Hasil

- Uang pembeli tertahan sampai transaksinya selesai.
- Nilai kartu bisa dinilai dari data, bukan dari foto dan janji.
- Transaksi lintas negara punya alur yang sama dengan transaksi lokal.

---

# 7. Rumah Sakit Swasta (Depok) — Hospital Information System

```yaml
---
title: "Rumah Sakit Swasta"
sector: "Layanan Kesehatan"
location: "Depok, Indonesia"
role: "Software Engineer"
period: "2020"
systems:
  - name: "Hospital Information System"
    replaces: "Berkas kertas dan catatan Excel"
    duration: "6 bulan"
    team: "solo"
---
```

## Rumah Sakit Swasta (Depok)

**Layanan Kesehatan · Depok**
Peran: Software Engineer

> **6 bulan** · **3 kecamatan** · **50+ kunjungan per hari** · rawat inap, klaim BPJS

---

### Keadaan awal

Pasien datang, lalu berkasnya berpindah dari pendaftaran ke poli, dari poli ke apotek, dari apotek ke kasir. Tiap perpindahan punya antreannya sendiri, dan tiap antrean menunggu berkas yang sama.

Yang terlihat seperti pasien menunggu dokter sebenarnya sering kali **pasien menunggu kertasnya berpindah**. Di rumah sakit yang melayani tiga kecamatan dengan lebih dari **50 kunjungan per hari**, antrean itu bukan ketidaknyamanan kecil — ia menentukan berapa pasien yang bisa dilayani dalam sehari.

### Yang dibangun

**Pendaftaran dan antrian** dengan nomor dan status, sehingga pasien tahu sedang menunggu apa — bukan menebak dari kerumunan.

**Rekam medis digital** yang dibuka dokter tanpa memesan berkas lebih dulu, dan langsung tercatat ke riwayat pasien.

**Alur poli → apotek → kasir** berbagi satu data. Resep yang ditulis dokter langsung terlihat di apotek; tagihannya terbentuk di kasir tanpa disalin ulang.

**Klaim BPJS dan asuransi.** Perhitungan tanggungan dikerjakan sistem, bukan dihitung ulang tiap pasien — bagian yang paling banyak menyita waktu administrasi dan paling mudah salah.

**Rawat inap.** Ketersediaan kamar terlihat langsung, sehingga pasien tidak dipindah-pindahkan sambil menunggu kamar dicari manual.

### Hasil

- Berkas tidak lagi berpindah meja secara fisik.
- Resep sampai ke apotek tanpa disalin tangan.
- Tagihan terbentuk dari tindakan yang benar-benar tercatat.
- Tanggungan BPJS dihitung sistem, bukan tangan.
- Ketersediaan kamar terlihat tanpa menelepon ruang rawat.
- Riwayat pasien tersimpan, bukan menumpuk di lemari.

---

# 8. MCM — Profile & Price Hub  →  ARSIP

```yaml
---
title: "MCM (Multi Chip Murah)"
sector: "Server Pulsa & PPOB"
location: "Depok, Indonesia"
role: "Web Developer"
period: "2019"
systems:
  - name: "Price & Profile Hub"
    replaces: "Informasi harga lewat grup pesan"
    duration: "4 bulan"
    team: "solo"
---
```

## MCM (Multi Chip Murah)

**Server Pulsa & PPOB · Depok**
Peran: Web Developer

> **4 bulan** · salah satu proyek komersial pertama · **masuk arsip**

---

### Keadaan awal

Agen pulsa perlu tahu harga hari ini sebelum menjual. Informasinya beredar lewat grup pesan dan pesan pribadi, sehingga harga yang dipakai sebagian agen sudah kedaluwarsa — dan selisihnya ditanggung sendiri.

### Yang dibangun

Situs informasi yang menarik daftar harga langsung dari server pulsa, sehingga agen melihat angka yang sama dengan yang dipakai sistem transaksi. Ditambah panduan dan alat bantu deposit, untuk mengurangi pertanyaan yang berulang ke customer service.

Ini bukan sistem transaksi, dan sengaja ditulis begitu. Kalau halaman ini dipajang berdampingan dengan sistem bandara, yang terlihat bukan luasnya pengalaman — tapi selisih skalanya.

### Hasil

- Harga yang dilihat agen berasal dari sumber yang sama dengan sistemnya.
- Pertanyaan berulang ke customer service berkurang.

---

# Catatan untuk review

## Angka yang masuk gelombang ini

| Klien | Angka | Kenapa penting |
|---|---|---|
| **PTN** | **27 bandara** · 500–700 karyawan | Angka terkuat di seluruh portofolio |
| **Epson** | **600+ unit APAR** | Konkret, langsung bisa dibayangkan |
| **RS** | **50+ kunjungan per hari** | Memberi skala tanpa membuka data pasien |

PTN sekarang bukan lagi "operator besar" yang abstrak — **27 bandara** adalah ukuran yang bisa dibayangkan siapa pun. Kalimat yang masuk:

> *"Di 27 bandara dengan 500–700 karyawan, itu berarti jadwal yang tidak punya satu tempat untuk dilihat."*

## Yang sengaja tidak ditulis

**Goro — nilai transaksi.** Lu bilang tidak bisa di-disclose. Tidak gua tulis, dan **tidak** gua ganti dengan kira-kira. Halaman Goro tetap kuat tanpa itu, karena masalahnya — double booking dan kasir terpisah — tidak butuh angka untuk dipahami.

**RS — jumlah pasien dan bed.** Confidential. Yang dipakai hanya "50+ kunjungan per hari", persis sesuai izin lu.

**Nama RS.** Confidential, jadi tetap "Rumah Sakit Swasta (Depok)".

Satu hal yang perlu lu sadari: ini **satu-satunya klien tanpa nama** di seluruh portofolio. Pembaca akan menyadarinya, dan sebagian akan menganggapnya kurang meyakinkan. Kalau suatu saat boleh disebut, cukup ganti judulnya — tidak ada bagian lain yang perlu diubah.

## Tingkat halaman indeks

**Besar** — Cognitiv, Prisma, ElKabron, PTN, Lintas Arta, Rumah Sakit Swasta
**Menengah** — FansFirst, Epson, Goro, Playy
**Arsip** — MCM, Techne, Trade of Gambit, First Company Profile

## Klaim lama yang tetap dibuang

| Klaim | Alasan |
|---|---|
| "Zero-Error Asset Tracking" (PTN) | Klaim absolut |
| "Safety Compliance ISO" (Epson) | Sebut nomor standarnya kalau memang terkait |
| "mempercepat pengembangan 30%" (FansFirst) | Tidak ada dasar pengukuran |

## Yang masih bisa ditambah, kalau lu ingat

Sekarang semuanya sudah layak terbit. Sisa ini hanya penguat, bukan penghalang:

| Klien | Penguat |
|---|---|
| PTN | berapa unit GSE yang dirawat |
| Epson | berapa lama inspeksi dulu vs sekarang |
| Playy | berapa transaksi per bulan |
| Prisma | berapa titik billboard |
