import Link from "next/link";
import {
  ArrowRight,
  Check,
  ImageIcon,
  Layers3,
  ShieldCheck,
  Sparkles,
  WandSparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { tools } from "@/lib/tool-catalog";

const toolIcons = [Layers3, Zap, WandSparkles, Sparkles];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
      <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-[#dfff63]">
        <Sparkles className="size-4" aria-hidden="true" />
      </span>
      <span>PixelForge</span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f2] text-slate-950">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a href="#tools" className="hover:text-slate-950">Tools</a>
          <a href="#how" className="hover:text-slate-950">How it works</a>
          <a href="#pricing" className="hover:text-slate-950">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/dashboard">Open workspace</Link>
          </Button>
        </div>
      </header>

      <section className="relative mx-auto max-w-7xl px-5 pb-18 pt-14 sm:px-8 sm:pt-22">
        <div className="absolute -right-20 top-0 -z-0 size-[34rem] rounded-full bg-[#dfff63]/30 blur-3xl" />
        <div className="relative z-10 grid items-center gap-14 lg:grid-cols-[1.03fr_.97fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200">
              <span className="size-2 rounded-full bg-lime-500" />
              Fast, private, outcome-first image tools
            </div>
            <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[.96] tracking-[-.055em] sm:text-7xl">
              Turn rough images into{" "}
              <span className="relative inline-block">
                ready.
                <span className="absolute -bottom-1 left-0 h-3 w-full -rotate-1 rounded-full bg-[#dfff63] -z-10" />
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Remove backgrounds, recover detail, polish photos, and generate fresh
              visuals—without installing another complicated editor.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="lime" size="lg">
                <Link href="/tools/background-remover">
                  Try background remover <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/dashboard">Explore all tools</Link>
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
              {["1 free preview", "No card required", "Files auto-expire"].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-lime-600" /> {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-8 -top-8 rounded-2xl bg-white p-4 shadow-xl shadow-slate-900/8 ring-1 ring-slate-200">
              <p className="text-xs font-semibold text-slate-500">PROCESSING TIME</p>
              <p className="mt-1 text-2xl font-semibold">8.4 sec</p>
            </div>
            <div className="overflow-hidden rounded-[2.5rem] bg-slate-950 p-3 shadow-2xl shadow-slate-900/20">
              <div className="checkerboard relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r-2 border-white/90">
                  <div className="h-full w-[200%] bg-[radial-gradient(circle_at_45%_42%,#fb923c_0,transparent_24%),linear-gradient(135deg,#312e81,#0f172a)]" />
                  <span className="absolute bottom-5 left-5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    Before
                  </span>
                </div>
                <div className="absolute inset-y-0 left-1/2 grid w-1/2 place-items-center">
                  <div className="relative">
                    <div className="size-40 rounded-[42%_58%_62%_38%/44%_38%_62%_56%] bg-gradient-to-br from-orange-300 via-rose-400 to-violet-700 shadow-2xl" />
                    <div className="absolute -right-2 top-4 size-16 rounded-full bg-[#dfff63] mix-blend-screen" />
                  </div>
                  <span className="absolute bottom-5 right-5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-950">
                    After
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-4 text-white">
                <div>
                  <p className="text-xs text-white/50">Output ready</p>
                  <p className="mt-0.5 text-sm font-semibold">Transparent PNG · 2400 × 1800</p>
                </div>
                <div className="grid size-10 place-items-center rounded-full bg-[#dfff63] text-slate-950">
                  <ArrowRight className="size-4" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-7 -right-5 rounded-2xl bg-[#dfff63] p-4 shadow-xl">
              <p className="text-xs font-semibold text-slate-600">CREDIT COST</p>
              <p className="mt-1 text-2xl font-semibold">1 credit</p>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="section-kicker">The useful four</p>
              <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
                One workspace. Four clear outcomes.
              </h2>
            </div>
            <p className="max-w-md text-slate-600">
              No model jargon. Pick what you want to fix and see the exact credit
              cost before anything runs.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {tools.map((tool, index) => {
              const Icon = toolIcons[index];
              return (
                <Link key={tool.slug} href={`/tools/${tool.slug}`} className="group">
                  <Card className="h-full overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8">
                    <div className="flex items-start justify-between">
                      <span className={`tool-icon tool-icon-${tool.accent}`}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold">
                        From {tool.credits} {tool.credits === 1 ? "credit" : "credits"}
                      </span>
                    </div>
                    <p className="mt-8 text-xs font-semibold uppercase tracking-[.16em] text-slate-400">
                      {tool.eyebrow}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                      {tool.name}
                    </h3>
                    <p className="mt-3 max-w-lg leading-7 text-slate-600">
                      {tool.description}
                    </p>
                    <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                      Open tool
                      <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how" className="bg-slate-950 py-22 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="section-kicker text-[#dfff63]">Simple by design</p>
          <div className="mt-4 grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
            <h2 className="text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
              From upload to download in three honest steps.
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [ImageIcon, "01", "Bring an image", "Drop, paste, or pick from mobile. We check it before processing."],
                [Sparkles, "02", "Choose the outcome", "See modes, dimensions, and the exact credit cost upfront."],
                [ShieldCheck, "03", "Keep the result", "Compare, download, or delete. Source files expire automatically."],
              ].map(([Icon, number, title, copy]) => {
                const StepIcon = Icon as typeof ImageIcon;
                return (
                  <div key={number as string} className="rounded-3xl bg-white/6 p-6 ring-1 ring-white/10">
                    <StepIcon className="size-5 text-[#dfff63]" />
                    <p className="mt-10 font-mono text-xs text-white/40">{number as string}</p>
                    <h3 className="mt-2 font-semibold">{title as string}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/55">{copy as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-[#dfff63] py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker">Pay for finished work</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">
              Credits that don’t expire while we validate the MVP.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-700">
              Start with a free preview. Sign up for five introductory credits,
              then top up only when PixelForge proves useful.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Starter", "₹99", "25 credits", "For a few polished exports"],
              ["Creator", "₹299", "100 credits", "Best value for repeat work"],
            ].map(([name, price, credits, note], index) => (
              <Card key={name} className={index ? "bg-slate-950 text-white border-slate-950" : ""}>
                <div className="p-7">
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="mt-6 text-4xl font-semibold tracking-tight">{price}</p>
                  <p className="mt-2 font-semibold">{credits}</p>
                  <p className={`mt-2 text-sm ${index ? "text-white/55" : "text-slate-500"}`}>{note}</p>
                  <Button asChild className="mt-7 w-full" variant={index ? "lime" : "default"}>
                    <Link href="/dashboard">Choose {name.toLowerCase()}</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Logo />
          <p className="text-sm text-slate-500">
            Built for useful results, honest pricing, and short-lived files.
          </p>
        </div>
      </footer>
    </main>
  );
}
