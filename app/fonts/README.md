# Font

`newsreader-latin-var.woff2` — Newsreader, variable (opsz 6–72, wght 200–800),
subset latin.

- Sumber: https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,200..800
- Lisensi: SIL Open Font License 1.1

Disimpan di repo dan dimuat lewat `next/font/local`. Jangan diganti kembali ke
`next/font/google`: Newsreader punya dua sumbu variabel, dan loader Turbopack
di Vercel gagal me-resolve modul font-nya sehingga build sesekali gagal.
