import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, Coins, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { tools } from "@/lib/tool-catalog";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Open an AI image tool and revisit recent PixelForge jobs.",
};

export default function DashboardPage() {
  return (
    <AppShell active="dashboard">
      <main className="mx-auto max-w-[1500px] px-4 py-8 sm:px-7 sm:py-12">
        <section className="rounded-[2rem] bg-slate-950 px-7 py-8 text-white sm:px-10 sm:py-10">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-[#dfff63]">Good to see you</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em] sm:text-5xl">
                What are we making ready?
              </h1>
              <p className="mt-3 max-w-2xl text-white/55">
                Explore every tool first. Sign in only when you want to preserve
                results, use trial credits, or buy a pack.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/8 px-5 py-4 ring-1 ring-white/10">
              <Coins className="size-5 text-[#dfff63]" />
              <div>
                <p className="text-xs text-white/45">Available balance</p>
                <p className="font-semibold">5 credits</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="section-kicker">Your creative toolkit</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Start a new job</h2>
            </div>
            <span className="hidden text-sm text-slate-500 sm:block">Four focused tools</span>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {tools.map((tool, index) => (
              <Link key={tool.slug} href={`/tools/${tool.slug}`} className="group">
                <Card className="flex h-full min-h-64 flex-col p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/7">
                  <div className={`tool-icon tool-icon-${tool.accent}`}>
                    <Sparkles className="size-5" />
                  </div>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[.14em] text-slate-400">
                    {String(index + 1).padStart(2, "0")} · {tool.eyebrow}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">{tool.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{tool.description}</p>
                  <div className="mt-5 flex items-center justify-between text-sm font-semibold">
                    <span>From {tool.credits} cr</span>
                    <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
          <Card className="p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="section-kicker">Recent work</p>
                <h2 className="mt-2 text-xl font-semibold">Your job history</h2>
              </div>
              <Clock3 className="size-5 text-slate-400" />
            </div>
            <div className="mt-8 grid min-h-44 place-items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-center">
              <div className="max-w-sm px-6">
                <p className="font-semibold">No saved jobs yet</p>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Complete your first job, then sign in to keep results and reopen
                  them from any device.
                </p>
              </div>
            </div>
          </Card>
          <Card className="bg-[#dfff63] p-7">
            <p className="section-kicker">Trial balance</p>
            <p className="mt-7 text-5xl font-semibold tracking-[-.05em]">5</p>
            <p className="mt-1 font-semibold">introductory credits</p>
            <p className="mt-4 text-sm leading-6 text-slate-700">
              Enough for an HD cutout and two fast creative jobs.
            </p>
            <Link href="/login" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
              Sign in to claim <ArrowRight className="size-4" />
            </Link>
          </Card>
        </section>
      </main>
    </AppShell>
  );
}
