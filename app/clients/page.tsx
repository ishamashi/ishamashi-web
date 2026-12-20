import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getClientsByTier, TIER_DESCRIPTION, TIER_LABEL } from "@/lib/clients";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Sistem yang dibangun untuk perusahaan di bidang aviasi, periklanan luar ruang, telekomunikasi, kesehatan, dan manufaktur.",
  alternates: { canonical: absoluteUrl("/clients") },
};

export default function ClientsPage() {
  const large = getClientsByTier("large");
  const medium = getClientsByTier("medium");
  const archive = getClientsByTier("archive");

  return (
    <section className="container mx-auto max-w-6xl py-24 px-4">
      <header className="mb-20 max-w-2xl">
        <h1 className="text-5xl font-bold tracking-tight mb-6">Clients</h1>
        <p className="text-xl text-zinc-500 leading-relaxed">
          Satu halaman per perusahaan, bukan per sistem — karena yang dibangun biasanya bukan satu
          aplikasi, tapi satu cara kerja.
        </p>
      </header>

      {/* --- KLIEN BESAR --- */}
      {large.length > 0 && (
        <div className="mb-20">
          <div className="flex items-baseline justify-between gap-4 mb-8">
            <h2 className="text-sm uppercase tracking-[0.18em] text-zinc-500">
              {TIER_LABEL.large}
            </h2>
            <p className="hidden sm:block text-xs text-zinc-400">{TIER_DESCRIPTION.large}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {large.map((client) => (
              <Link
                key={client.metadata.slug}
                href={`/clients/${client.metadata.slug}`}
                className="group"
              >
                <Card className="h-full flex flex-col transition-colors duration-200 border-zinc-200 dark:border-zinc-800 bg-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900/60">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex flex-wrap gap-1.5">
                        <Badge variant="secondary" className="font-normal text-[11px]">
                          {client.metadata.sector}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="font-normal text-[11px] text-zinc-500 border-zinc-200 dark:border-zinc-800"
                        >
                          {client.metadata.systems.length} sistem
                        </Badge>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5 text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors" />
                    </div>

                    <CardTitle className="text-xl font-semibold leading-tight tracking-tight group-hover:underline decoration-1 underline-offset-4">
                      {client.metadata.title}
                    </CardTitle>

                    <p className="text-xs text-zinc-400 mt-1">
                      {[client.metadata.location, client.metadata.period].filter(Boolean).join(" · ")}
                    </p>
                  </CardHeader>

                  <CardContent className="flex flex-col flex-1">
                    <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2 mb-5">
                      {client.metadata.summary}
                    </p>

                    {client.metadata.stats && client.metadata.stats.length > 0 && (
                      <div className="mt-auto grid grid-cols-3 gap-3 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                        {client.metadata.stats.slice(0, 3).map((stat) => (
                          <div key={stat.label}>
                            <p className="text-base font-semibold tabular-nums tracking-tight leading-none">
                              {stat.value}
                            </p>
                            <p className="text-[10px] leading-tight text-zinc-400 mt-1.5">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* --- KLIEN MENENGAH --- */}
      {medium.length > 0 && (
        <div className="mb-20">
          <div className="flex items-baseline justify-between gap-4 mb-8">
            <h2 className="text-sm uppercase tracking-[0.18em] text-zinc-500">
              {TIER_LABEL.medium}
            </h2>
            <p className="hidden sm:block text-xs text-zinc-400">{TIER_DESCRIPTION.medium}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {medium.map((client) => (
              <Link
                key={client.metadata.slug}
                href={`/clients/${client.metadata.slug}`}
                className="group"
              >
                <Card className="h-full flex flex-col transition-colors duration-200 border-zinc-100 dark:border-zinc-800 bg-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900/60">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[11px] tabular-nums text-zinc-400">
                        {client.metadata.period}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-base font-semibold leading-tight tracking-tight group-hover:underline decoration-1 underline-offset-4">
                      {client.metadata.title}
                    </CardTitle>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{client.metadata.sector}</p>
                  </CardHeader>

                  <CardContent className="flex flex-col flex-1">
                    <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 mb-4">
                      {client.metadata.summary}
                    </p>

                    {client.metadata.stats && client.metadata.stats.length > 0 && (
                      <div className="mt-auto flex items-baseline gap-1.5 border-t border-zinc-100 dark:border-zinc-800 pt-3">
                        <span className="text-sm font-semibold tabular-nums tracking-tight leading-none">
                          {client.metadata.stats[0].value}
                        </span>
                        <span className="text-[10px] text-zinc-400 leading-tight">
                          {client.metadata.stats[0].label}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* --- ARSIP --- */}
      {archive.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              {TIER_LABEL.archive}
            </h2>
            <div className="h-px bg-zinc-100 dark:bg-zinc-800 flex-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
            {archive.map((client) => (
              <Link
                key={client.metadata.slug}
                href={`/clients/${client.metadata.slug}`}
                className="group block"
              >
                <div className="px-3 py-2.5 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  <h3 className="font-medium text-xs text-zinc-500 group-hover:text-black dark:group-hover:text-white">
                    {client.metadata.title}
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">
                    {client.metadata.period} · {client.metadata.sector}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
