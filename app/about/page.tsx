import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowUpRight, Briefcase, Building2, Languages, Layers, Mail, MapPin } from "lucide-react";
import { AUTHOR, absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: "Background of Icho Ishamashi — Entrepreneur and Systems Operator in Bali working across property development, commercial infrastructure, and operational tech.",
  alternates: { canonical: absoluteUrl("/about") },
};

export default function AboutPage() {
  return (
    <section className="container mx-auto max-w-5xl py-20 px-4">
      {/* --- PART 1: EXECUTIVE HEADER & VENTURES --- */}
      <div className="mb-24">
        <header className="mb-16 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Icho Ishamashi.</h1>
          <h2 className="text-xl md:text-2xl font-medium text-zinc-600 dark:text-zinc-300 mb-6">Entrepreneur &amp; Systems Operator</h2>
          <div className="space-y-4 text-lg text-zinc-500 leading-relaxed">
            <p>
              I started out building software and network systems, then moved into what actually determines whether a business survives: <strong className="text-zinc-900 dark:text-zinc-100">operational structure, contract clarity, and margin discipline.</strong>
            </p>
            <p>Today, my work spans operational technology, commercial infrastructure, and private property ventures in Bali. My edge isn&apos;t any single tool—it&apos;s breaking down messy operational problems to their root cause and turning them into repeatable, financially sound systems.</p>
          </div>
        </header>

        {/* Ventures Grid */}
        <div>
          <h3 className="flex items-center text-xl font-bold mb-6">
            <Layers className="w-5 h-5 mr-2 text-zinc-700 dark:text-zinc-300" />
            Ventures &amp; Operations
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Flagship Venture (Full Width) */}
            <div className="md:col-span-2 p-6 md:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-zinc-200/80 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-900 dark:text-zinc-100">
                  <Building2 className="w-5 h-5" />
                </div>
                <Badge variant="outline">Active</Badge>
              </div>
              <h4 className="font-bold text-xl mb-1">PT Arta Pranala Karya</h4>
              <p className="text-xs text-zinc-500 mb-3 uppercase tracking-wider font-semibold">Principal &amp; Project Structuring · Property &amp; Commercial Infrastructure</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">Structuring and overseeing private residential and villa development projects and commercial IT/surveillance infrastructure (Network &amp; CCTV) in Jakarta &amp; Bali. Focused on structured contracts, budget and margin control, risk mitigation, and disciplined execution through local operating teams.</p>
            </div>

            {/* Venture 2 */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-zinc-200/80 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-900 dark:text-zinc-100">
                  <Building2 className="w-5 h-5" />
                </div>
                <Badge variant="outline">2024 — Present</Badge>
              </div>
              <h4 className="font-bold text-lg mb-1">AdMeasurement Venture</h4>
              <p className="text-xs text-zinc-500 mb-3 uppercase tracking-wider font-semibold">Founder · Hardware &amp; Location Data</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">Built and deployed custom AI-powered traffic counting units to license real-world impression metrics for OOH and DOOH media operators.</p>
            </div>

            {/* Venture 3 */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-zinc-200/80 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-900 dark:text-zinc-100">
                  <Building2 className="w-5 h-5" />
                </div>
                <Badge variant="outline">2020 — Present</Badge>
              </div>
              <h4 className="font-bold text-lg mb-1">Techne.ID</h4>
              <p className="text-xs text-zinc-500 mb-3 uppercase tracking-wider font-semibold">Founder · Tech Education</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">Online education platform and community providing structured learning paths in web systems and applied AI for builders in Indonesia.</p>
            </div>
          </div>
        </div>
      </div>

      <Separator className="mb-20" />

      {/* --- PART 2: SPLIT LAYOUT (PROFILE & OPERATING BACKGROUND) --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* LEFT COLUMN: STICKY PROFILE */}
        <div className="md:col-span-4 relative">
          <div className="space-y-8 md:sticky md:top-24">
            <div className="space-y-2">
              <h3 className="font-bold text-xl">Profile &amp; Contact</h3>
              <p className="text-sm text-zinc-500">Open to partnerships and real-world ventures with clear incentives.</p>
            </div>

            {/* Action Buttons (No CV download) */}
            <div className="flex flex-col gap-3">
              <Button asChild className="w-full justify-start" size="lg">
                <a href="mailto:icho.ishamashi@gmail.com">
                  <Mail className="w-4 h-4 mr-2" />
                  Start a Conversation
                </a>
              </Button>
              <Button variant="outline" asChild className="w-full justify-between" size="lg">
                <a href={AUTHOR.sameAs[0]} target="_blank" rel="noopener noreferrer">
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                </a>
              </Button>
              <Button variant="ghost" asChild className="w-full justify-between text-zinc-600 dark:text-zinc-400" size="lg">
                <Link href="/projects">
                  <span>View Selected Work</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                </Link>
              </Button>
            </div>

            <Separator />

            {/* Meta Details */}
            <div className="space-y-4 text-sm font-medium">
              <div className="flex items-center text-zinc-700 dark:text-zinc-300">
                <MapPin className="w-4 h-4 mr-3 text-zinc-400 shrink-0" />
                Bali, Indonesia (WITA / GMT+8)
              </div>
              <div className="flex items-center text-zinc-700 dark:text-zinc-300">
                <Languages className="w-4 h-4 mr-3 text-zinc-400 shrink-0" />
                Indonesian (Native), English (Professional)
              </div>
            </div>

            {/* Core Focus */}
            <div>
              <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-100 text-sm uppercase tracking-wide">Core Capabilities</h3>
              <div className="flex flex-wrap gap-2">
                {["Business Operations", "Systems Design", "Financial & Margin Control", "Root-Cause Analysis", "Project Structuring", "Commercial Infrastructure", "Contract Structuring"].map((tag) => (
                  <Badge key={tag} variant="secondary" className="font-normal bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CONDENSED OPERATING BACKGROUND */}
        <div className="md:col-span-8">
          <div className="mb-10 flex items-center">
            <Briefcase className="w-5 h-5 mr-3 text-zinc-900 dark:text-zinc-100" />
            <h3 className="text-2xl font-bold">Operating Background</h3>
          </div>

          <div className="border-l-2 border-zinc-200 dark:border-zinc-800 pl-8 space-y-14 relative">
            {/* Current Operational Role */}
            <div className="relative">
              <span className="absolute -left-[39px] top-1.5 h-5 w-5 rounded-full bg-white dark:bg-zinc-950 border-4 border-zinc-900 dark:border-zinc-100 shadow-sm" />
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-1">
                <h4 className="font-bold text-xl text-zinc-900 dark:text-zinc-50">IT Supervisor &amp; Systems Lead</h4>
                <span className="text-sm font-mono text-zinc-400 whitespace-nowrap bg-zinc-50 dark:bg-zinc-900 px-2 py-1 rounded">Jun 2024 — Present</span>
              </div>
              <div className="text-base font-semibold text-zinc-700 dark:text-zinc-300 mb-4">El Kabron Bali · Uluwatu</div>

              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4 text-sm md:text-base">Overseeing end-to-end technology operations, commercial network reliability, and internal systems for a high-traffic luxury hospitality venue.</p>
              <ul className="space-y-2 text-zinc-600 dark:text-zinc-400 text-sm list-disc ml-4 marker:text-zinc-300">
                <li>Lead day-to-day technical operations and supervise internal development and IT support personnel.</li>
                <li>Redesigned network, surveillance, and ticketing infrastructure to keep high-volume venue operations stable without costly downtime.</li>
                <li>Replaced fragmented manual workflows with measurable internal systems to improve cross-department efficiency.</li>
              </ul>
            </div>

            {/* Prior Leadership Phase (Condensed) */}
            <div className="relative">
              <span className="absolute -left-[39px] top-1.5 h-5 w-5 rounded-full bg-zinc-200 dark:bg-zinc-800 border-4 border-white dark:border-zinc-950" />
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-1">
                <h4 className="font-bold text-xl text-zinc-900 dark:text-zinc-50">Engineering &amp; Technical Leadership</h4>
                <span className="text-sm font-mono text-zinc-400 whitespace-nowrap">2022 — 2024</span>
              </div>
              <div className="text-base font-medium text-zinc-500 mb-4">FansFirst Tickets (Canada) · PT Lintas Media Danawa · Cognitiv Media</div>

              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4 text-sm md:text-base">Led distributed engineering teams (up to 7 engineers across Indonesia and North America) to restructure legacy systems and deliver commercial client platforms.</p>
              <ul className="space-y-2 text-zinc-600 dark:text-zinc-400 text-sm list-disc ml-4 marker:text-zinc-300">
                <li>Overhauled core backend architectures for a Canadian secondary ticketing marketplace and enterprise media clients to reduce operational bottlenecks.</li>
                <li>Managed delivery timelines, technical trade-offs, and team SOPs directly alongside business stakeholders.</li>
              </ul>
            </div>

            {/* Foundation Phase (Condensed) */}
            <div className="relative">
              <span className="absolute -left-[39px] top-1.5 h-5 w-5 rounded-full bg-zinc-200 dark:bg-zinc-800 border-4 border-white dark:border-zinc-950" />
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-1">
                <h4 className="font-bold text-xl text-zinc-900 dark:text-zinc-50">Software &amp; IoT Systems Foundation</h4>
                <span className="text-sm font-mono text-zinc-400 whitespace-nowrap">2019 — 2022</span>
              </div>
              <div className="text-base font-medium text-zinc-500 mb-4">PT Prisma Harapan · Playy.World (Singapore) · PT Konekthing Benda Pintar</div>

              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">Built full-stack commercial applications, ad-tech platforms, and IoT monitoring dashboards—the hands-on technical groundwork that now underpins how I evaluate and design business systems.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
