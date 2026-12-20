# DRAF v4 — halaman klien: ElKabron Bali

> Dokumen kerja untuk direview. Belum jadi halaman.

---

```yaml
---
title: "ElKabron Bali"
sector: "Restoran & Beach Club"
location: "Canggu, Bali"
role: "IT Manager & Software Engineer"
period: "Sejak Juni 2024"
stats:
  - value: "100–300"
    label: "reservasi per hari"
  - value: "350–600"
    label: "tiket per event"
  - value: "5 → 1"
    label: "menit waktu tunggu"
  - value: ">12%"
    label: "komisi vendor dihapus"
systems:
  - name: "Booking Engine"
    replaces: "Vendor reservasi pihak ketiga"
    duration: "6 bulan"
  - name: "Event Ticketing"
    replaces: "Platform tiket eksternal"
    duration: "6 bulan"
  - name: "GRO Walk-in System"
    replaces: "Kertas dan HT"
    duration: "4 bulan"
  - name: "Infrastruktur, Jaringan & Keamanan"
    replaces: "Topologi jaringan lama dan CCTV tanpa desain"
    duration: "6 bulan"
---
```

---

# ElKabron Bali

**Restoran & Beach Club · Canggu, Bali**
Peran: IT Manager & Software Engineer · Sejak Juni 2024

> **100–300** reservasi per hari · **350–600** tiket per event · waktu tunggu **5 → 1 menit** · komisi vendor **>12%** dihapus

---

## Keadaan awal

ElKabron sudah punya operasional yang berjalan. Justru itu sumber masalahnya.

Reservasi bergantung pada vendor pihak ketiga yang mahal dan tidak bisa mengikuti aturan venue: tata letak meja berubah mengikuti acara, minimum spend berbeda per area, dan permintaan tamu sering datang mendadak. Tiket event ditangani platform luar yang memotong **lebih dari 10% per tiket — belum termasuk pajak** — tidak memberi akses ke data pembeli, dan menampilkan promosi yang tidak sejalan dengan posisi brand mereka. Di lapangan, GRO mengoordinasikan meja kosong lewat kertas dan HT.

Tidak ada satu bagian pun yang rusak sendiri-sendiri. Yang bermasalah: **tidak ada satu sistem yang memegang data yang sama.**

---

## Keputusan: membangun, bukan menyewa

Membeli sistem terlihat lebih murah di awal. Tapi tidak ada produk di katalog yang mengenal aturan venue ini — minimum spend per area, tata letak yang bergeser tiap acara, dan antrian walk-in yang tidak bisa menunggu vendor menjawab tiket dukungan.

Dengan 100–300 reservasi per hari dan ratusan tiket per acara, **setiap persen komisi dan setiap menit waktu tunggu berlipat cepat**. Yang menentukan bukan harga lisensinya, tapi berapa lama perubahan bisa ditunggu.

Itu sebabnya sistemnya dibangun sendiri, satu per satu, dimulai dari yang paling mahal kalau dibiarkan: reservasi.

Harga dari kendali penuh itu nyata. Seluruh perawatan jatuh ke satu orang, dan tidak ada vendor yang bisa ditelepon ketika sistem berhenti.

---

## Empat sistem

**1. Booking Engine** · 6 bulan · *menggantikan vendor reservasi pihak ketiga*

Tamu memilih area — VIP atau Sunset Deck — dengan ketersediaan real-time. Aturan minimum spend per area jadi bagian dari sistem, bukan catatan manual di meja reservasi. Konfirmasi dan pengingat berjalan otomatis. **Hari ini sistem ini memegang 100–300 reservasi per hari tanpa tim tambahan.**

**2. Event Ticketing** · 6 bulan · *menggantikan platform tiket eksternal*

Penjualan langsung lewat payment gateway lokal dan internasional, validasi QR di pintu masuk, dan laporan penjualan yang bisa dibaca tim Finance saat acara masih berlangsung. Data pembeli sekarang tersimpan di ElKabron, bukan di vendor. **Untuk acara 350–600 tiket, tidak ada lagi potongan platform di atas biaya payment gateway.**

**3. GRO Walk-in System** · 4 bulan · *menggantikan kertas dan HT*

Aplikasi tablet untuk staf lapangan. Status meja — kosong, kotor, atau sudah dipesan — terlihat dalam hitungan detik. Antrian tamu walk-in tercatat digital, bukan diingat. **Waktu tunggu tamu turun dari sekitar 5 menit jadi 1 menit.**

**4. Infrastruktur, Jaringan & Keamanan** · 6 bulan · *menggantikan topologi jaringan lama dan pengawasan CCTV*

Topologi jaringan dirancang ulang dari nol. Internet, jalur POS, dan printer dipisahkan supaya satu gangguan tidak menjatuhkan semuanya, lalu cloud dirapikan di GCP. Internet sekarang menutup **seluruh area**, bukan hanya bagian utama — POS dan tablet order berjalan lancar di setiap section, termasuk area yang sebelumnya terputus.

CCTV diupgrade dengan penempatan sudut pandang dan akses rekaman yang dirancang ulang. Sebelumnya, kehilangan butuh **berhari-hari** untuk ditelusuri karena rekaman sulit diakses dan banyak sudut yang tidak tercover. Sekarang penelusurannya selesai jauh lebih cepat.

---

## Hasil

- **Komisi berulang hilang.** Vendor memotong lebih dari 12% per tiket, belum termasuk pajak. Pada 350–600 tiket per acara, itu bukan angka kecil — dan sekarang tidak lagi keluar.
- **Reservasi berskala tanpa menambah orang.** 100–300 reservasi per hari ditangani sistem yang sama, tanpa tim reservasi yang membengkak.
- **Tamu menunggu seperempat waktunya.** Lima menit jadi satu menit, tanpa staf tambahan.
- **Infrastruktur berhenti jadi hambatan.** Kehilangan yang dulu butuh berhari-hari untuk ditelusuri sekarang selesai cepat, dan POS serta tablet order tetap lancar di setiap section — bukan hanya di area utama.
- **Data pembeli kembali ke perusahaan.** Daftar tamu satu acara bisa dipakai untuk acara berikutnya — kampanye tidak lagi mulai dari nol.
- **Tiga departemen membaca angka yang sama.** Kitchen, Front Office, dan Finance tidak lagi menyusun versi sendiri-sendiri.

---

## Catatan untuk review (bukan bagian halaman)

### Perbaikan sudut pandang (v5)

Seluruh halaman memakai kalimat impersonal ("tamu memilih area", "topologi dirancang ulang"), tetapi section Keputusan sempat memakai orang pertama: *"jadi gua bangun sendiri"* dan *"dan gua terima"*. Hanya dua kalimat di antara ~790 kata, dan itulah yang terasa janggal.

Diperbaiki menjadi impersonal, dan kata "gua" dihapus karena terlalu santai untuk halaman publik. Kalau lebih suka orang pertama, seluruh halaman harus diubah ke **"saya"** secara konsisten — bukan "gua", dan bukan cuma di satu section.

### Yang berubah di v4

| Perubahan | Alasan |
|---|---|
| **Sistem 4 naik kelas** dari "Infrastruktur & Integrasi" jadi **"Infrastruktur, Jaringan & Keamanan"** | Isinya bukan cuma menyatukan data — ada desain ulang topologi, coverage internet, dan upgrade CCTV |
| **Detail topologi ditambahkan** | Bukan "jaringan diperbaiki", tapi internet/POS/printer dipisah supaya satu gangguan tidak menjatuhkan semua |
| **Efek CCTV masuk ke "Hasil"** | "Kehilangan butuh berhari-hari" → sekarang cepat. Ini kontras paling konkret di seluruh halaman |
| **"Seluruh area" disebut eksplisit** | Sebelumnya cuma area utama. Sekarang POS dan tablet order jalan di setiap section |

### Yang berubah dari v2

| Perubahan | Alasan |
|---|---|
| **Baris statistik di bawah judul** | Empat angka terkuat tampil sebelum orang membaca satu paragraf pun |
| **Angka masuk ke dalam kalimat**, bukan dikumpulkan di akhir | Tiap sistem langsung punya bukti di tempat kejadian |
| **Koreksi: "empat vendor" → "tiga vendor"** | GRO menggantikan kertas dan HT, bukan vendor. Klaim yang tidak akurat itu gampang dibongkar |
| **Argumen ekonomi dibuat eksplisit** | "Setiap persen komisi dan setiap menit berlipat cepat" — ini yang bikin keputusan build-vs-buy masuk akal |
| **"Per hari", bukan "per bulan"** | Datanya per hari. 100–300/hari jauh lebih mengesankan, dan gua hampir salah tulis |

### Yang gua pertahankan sengaja

- Klaim absolut ("Zero Ticket Fraud", "100% Uptime") **tetap dibuang**. Sekarang ada angka nyata, jadi tidak perlu klaim kosong.
- Nama platform tiket lama **tidak disebut**, sesuai permintaan.
- Trade-off "perawatan jatuh ke satu orang" **tetap ada**. Itu yang membuat sisa halaman ini dipercaya.

### Catatan kecil

Tanggal mulai 10 Juni 2024 dengan total 22 bulan build berarti kedua terakhir selesai sekitar awal 2026. Gua **tidak** menuliskan tanggal selesai karena tidak tahu apakah keempatnya tumpang tindih atau berurutan murni. Kalau mau ditampilkan, kasih tahu.

**Soal CCTV:** kalau lu ingat waktu penelusurannya sekarang — misal "dari 3 hari jadi 15 menit" — itu bisa naik jadi statistik di bawah judul, dan dampaknya lebih besar daripada ditulis sebagai kalimat. Sekarang gua tulis "jauh lebih cepat" karena angka pastinya belum ada.
