import type { ReactNode } from "react";

/**
 * Gambar alur perangkat AdMeasurement.
 *
 * Sebelumnya arsitektur ini ditulis sebagai diagram ASCII di dalam blok kode.
 * Itu terbaca, tapi membuat halaman paper terlihat seperti artikel blog. Versi
 * ini memisahkan dua jalur sensor secara visual supaya kebaca dalam sekali
 * pandang: apa yang dilihat kamera, dan apa yang ditangkap radio.
 */

function Node({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <div
      className={`border px-3 py-2.5 text-center text-[13px] font-medium leading-tight ${
        accent
          ? "border-blue-300 bg-blue-50/70 text-blue-900 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-200"
          : "border-zinc-300 bg-white text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
      }`}
    >
      {children}
    </div>
  );
}

function DownArrow({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center py-1 ${className}`} aria-hidden="true">
      <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-700" />
      <div className="h-1.5 w-1.5 rotate-45 border-b border-r border-zinc-300 dark:border-zinc-700" />
    </div>
  );
}

function LaneConnector({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-1 flex-col items-center ${className}`} aria-hidden="true">
      <div className="mt-2 min-h-5 w-px flex-1 bg-zinc-300 dark:bg-zinc-700" />
      <div className="h-1.5 w-1.5 rotate-45 border-b border-r border-zinc-300 dark:border-zinc-700" />
    </div>
  );
}

function RightArrow() {
  return (
    <div className="flex items-center" aria-hidden="true">
      <div className="h-px w-5 bg-zinc-300 dark:bg-zinc-700" />
      <div className="h-1.5 w-1.5 -rotate-45 border-b border-r border-zinc-300 dark:border-zinc-700" />
    </div>
  );
}

function Lane({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <div className="mb-3 text-[10px] uppercase tracking-[0.16em] text-zinc-400">{label}</div>
      {children}
    </div>
  );
}

export function SensorArchitecture() {
  return (
    <figure className="figure-ui my-14">
      <div className="border border-zinc-200 p-6 dark:border-zinc-800 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
          <Lane label="Jalur visual">
            <Node>Kamera CCTV</Node>
            <DownArrow />
            <Node>Raspberry Pi 5</Node>
            <DownArrow />
            <Node>Modul AI · 26 TOPS</Node>
            {/* Di layar sempit jalur ditumpuk, jadi garis ini akan terbaca
                seolah menuju jalur radio. Sembunyikan di sana. */}
            <LaneConnector className="hidden sm:flex" />
          </Lane>

          <Lane label="Jalur radio">
            <Node accent>Modul ESP</Node>
            <p className="mt-2 text-[11px] leading-snug text-zinc-500">
              Pemindaian WiFi dan Bluetooth di sekitar titik
            </p>
            <LaneConnector />
          </Lane>
        </div>

        <div className="mt-1">
          <Node>Agregat statistik</Node>
          <DownArrow />

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <Node>Modem</Node>
            <div className="flex justify-center">
              <RightArrow />
            </div>
            <Node>Server</Node>
          </div>
        </div>

        <p className="mt-5 text-center text-[11px] text-zinc-400">
          Video berhenti di perangkat. Yang dikirim hanya agregat.
        </p>
      </div>

      <figcaption className="mt-3 text-xs leading-relaxed text-zinc-500">
        <span className="font-medium text-blue-600 dark:text-blue-400">Gambar 1</span> — Dua jalur
        sensor bertemu di satu agregat sebelum dikirim. Kamera memberi klasifikasi objek; modul ESP
        memberi keberadaan yang tidak bergantung cahaya dan sudut pandang.
      </figcaption>
    </figure>
  );
}
