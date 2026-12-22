const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

/**
 * Tanggal dibaca dari string YYYY-MM-DD, bukan lewat new Date(), supaya tidak
 * bergeser sehari di zona waktu negatif.
 *
 * Dipakai halaman blog, halaman paper, PDF, dan kartu paper di beranda. Kalau
 * aturannya ditulis ulang di tiap tempat, cepat atau lambat formatnya menyimpang.
 */
export function formatDateID(value: string | undefined): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value ?? "");
  if (!match) return value ?? "";

  const [, year, month, day] = match;
  const index = Number(month) - 1;
  if (index < 0 || index > 11) return value ?? "";

  return `${Number(day)} ${MONTHS_ID[index]} ${year}`;
}
