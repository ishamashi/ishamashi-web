/**
 * Gambar 2: pembagian waktu pengerjaan.
 *
 * Angkanya dari paper sendiri — 6 bulan total, 4 di antaranya trial and error
 * di lapangan. Bentuknya sengaja batang proporsional, bukan grafik rumit,
 * supaya perbandingan dua pertiga itu langsung terbaca.
 */

const TOTAL_BULAN = 6;

const TAHAP = [
  {
    label: "Perancangan, riset, dan perakitan",
    bulan: 2,
    bar: "bg-zinc-300 dark:bg-zinc-700",
  },
  {
    label: "Trial and error di lapangan",
    bulan: 4,
    bar: "bg-blue-600 dark:bg-blue-500",
  },
];

export function TimelineFigure() {
  return (
    <figure className="figure-ui my-12">
      <div className="space-y-4 border border-zinc-200 p-6 dark:border-zinc-800 sm:p-7">
        {TAHAP.map((tahap) => (
          <div
            key={tahap.label}
            className="grid grid-cols-1 items-center gap-x-4 gap-y-2 sm:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <p className="text-[12px] leading-snug text-zinc-600 dark:text-zinc-400">
              {tahap.label}
            </p>

            <div className="flex items-center gap-3">
              <div className="h-6 flex-1 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <div
                  className={`h-full ${tahap.bar}`}
                  style={{ width: `${(tahap.bulan / TOTAL_BULAN) * 100}%` }}
                />
              </div>
              <span className="w-16 shrink-0 text-[11px] tabular-nums text-zinc-500">
                {tahap.bulan} bulan
              </span>
            </div>
          </div>
        ))}

        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-[13rem_minmax(0,1fr)]">
          <span className="hidden sm:block" aria-hidden="true" />
          <div className="flex items-center gap-3">
            <div className="flex flex-1 justify-between border-t border-zinc-200 pt-1.5 text-[10px] tabular-nums text-zinc-400 dark:border-zinc-800">
              <span>0</span>
              <span>6 bulan</span>
            </div>
            <span className="w-16 shrink-0" aria-hidden="true" />
          </div>
        </div>
      </div>

      <figcaption className="mt-3 text-xs leading-relaxed text-zinc-500">
        <span className="font-medium text-blue-600 dark:text-blue-400">Gambar 2</span> — Waktu
        terbagi tidak rata: dua pertiga pengerjaan habis di lapangan, bukan di meja kerja.
      </figcaption>
    </figure>
  );
}
