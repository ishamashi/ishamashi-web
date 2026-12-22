import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { FileText } from "lucide-react";
import { getBlogPosts } from "@/lib/blog";
import { getClients } from "@/lib/clients";
import { getVentures } from "@/lib/ventures";
import { getPapers } from "@/lib/papers";
import { extractOutline, readingTimeMinutes } from "@/lib/paper-outline";
import { formatDateID } from "@/lib/format-date";

export default function Home() {
  const latestPosts = getBlogPosts()
    .sort((a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime())
    .slice(0, 3);

  // Paper tampil satu saja: yang terbaru. Bentuknya sengaja dibedakan dari
  // catatan blog — paper adalah dokumen, jadi yang ditonjolkan judul, abstrak,
  // kerangka isi, dan angkanya; bukan baris tanggal bertumpuk seperti catatan.
  const latestPaper = getPapers()[0];
  const paperOutline = latestPaper
    ? extractOutline(latestPaper.content)
        .filter((entry) => entry.level === 2)
        .slice(0, 6)
    : [];
  const paperMinutes = latestPaper ? readingTimeMinutes(latestPaper.content) : 0;

  // Beranda bisa menampilkan klien dan venture sekaligus, jadi keduanya
  // disamakan dulu ke satu bentuk kartu.
  type FeaturedCard = {
    href: string;
    title: string;
    summary: string;
    label: string;
    period: string;
    stats?: { value: string; label: string }[];
    featured: number;
  };

  const featuredItems: FeaturedCard[] = [
    ...getClients()
      .filter((client) => typeof client.metadata.featured === "number")
      .map((client) => ({
        href: `/clients/${client.metadata.slug}`,
        title: client.metadata.title,
        summary: client.metadata.summary,
        label: client.metadata.sector,
        period: client.metadata.period ?? "",
        stats: client.metadata.stats,
        featured: client.metadata.featured as number,
      })),
    ...getVentures()
      .filter((venture) => typeof venture.metadata.featured === "number")
      .map((venture) => ({
        href: `/ventures/${venture.metadata.slug}`,
        title: venture.metadata.title,
        summary: venture.metadata.summary,
        label: venture.metadata.category,
        period: `Sejak ${venture.metadata.foundedLabel ?? venture.metadata.founded}`,
        stats: venture.metadata.stats,
        featured: venture.metadata.featured as number,
      })),
  ]
    .sort((a, b) => a.featured - b.featured)
    .slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* --- HERO SECTION --- */}
      <section className="container mx-auto max-w-6xl px-4 py-20 md:py-32 flex flex-col items-start gap-6">
        <Badge variant="outline" className="px-3 py-1.5 border-zinc-300 text-zinc-600 h-auto whitespace-normal text-left flex items-start max-w-full">
          <span className="leading-snug">Based in Bali, Indonesia</span>
        </Badge>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 max-w-4xl leading-tight">
          Building ventures that work <br className="hidden md:block" />
          <span className="text-zinc-500">operationally and financially.</span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-500 max-w-2xl leading-relaxed">I’m Icho Ishamashi. I build and operate businesses across operational tech, infrastructure, and property development in Bali. My focus is on the parts most people skip: digging into root problems, designing clean systems, and keeping the numbers disciplined.</p>

        <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
          <Button asChild size="lg" className="rounded-full px-8 w-full sm:w-auto">
            <Link href="/ventures">
              View Ventures <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8 w-full sm:w-auto">
            <Link href="https://wa.me/6281382614324" target="_blank" rel="noopener noreferrer">
              Start a Conversation
            </Link>
          </Button>
        </div>
      </section>

      {/* --- VENTURES & COLLABORATIONS STRIP --- */}
      <section className="border-y border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20">
        <div className="container mx-auto max-w-6xl px-4 py-10">
          <p className="text-center text-xs font-medium text-zinc-400 uppercase tracking-widest mb-8">Ventures &amp; Past Collaborations</p>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 text-center">
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">El Kabron Bali</span>
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">FansFirst.ca</span>
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">UrbanCounting</span>
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">Lintas Media Danawa</span>
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">Cognitiv Media</span>
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">Techne.ID</span>
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">Playy.World</span>
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">MCM</span>
            <span className="text-lg md:text-xl font-bold text-zinc-600 dark:text-zinc-400">GoroArena Sport</span>
          </div>
        </div>
      </section>

      {/* --- HOW I OPERATE (REPLACING "BEYOND THE CODE") --- */}
      <section className="container mx-auto max-w-6xl px-4 py-20 border-b border-zinc-100 dark:border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-bold tracking-tight mb-4">How I Operate.</h2>
            <p className="text-zinc-500 leading-relaxed text-sm md:text-base">Most businesses don&apos;t fail from a lack of effort—they leak money through patchwork fixes and messy execution. I focus on fixing the machine, not just the symptoms.</p>
          </div>

          <div className="md:col-span-8 space-y-8">
            <div className="group">
              <h3 className="text-lg md:text-xl font-semibold mb-2 flex items-center">
                <span className="w-2 h-2 rounded-full bg-zinc-300 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 transition-colors mr-3 shrink-0"></span>
                Root-Cause Problem Solving
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed pl-5 border-l border-zinc-200 dark:border-zinc-800 ml-1">Quick fixes hide bigger leaks. I dig into why operational bottlenecks happen in the first place, then restructure the workflow so the same problem doesn&apos;t keep eating time and margin.</p>
            </div>

            <div className="group">
              <h3 className="text-lg md:text-xl font-semibold mb-2 flex items-center">
                <span className="w-2 h-2 rounded-full bg-zinc-300 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 transition-colors mr-3 shrink-0"></span>
                Systems &amp; Execution Design
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed pl-5 border-l border-zinc-200 dark:border-zinc-800 ml-1">Turning complex moving parts into clear SOPs, clean accountability, and repeatable operations—whether it&apos;s commercial infrastructure, internal software, or on-the-ground property projects.</p>
            </div>

            <div className="group">
              <h3 className="text-lg md:text-xl font-semibold mb-2 flex items-center">
                <span className="w-2 h-2 rounded-full bg-zinc-300 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 transition-colors mr-3 shrink-0"></span>
                Financial &amp; Margin Discipline
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed pl-5 border-l border-zinc-200 dark:border-zinc-800 ml-1">Structuring budgets, contracts, and unit economics before capital moves. Every initiative is evaluated through cash flow, downside risk, and measurable return—not hype.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURED VENTURES & WORK --- */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 py-20 border-y border-zinc-100 dark:border-zinc-800">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-2">Ventures &amp; Selected Work</h2>
              <p className="text-zinc-500">Businesses, systems, and real-world projects I&apos;ve built or operated.</p>
            </div>
            <Link href="/clients" className="text-sm font-medium hover:underline hidden md:block">
              View all work →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredItems.map((item) => (
              <Link key={item.href} href={item.href} className="group">
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                  <CardHeader>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-mono text-zinc-400">{item.period}</span>
                      <ArrowRight className="w-5 h-5 text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors -rotate-45 group-hover:rotate-0" />
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-2">{item.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 mt-4">
                      <Badge variant="secondary" className="font-normal text-xs">
                        {item.label}
                      </Badge>
                      {item.stats?.slice(0, 2).map((stat) => (
                        <span key={stat.label} className="flex items-baseline gap-1.5">
                          <span className="text-sm font-semibold tabular-nums">{stat.value}</span>
                          <span className="text-[10px] text-zinc-400">{stat.label}</span>
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link href="/clients" className="text-sm font-medium hover:underline">
              View all work →
            </Link>
          </div>
        </div>
      </section>

      {/* --- PAPER TERBARU --- */}
      {latestPaper && (
        <section className="container mx-auto max-w-6xl px-4 py-20 border-b border-zinc-100 dark:border-zinc-800">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#60A5FA]">
                Paper terbaru
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">Dokumen, bukan catatan</h2>
            </div>
            <Link href="/papers" className="hidden text-sm font-medium hover:underline md:block">
              Semua paper →
            </Link>
          </div>

          <article className="group overflow-hidden rounded-2xl border border-zinc-200 transition-colors hover:border-[#2563EB]/40 dark:border-zinc-800 dark:hover:border-[#60A5FA]/40">
            <div className="grid gap-x-10 gap-y-8 p-6 md:p-10 lg:grid-cols-[minmax(0,1fr)_13rem]">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    {latestPaper.metadata.category}
                  </span>
                  <span aria-hidden>·</span>
                  <span>{latestPaper.metadata.status}</span>
                  <span aria-hidden>·</span>
                  <span>{formatDateID(latestPaper.metadata.publishedAt)}</span>
                  <span aria-hidden>·</span>
                  <span>{paperMinutes} menit baca</span>
                </div>

                <h3 className="paper-serif mt-4 max-w-2xl text-3xl font-medium leading-[1.15] tracking-tight md:text-[2.5rem]">
                  <Link
                    href={`/papers/${latestPaper.metadata.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {latestPaper.metadata.title}
                  </Link>
                </h3>

                <p className="mt-3 text-zinc-500">{latestPaper.metadata.subtitle}</p>

                <p className="paper-serif mt-5 line-clamp-3 max-w-2xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {latestPaper.metadata.abstract}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link
                    href={`/papers/${latestPaper.metadata.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]"
                  >
                    Baca paper <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`/papers/${latestPaper.metadata.slug}/pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors hover:text-black dark:hover:text-white"
                  >
                    <FileText className="h-4 w-4" /> PDF
                  </a>
                </div>
              </div>

              <aside className="lg:border-l lg:border-zinc-100 lg:pl-8 dark:lg:border-zinc-800">
                <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-400">Isi</p>
                <ol className="mt-3 space-y-1.5">
                  {paperOutline.map((entry) => (
                    <li key={entry.id} className="flex gap-2 text-xs leading-snug text-zinc-500">
                      <span className="tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                        {entry.number}
                      </span>
                      <span className="line-clamp-2">{entry.text}</span>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>

            {latestPaper.metadata.stats && latestPaper.metadata.stats.length > 0 && (
              <div className="grid grid-cols-2 gap-px border-t border-zinc-100 bg-zinc-100 md:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-800">
                {latestPaper.metadata.stats.map((stat) => (
                  <div key={stat.label} className="bg-white px-6 py-5 md:px-10 dark:bg-zinc-950">
                    <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
                    <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </article>

          <div className="mt-6 md:hidden">
            <Link href="/papers" className="text-sm font-medium hover:underline">
              Semua paper →
            </Link>
          </div>
        </section>
      )}

      {/* --- LATEST NOTES --- */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-2">Notes &amp; Perspectives</h2>
            <p className="text-zinc-500">Field notes on operations, capital discipline, and business systems.</p>
          </div>
          <Link href="/blog" className="text-sm font-medium hover:underline hidden md:block">
            Read all notes →
          </Link>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {latestPosts.map((post) => (
            <Link key={post.metadata.slug} href={`/blog/${post.metadata.slug}`} className="group py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 md:hover:bg-zinc-50 md:dark:hover:bg-zinc-900/50 md:-mx-4 md:px-4 rounded-xl transition-colors">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-mono text-zinc-400 mb-1">{post.metadata.publishedAt}</span>
                <h3 className="font-semibold text-lg group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">{post.metadata.title}</h3>
                <p className="text-zinc-500 text-sm max-w-xl line-clamp-1">{post.metadata.summary}</p>
              </div>
              <div className="flex items-center text-sm font-medium text-zinc-900 dark:text-zinc-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                Read Note <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Link href="/blog" className="text-sm font-medium hover:underline">
            Read all notes →
          </Link>
        </div>
      </section>

      {/* --- PHILOSOPHY SECTION --- */}
      <section className="container mx-auto max-w-6xl px-4 py-24">
        <div className="border-t border-zinc-200 dark:border-zinc-800 mb-16"></div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold tracking-widest text-zinc-400 uppercase mb-4">Core Philosophy</h2>
            <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
              Complexity is a liability.
              <br />
              Clarity is the asset.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Simple Systems Scale</h3>
              <p className="text-zinc-500 leading-relaxed text-sm">Over-engineering—whether in software, contracts, or team structures—slows everything down. The best system is the simplest one people actually follow.</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Numbers Over Noise</h3>
              <p className="text-zinc-500 leading-relaxed text-sm">Decisions shouldn’t run on hype or guesswork. Whether evaluating a venture or fixing operations, cash flow, margins, and downside risk come first.</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Skin in the Game</h3>
              <p className="text-zinc-500 leading-relaxed text-sm">Ideas are cheap; execution and accountability aren’t. I only build and partner on real-world ventures where incentives are aligned and value is tangible.</p>
            </div>

            <div className="flex flex-col justify-end mt-4 sm:mt-0">
              <p className="text-sm text-zinc-400 italic">
                Have a venture or problem worth discussing? <br />
                <a href="mailto:icho.ishamashi@gmail.com" className="text-zinc-900 dark:text-zinc-100 not-italic font-medium underline decoration-zinc-300 hover:decoration-zinc-900 dark:hover:decoration-zinc-100 underline-offset-4 transition-all">
                  Drop me a message.
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
