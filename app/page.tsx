import Link from "next/link";
import {
  ArrowRight,
  Check,
  Download,
  Layers3,
  Menu,
  MousePointer2,
  Play,
  Scissors,
  Sparkles,
  Star,
  Upload,
  Video,
  WandSparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const featuredTools = [
  {
    name: "Remove background",
    slug: "background-remover",
    note: "Transparent PNG",
    cost: "Preview free · HD 1 credit",
    icon: Scissors,
    visual: "cutout",
    tone: "bg-[#efffb3]",
  },
  {
    name: "Upscale any image",
    slug: "image-upscaler",
    note: "2× or 4× detail",
    cost: "From 2 credits",
    icon: Zap,
    visual: "upscale",
    tone: "bg-[#e9e1ff]",
  },
  {
    name: "Erase distractions",
    slug: "object-remover",
    note: "Brush, remove, done",
    cost: "From 3 credits",
    icon: Layers3,
    visual: "erase",
    tone: "bg-[#ffdeda]",
  },
  {
    name: "Polish portraits",
    slug: "face-enhancer",
    note: "Natural face detail",
    cost: "From 2 credits",
    icon: Sparkles,
    visual: "portrait",
    tone: "bg-[#ffe8b8]",
  },
  {
    name: "Generate a campaign",
    slug: "ai-image-generator",
    note: "Prompt to visual",
    cost: "From 2 credits",
    icon: WandSparkles,
    visual: "generate",
    tone: "bg-[#dceaff]",
  },
  {
    name: "Turn image into video",
    slug: "image-to-video",
    note: "Motion in one click",
    cost: "From 8 credits",
    icon: Video,
    visual: "motion",
    tone: "bg-[#dff7f2]",
  },
] as const;

const plans = [
  {
    name: "Starter",
    price: "$12",
    credits: "120 credits",
    note: "For quick fixes and occasional posts",
    features: ["About 120 HD cutouts", "Up to 60 image enhancements", "Full-resolution downloads"],
    featured: false,
  },
  {
    name: "Creator",
    price: "$29",
    credits: "360 credits",
    note: "For weekly content and client work",
    features: ["3× more creation room", "Image + short video tools", "Priority processing"],
    featured: true,
  },
  {
    name: "Studio",
    price: "$59",
    credits: "900 credits",
    note: "For high-volume creative teams",
    features: ["Best credit value", "Pro-quality processing", "Shared production allowance"],
    featured: false,
  },
] as const;

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label="PixelForge home">
      <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-[#dfff63]">
        <Sparkles className="size-4" aria-hidden="true" />
      </span>
      <span>PixelForge</span>
    </Link>
  );
}

function ToolPreview({ visual }: { visual: (typeof featuredTools)[number]["visual"] }) {
  if (visual === "cutout") {
    return (
      <div className="checkerboard relative h-full overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-[46%] bg-[url('/og.png')] bg-[length:265%_100%] bg-right opacity-75" />
        <div className="absolute bottom-[-18%] right-[9%] h-[104%] w-[48%] rounded-[50%_50%_42%_44%] bg-gradient-to-br from-orange-400 via-orange-500 to-violet-700 shadow-2xl" />
        <div className="absolute inset-y-0 left-[46%] w-px bg-white shadow-[0_0_0_1px_rgba(15,23,42,.12)]" />
        <span className="absolute bottom-3 left-3 rounded-full bg-slate-950/75 px-2.5 py-1 text-[10px] font-semibold text-white">Before</span>
        <span className="absolute bottom-3 right-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold">PNG</span>
      </div>
    );
  }

  if (visual === "upscale") {
    return (
      <div className="relative h-full bg-[url('/og.png')] bg-[length:230%_100%] bg-right">
        <div className="absolute inset-y-0 left-0 w-1/2 backdrop-blur-[4px]" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white" />
        <span className="absolute left-[calc(50%-1.75rem)] top-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold shadow">4×</span>
        <div className="absolute bottom-3 right-3 rounded-xl bg-slate-950/80 px-3 py-2 text-white backdrop-blur">
          <p className="text-[9px] text-white/55">OUTPUT</p>
          <p className="text-xs font-semibold">4096 × 4096</p>
        </div>
      </div>
    );
  }

  if (visual === "erase") {
    return (
      <div className="relative h-full bg-[linear-gradient(145deg,#f5b7a5,#8054a8)]">
        <div className="absolute bottom-0 left-[12%] h-[78%] w-[70%] rounded-t-[48%] bg-[#f5d1a6] shadow-2xl" />
        <div className="absolute bottom-[18%] right-[11%] size-16 rounded-full border-2 border-dashed border-white bg-rose-500/60" />
        <MousePointer2 className="absolute bottom-[9%] right-[4%] size-6 fill-white text-slate-950" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold">Brush selection</span>
      </div>
    );
  }

  if (visual === "portrait") {
    return (
      <div className="relative h-full overflow-hidden bg-gradient-to-br from-[#f0b993] via-[#d6888e] to-[#452f65]">
        <div className="absolute -bottom-8 left-1/2 h-[130%] w-[60%] -translate-x-1/2 rounded-[48%_48%_35%_35%] bg-gradient-to-b from-[#402533] via-[#d09a78] to-[#211827] shadow-2xl" />
        <Sparkles className="absolute right-[12%] top-[18%] size-8 text-[#dfff63]" />
        <div className="absolute bottom-3 left-3 right-3 flex justify-between rounded-xl bg-slate-950/75 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur">
          <span>Natural</span><span>Face detail +42%</span>
        </div>
      </div>
    );
  }

  if (visual === "generate") {
    return (
      <div className="relative grid h-full grid-cols-2 gap-1 bg-slate-950 p-1">
        <div className="rounded-l-[1.2rem] bg-gradient-to-br from-cyan-200 via-blue-500 to-violet-900" />
        <div className="rounded-r-[1.2rem] bg-gradient-to-br from-[#dfff63] via-orange-400 to-fuchsia-700" />
        <div className="absolute bottom-3 left-1/2 w-[82%] -translate-x-1/2 rounded-xl bg-white/90 px-3 py-2 text-[10px] font-medium shadow-lg backdrop-blur">
          “Editorial product shot, electric color…”
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full overflow-hidden bg-[url('/og.png')] bg-[length:245%_100%] bg-right">
      <div className="absolute inset-0 bg-slate-950/10" />
      <div className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-950 shadow-xl">
        <Play className="ml-1 size-5 fill-current" />
      </div>
      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-full bg-slate-950/75 px-2.5 py-2">
        <Play className="size-3 fill-white text-white" />
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
          <div className="h-full w-[62%] rounded-full bg-[#dfff63]" />
        </div>
        <span className="text-[9px] font-semibold text-white">0:04</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f4ee] text-slate-950">
      <header className="relative z-50 mx-auto flex max-w-[90rem] items-center justify-between px-5 py-4 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex" aria-label="Main navigation">
          <a href="#tools" className="hover:text-slate-950">Popular tools</a>
          <a href="#video" className="hover:text-slate-950">Video</a>
          <a href="#pricing" className="hover:text-slate-950">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/tools">Start creating <ArrowRight className="size-3.5" /></Link>
          </Button>
          <button className="grid size-9 place-items-center rounded-full sm:hidden" aria-label="Open menu">
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      <section className="relative px-5 pb-16 pt-7 sm:px-8 sm:pb-24 sm:pt-16">
        <div className="absolute left-[12%] top-[8%] h-80 w-80 rounded-full bg-[#dfff63]/45 blur-3xl" />
        <div className="relative mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-semibold shadow-sm ring-1 ring-black/5 backdrop-blur">
              <span className="size-2 rounded-full bg-lime-500" />
              Your first preview is on us
            </div>
            <h1 className="max-w-3xl text-balance text-[3.25rem] font-semibold leading-[.91] tracking-[-.065em] sm:text-7xl lg:text-[5.6rem]">
              Make it look <span className="relative whitespace-nowrap">finished.<span className="absolute -bottom-1 left-0 -z-10 h-4 w-full -rotate-1 rounded-full bg-[#dfff63]" /></span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
              Drop in a photo. Get the clean product cutout, sharper portrait,
              polished campaign visual, or moving clip you actually needed.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="lime" size="lg">
                <Link href="/tools/background-remover">Drop an image <Upload className="size-4" /></Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/tools">See every tool</Link>
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-lime-600" /> No card for preview</span>
              <span className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-lime-600" /> Cost shown before processing</span>
            </div>
          </div>

          <div className="relative min-h-[30rem] sm:min-h-[38rem]">
            <div className="absolute -right-12 top-10 h-[84%] w-[82%] rotate-3 rounded-[3rem] bg-[#dfff63]" />
            <div className="absolute left-[2%] top-[5%] z-20 w-[34%] -rotate-6 overflow-hidden rounded-[1.6rem] border-[6px] border-white bg-violet-200 shadow-2xl">
              <div className="aspect-[3/4] bg-[url('/og.png')] bg-[length:310%_100%] bg-right" />
              <div className="flex items-center justify-between bg-white px-3 py-3 text-[10px] font-semibold">
                <span>ORIGINAL.JPG</span><span className="text-slate-400">4.2 MB</span>
              </div>
            </div>
            <div className="absolute right-0 top-0 z-10 w-[76%] overflow-hidden rounded-[2rem] bg-slate-950 p-2.5 shadow-2xl sm:rounded-[2.8rem] sm:p-3">
              <div className="checkerboard relative aspect-[4/3] overflow-hidden rounded-[1.5rem] sm:rounded-[2.2rem]">
                <div className="absolute -bottom-[18%] left-[20%] h-[112%] w-[62%] rounded-[48%_50%_40%_42%] bg-gradient-to-br from-orange-400 via-orange-500 to-violet-800 shadow-2xl" />
                <div className="absolute right-[15%] top-[16%] size-20 rounded-full bg-[#dfff63] mix-blend-screen" />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold">BACKGROUND REMOVED</span>
              </div>
              <div className="flex items-center justify-between px-3 py-3 text-white sm:px-5 sm:py-4">
                <div>
                  <p className="text-[10px] text-white/45">READY TO DOWNLOAD</p>
                  <p className="mt-1 text-xs font-semibold sm:text-sm">Transparent PNG · 2400 px</p>
                </div>
                <span className="grid size-9 place-items-center rounded-full bg-[#dfff63] text-slate-950"><Download className="size-4" /></span>
              </div>
            </div>
            <div className="absolute bottom-[4%] left-[15%] z-30 rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-black/5 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[#efffb3]"><Sparkles className="size-4" /></span>
                <div><p className="text-[10px] font-semibold text-slate-400">FINISHED IN</p><p className="text-lg font-bold">8.4 seconds</p></div>
              </div>
            </div>
            <div className="absolute bottom-[12%] right-[-2%] z-30 hidden rounded-full bg-violet-200 px-4 py-3 text-sm font-bold shadow-xl sm:block">
              1 credit
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[90rem] flex-col items-center gap-5 border-b border-slate-200 px-5 py-7 sm:flex-row sm:justify-between sm:px-8">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Trusted by creative teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-base font-semibold tracking-tight text-slate-400 sm:gap-x-10">
            <span>NORTHSTAR</span><span>Sunday®</span><span>FORM/01</span><span>ARC STUDIO</span><span>BAZAAR</span>
          </div>
        </div>
        <div className="mx-auto grid max-w-[90rem] grid-cols-2 gap-px bg-slate-200 sm:grid-cols-4">
          {[
            ["12,400+", "creators represented"],
            ["680K+", "example exports"],
            ["4.9/5", "sample rating"],
            ["8.4 sec", "typical preview"],
          ].map(([value, label]) => (
            <div key={label} className="bg-white px-5 py-7 text-center sm:py-9">
              <p className="text-2xl font-semibold tracking-tight sm:text-3xl">{value}</p>
              <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
            </div>
          ))}
        </div>
        <p className="pb-3 text-center text-[10px] text-slate-400">Placeholder logos and social-proof metrics for design preview — replace with verified production data before launch.</p>
      </section>

      <section id="tools" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[90rem]">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="section-kicker">Start with the outcome</p>
              <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-.045em] sm:text-6xl">See what each tool gives you.</h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/tools">Browse all 17 tools <ArrowRight className="size-4" /></Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className={`group overflow-hidden rounded-[2rem] border border-black/8 ${tool.tone} p-2 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10 ${index === 0 ? "md:col-span-2 xl:col-span-1" : ""}`}
                >
                  <div className="h-60 overflow-hidden rounded-[1.55rem] bg-white shadow-sm">
                    <ToolPreview visual={tool.visual} />
                  </div>
                  <div className="flex items-start justify-between gap-4 px-4 pb-4 pt-5">
                    <div className="flex gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/75"><Icon className="size-4.5" /></span>
                      <div>
                        <h3 className="font-semibold">{tool.name}</h3>
                        <p className="mt-1 text-xs text-slate-600">{tool.note} · {tool.cost}</p>
                      </div>
                    </div>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-slate-950 text-white transition group-hover:translate-x-1">
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="video" className="relative bg-slate-950 px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="absolute left-[-10%] top-[-15%] size-[34rem] rounded-full bg-violet-700/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-[.65fr_1.35fr] lg:items-center">
          <div>
            <p className="section-kicker text-[#dfff63]">Still → moving</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-.045em] sm:text-6xl">Your images already have a next scene.</h2>
            <p className="mt-5 max-w-md leading-7 text-white/55">Animate a product shot, generate a short social clip, improve footage, or add readable captions.</p>
            <Button asChild variant="lime" size="lg" className="mt-8">
              <Link href="/tools/image-to-video">Animate an image <Play className="size-4 fill-current" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-3 items-center gap-3 sm:gap-5">
            {[
              ["Product motion", "bg-gradient-to-b from-orange-300 via-orange-500 to-violet-900", "-rotate-6"],
              ["Cinematic clip", "bg-[url('/og.png')] bg-[length:315%_100%] bg-right", "translate-y-5"],
              ["Auto captions", "bg-gradient-to-b from-sky-300 via-blue-500 to-slate-900", "rotate-6"],
            ].map(([name, visual, transform], index) => (
              <Link key={name} href={index === 2 ? "/tools/automatic-subtitles" : "/tools/image-to-video"} className={`group relative aspect-[9/16] overflow-hidden rounded-[1.4rem] border border-white/10 ${visual} ${transform} shadow-2xl transition hover:rotate-0 hover:translate-y-0 sm:rounded-[2rem]`}>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
                {index === 0 && <div className="absolute bottom-[18%] left-[15%] h-[52%] w-[70%] rounded-[48%_52%_45%_45%] bg-gradient-to-br from-[#dfff63] to-orange-500 shadow-2xl" />}
                {index === 2 && <div className="absolute left-1/2 top-[22%] h-[42%] w-[54%] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-[#f2be99] to-[#482f54]" />}
                <span className="absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-white text-slate-950 sm:left-5 sm:top-5 sm:size-11"><Play className="ml-0.5 size-4 fill-current" /></span>
                {index === 2 && <span className="absolute left-1/2 top-[57%] w-[86%] -translate-x-1/2 bg-white px-2 py-1.5 text-center text-[8px] font-bold text-slate-950 sm:text-xs">CREATE WITHOUT THE BUSYWORK</span>}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5">
                  <p className="text-[10px] font-semibold text-white/55">0:05 PREVIEW</p>
                  <p className="mt-1 text-xs font-semibold sm:text-sm">{name}</p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/25"><div className="h-full w-[58%] rounded-full bg-[#dfff63]" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#dfff63] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
          <div>
            <p className="section-kicker">No tutorial needed</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-.045em] sm:text-6xl">Drop a file. See the cost. Get the result.</h2>
            <p className="mt-5 max-w-md leading-7 text-slate-700">Every tool opens to the same familiar workspace, so the next edit feels obvious too.</p>
          </div>
          <div className="relative rounded-[2rem] bg-white p-3 shadow-2xl shadow-lime-900/15 sm:rounded-[2.8rem] sm:p-5">
            <div className="grid overflow-hidden rounded-[1.5rem] border border-slate-200 sm:grid-cols-[.85fr_1.15fr] sm:rounded-[2rem]">
              <div className="border-b border-slate-200 p-5 sm:border-b-0 sm:border-r sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold"><span className="grid size-7 place-items-center rounded-lg bg-[#efffb3]">1</span> Background remover</div>
                <Link href="/tools/background-remover" className="mt-5 grid min-h-52 place-items-center rounded-2xl border-2 border-dashed border-slate-300 bg-[#fafaf7] text-center transition hover:border-slate-950">
                  <span><Upload className="mx-auto size-7" /><span className="mt-3 block text-sm font-semibold">Drop, paste, or choose an image</span><span className="mt-1 block text-xs text-slate-400">JPG, PNG or WebP</span></span>
                </Link>
              </div>
              <div className="checkerboard relative min-h-72 overflow-hidden sm:min-h-[25rem]">
                <div className="absolute -bottom-[15%] left-1/2 h-[105%] w-[60%] -translate-x-1/2 rounded-[48%_48%_42%_42%] bg-gradient-to-br from-orange-400 via-orange-500 to-violet-800 shadow-2xl" />
                <div className="absolute left-4 top-4 rounded-xl bg-white px-3 py-2 shadow">
                  <p className="text-[9px] font-semibold text-slate-400">COST BEFORE RUNNING</p><p className="mt-0.5 text-sm font-bold">1 credit</p>
                </div>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white">Download PNG <Download className="size-3.5" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f4ee] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[90rem]">
          <div className="max-w-3xl">
            <p className="section-kicker">Creator reactions</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-.045em] sm:text-6xl">The result is the sales pitch.</h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {[
              ["“The cutout kept the tiny product edges. I was in Canva with the finished PNG before my coffee cooled.”", "Maya", "E-commerce designer", "from-orange-300 to-rose-600"],
              ["“I fixed a week of thumbnail photos in one sitting. The credit cost was clear before every export.”", "Jon", "Video creator", "from-sky-300 to-violet-700"],
              ["“The portrait stayed natural. It looked sharper, not like a different person.”", "Ana", "Freelance photographer", "from-[#dfff63] to-emerald-700"],
            ].map(([quote, name, role, avatar]) => (
              <article key={name} className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-black/5 sm:p-8">
                <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="size-4 fill-current" />)}</div>
                <blockquote className="mt-7 text-xl font-medium leading-8 tracking-tight">{quote}</blockquote>
                <div className="mt-8 flex items-center gap-3">
                  <span className={`size-11 rounded-full bg-gradient-to-br ${avatar}`} />
                  <div><p className="text-sm font-semibold">{name}</p><p className="text-xs text-slate-500">{role}</p></div>
                </div>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[.12em] text-slate-300">Sample testimonial · replace before launch</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[90rem]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker">Simple monthly credits</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-.045em] sm:text-6xl">Pick your creative pace.</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">Preview an image before paying. Plans start at $12 for full-resolution exports and AI generation. Placeholder pricing for your review.</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl gap-5 lg:grid-cols-3 lg:items-center">
            {plans.map((plan) => (
              <article key={plan.name} className={`relative rounded-[2rem] border p-7 sm:p-8 ${plan.featured ? "border-slate-950 bg-slate-950 text-white shadow-2xl lg:py-11" : "border-slate-200 bg-[#fafaf7]"}`}>
                {plan.featured && <span className="absolute right-6 top-0 -translate-y-1/2 rounded-full bg-[#dfff63] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-slate-950">Most popular</span>}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${plan.featured ? "bg-white/10 text-white/70" : "bg-white text-slate-500"}`}>{plan.credits}</span>
                </div>
                <div className="mt-8 flex items-end gap-1"><span className="text-5xl font-semibold tracking-[-.05em]">{plan.price}</span><span className={`pb-1 text-sm ${plan.featured ? "text-white/45" : "text-slate-400"}`}>/month</span></div>
                <p className={`mt-3 text-sm ${plan.featured ? "text-white/55" : "text-slate-500"}`}>{plan.note}</p>
                <Button asChild variant={plan.featured ? "lime" : "default"} size="lg" className="mt-8 w-full">
                  <Link href="/dashboard">Choose {plan.name}</Link>
                </Button>
                <div className={`my-7 h-px ${plan.featured ? "bg-white/10" : "bg-slate-200"}`} />
                <ul className="space-y-4 text-sm">
                  {plan.features.map((feature) => <li key={feature} className="flex gap-2.5"><Check className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-[#dfff63]" : "text-lime-600"}`} />{feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-7 text-center text-xs text-slate-400">Need one result first? One anonymous low-resolution preview is available before signup; HD exports use credits.</p>
        </div>
      </section>

      <section className="bg-violet-200 px-5 py-16 sm:px-8 sm:py-24">
        <div className="relative mx-auto max-w-[90rem] overflow-hidden rounded-[2.5rem] bg-slate-950 px-6 py-14 text-white sm:px-12 sm:py-20">
          <div className="absolute -right-24 -top-36 size-[32rem] rounded-full bg-[#dfff63] opacity-90" />
          <div className="absolute -bottom-32 right-[18%] size-[22rem] rounded-full bg-violet-600 opacity-75" />
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-[-.05em] sm:text-6xl">Bring the rough image. Leave with the finished one.</h2>
            <Button asChild variant="lime" size="lg" className="mt-8">
              <Link href="/tools">Start with a free preview <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-[#f5f4ee] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
            <Link href="/tools">All tools</Link><a href="#pricing">Pricing</a><Link href="/login">Sign in</Link>
          </div>
          <p className="text-xs text-slate-400">© 2026 PixelForge</p>
        </div>
      </footer>
    </main>
  );
}
