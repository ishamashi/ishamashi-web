import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getVentures } from "@/lib/ventures";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "Produk dan inisiatif yang dibangun dan dimiliki sendiri — pengukuran audiens iklan, platform edukasi, dan alat bantu engineering.",
  alternates: { canonical: absoluteUrl("/ventures") },
};

export default function VenturesPage() {
  const ventures = getVentures();

  return (
    <section className="container mx-auto max-w-6xl py-24 px-4">
      <header className="mb-16 max-w-2xl">
        <h1 className="text-5xl font-bold tracking-tight mb-6">Ventures</h1>
        <p className="text-xl text-zinc-500 leading-relaxed">
          Yang dibangun untuk diri sendiri, bukan untuk klien — dan karena itu tidak punya kontrak
          yang bisa dijadikan alasan kalau berhenti di tengah jalan.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ventures.map((venture) => (
          <Link key={venture.metadata.slug} href={`/ventures/${venture.metadata.slug}`} className="group">
            <Card className="h-full flex flex-col transition-colors duration-200 border-zinc-200 dark:border-zinc-800 bg-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900/60">
              <CardHeader>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary" className="font-normal text-[11px]">
                      {venture.metadata.category}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="font-normal text-[11px] text-zinc-500 border-zinc-200 dark:border-zinc-800"
                    >
                      {venture.metadata.status}
                    </Badge>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5 text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors" />
                </div>

                <CardTitle className="text-xl font-semibold leading-tight tracking-tight group-hover:underline decoration-1 underline-offset-4">
                  {venture.metadata.title}
                </CardTitle>

                <p className="text-xs text-zinc-400 mt-1">
                  {venture.metadata.role} · {venture.metadata.founded}
                </p>
              </CardHeader>

              <CardContent className="flex flex-col flex-1">
                <p className="text-sm text-zinc-500 leading-relaxed line-clamp-3 mb-5">
                  {venture.metadata.summary}
                </p>

                {venture.metadata.stats && venture.metadata.stats.length > 0 && (
                  <div className="mt-auto flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                    {venture.metadata.stats.slice(0, 2).map((stat) => (
                      <div key={stat.label} className="flex items-baseline gap-1.5">
                        <span className="text-sm font-semibold tabular-nums tracking-tight leading-none">
                          {stat.value}
                        </span>
                        <span className="text-[10px] text-zinc-400 leading-tight">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
