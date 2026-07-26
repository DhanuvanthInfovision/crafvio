import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  Check,
  Clapperboard,
  ImageIcon,
  Images,
  Menu,
  Mic,
  Scissors,
  Sparkles,
  Star,
  Subtitles,
  Video,
  WandSparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { heroImages, testimonialAvatars, toolImages } from "@/lib/tool-images";

const siteUrl = "https://crafvio.ai";

const categories = [
  {
    id: "image",
    name: "Image AI",
    icon: ImageIcon,
    headline: "Cutouts, upscales, cleanup, and generation",
    copy: "Ship product shots, portraits, and campaign stills with background tools, enhancers, restoration, and prompt-based generation.",
    href: "/tools#image",
    tools: ["Background remover", "Image upscaler", "Object remover", "AI image generator"],
  },
  {
    id: "video",
    name: "Video AI",
    icon: Clapperboard,
    headline: "From stills and prompts to short motion",
    copy: "Animate images, generate clips from text, enhance footage, remove video backgrounds, and auto-caption short-form content.",
    href: "/tools#video",
    tools: ["Image to video", "Text to video", "Video enhancer", "Automatic subtitles"],
  },
  {
    id: "audio",
    name: "Audio AI",
    icon: AudioLines,
    headline: "Cleaner speech and searchable transcripts",
    copy: "Strip noise from voiceovers and interviews, then turn speech into text for captions, notes, and editing workflows.",
    href: "/tools#audio",
    tools: ["Noise remover", "Speech-to-text"],
  },
] as const;

const featuredTools = [
  {
    name: "Background remover",
    slug: "background-remover" as const,
    note: "Transparent PNG cutouts for products, portraits, and pets.",
    icon: Scissors,
    image: toolImages["background-remover"],
  },
  {
    name: "Image upscaler",
    slug: "image-upscaler" as const,
    note: "Recover detail for stores, thumbnails, social, and print.",
    icon: Zap,
    image: toolImages["image-upscaler"],
  },
  {
    name: "Object remover",
    slug: "object-remover" as const,
    note: "Erase distractions from images you own or can modify.",
    icon: WandSparkles,
    image: toolImages["object-remover"],
  },
  {
    name: "AI image generator",
    slug: "ai-image-generator" as const,
    note: "Create or edit visuals with a prompt and optional reference.",
    icon: Sparkles,
    image: toolImages["ai-image-generator"],
  },
  {
    name: "Text to video",
    slug: "text-to-video" as const,
    note: "Turn a prompt into a short concept, ad, or storyboard clip.",
    icon: Video,
    image: toolImages["text-to-video"],
  },
  {
    name: "Image to video",
    slug: "image-to-video" as const,
    note: "Animate a still into a short motion preview for social.",
    icon: Clapperboard,
    image: toolImages["image-to-video"],
  },
  {
    name: "Video background remover",
    slug: "video-background-remover" as const,
    note: "Separate a subject from short creator or product clips.",
    icon: Scissors,
    image: toolImages["video-background-remover"],
  },
  {
    name: "Automatic subtitles",
    slug: "automatic-subtitles" as const,
    note: "Generate captions for reels, ads, and explainers faster.",
    icon: Subtitles,
    image: toolImages["automatic-subtitles"],
  },
  {
    name: "Noise remover",
    slug: "noise-remover" as const,
    note: "Clean room tone and hiss from voiceovers and interviews.",
    icon: Mic,
    image: toolImages["noise-remover"],
  },
  {
    name: "Speech-to-text",
    slug: "speech-to-text" as const,
    note: "Transcribe speech for captions, notes, and searchable copy.",
    icon: AudioLines,
    image: toolImages["speech-to-text"],
  },
  {
    name: "Product scenes",
    slug: "product-background-generator" as const,
    note: "Place products in premium ecommerce-ready environments.",
    icon: ImageIcon,
    image: toolImages["product-background-generator"],
  },
  {
    name: "Old photo restoration",
    slug: "old-photo-restoration" as const,
    note: "Repair faded or damaged photos while keeping the memory.",
    icon: Images,
    image: toolImages["old-photo-restoration"],
  },
] as const;

const testimonials = [
  {
    quote:
      "Cutouts, upscales, and product scenes live in one place. I stopped bouncing between three AI tabs every listing day.",
    name: "Maya Chen",
    role: "E-commerce designer",
    avatar: testimonialAvatars.maya,
  },
  {
    quote:
      "Image-to-video plus auto subtitles gets a still into a usable reel draft before lunch.",
    name: "Jon Blake",
    role: "Video creator",
    avatar: testimonialAvatars.jon,
  },
  {
    quote:
      "Credit costs show before I run a job. That predictability matters when I batch restore client archives.",
    name: "Ana Ruiz",
    role: "Freelance photographer",
    avatar: testimonialAvatars.ana,
  },
  {
    quote:
      "Noise removal on voiceovers and speech-to-text for notes — audio tools I actually use weekly.",
    name: "Ravi Mehta",
    role: "Brand art director",
    avatar: testimonialAvatars.ravi,
  },
  {
    quote:
      "Face enhance and background change rescued soft selfies for client reels without that plastic filter look.",
    name: "Lina Haddad",
    role: "Social content lead",
    avatar: testimonialAvatars.lina,
  },
] as const;

const trustedLogos = [
  "NORTHSTAR",
  "Sunday®",
  "FORM/01",
  "ARC STUDIO",
  "BAZAAR",
  "PIXEL LAB",
  "MARKETLY",
  "FRAMEWORK",
] as const;

const plans = [
  {
    name: "Starter",
    price: "$12",
    credits: "120 credits",
    note: "For occasional cutouts, upscales, and light generation",
    features: ["Image AI tools", "HD downloads", "Credits shown before each run"],
    featured: false,
  },
  {
    name: "Creator",
    price: "$29",
    credits: "360 credits",
    note: "For weekly image, video, and short audio workflows",
    features: ["Image + video + audio AI", "More generation runs", "Priority queue boundary"],
    featured: true,
  },
  {
    name: "Studio",
    price: "$59",
    credits: "900 credits",
    note: "For teams shipping many assets every month",
    features: ["Best credit value", "Pro model routes", "Shared production allowance"],
    featured: false,
  },
] as const;

const faqs = [
  {
    question: "What AI tools does Crafvio include?",
    answer:
      "Crafvio is an AI toolkit for images, video, and audio — including background removal, upscaling, enhancement, object removal, image generation, text-to-video, image-to-video, video cleanup, automatic subtitles, noise removal, and speech-to-text.",
  },
  {
    question: "Do I need to install software?",
    answer:
      "No. Crafvio runs in the browser. Upload or prompt, preview results, then export when you are ready — no desktop installs required.",
  },
  {
    question: "How does credit pricing work?",
    answer:
      "Each tool shows its credit cost before processing. Previews help you judge quality first; full-resolution exports and paid generation reserve credits so spend stays predictable.",
  },
  {
    question: "Can I try tools before signing in?",
    answer:
      "Yes. You can explore the toolkit and tool workspaces without logging in first. Sign in when you are ready to process paid jobs or save exports to your account.",
  },
  {
    question: "Is Crafvio only for image editing?",
    answer:
      "No. Alongside image AI, Crafvio includes video tools for motion generation and cleanup, plus audio tools for noise removal and transcription — all in one workspace.",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Crafvio",
      url: siteUrl,
      logo: `${siteUrl}/favicon.svg`,
      description:
        "AI creative toolkit for image, video, and audio processing with clear credit pricing.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Crafvio",
      publisher: { "@id": `${siteUrl}/#organization` },
      description:
        "AI image, video, and audio tools for creators — background removal, upscaling, generation, text-to-video, subtitles, and more.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Crafvio",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      url: siteUrl,
      description:
        "Browser-based AI toolkit for background removal, image upscaling, enhancement, generation, text-to-video, video cleanup, subtitles, and audio processing.",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "12",
        highPrice: "59",
        priceCurrency: "USD",
        offerCount: "3",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label="Crafvio home">
      <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-[#dfff63]">
        <Sparkles className="size-4" aria-hidden="true" />
      </span>
      <span>Crafvio</span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f4ee] text-slate-950 dark:bg-[#0b1220] dark:text-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="relative z-50 mx-auto flex max-w-[90rem] items-center justify-between px-8 py-4 sm:px-14 xl:px-20">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex" aria-label="Main navigation">
          <a href="#tools" className="hover:text-slate-950 dark:hover:text-white">Tools</a>
          <a href="#categories" className="hover:text-slate-950 dark:hover:text-white">Suites</a>
          <a href="#pricing" className="hover:text-slate-950 dark:hover:text-white">Pricing</a>
          <a href="#faq" className="hover:text-slate-950 dark:hover:text-white">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/tools">Open toolkit <ArrowRight className="size-3.5" /></Link>
          </Button>
          <button className="grid size-9 place-items-center rounded-full sm:hidden dark:text-slate-200" aria-label="Open menu">
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      <section className="hero-stage relative overflow-hidden px-8 pb-20 pt-8 sm:px-14 sm:pb-28 sm:pt-14 xl:px-20" aria-labelledby="hero-heading">
        <div className="hero-bg pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="hero-aurora absolute inset-x-0 top-0 h-[40rem] opacity-80" />
          <div className="hero-mesh absolute inset-0 opacity-70" />
          <div className="ambient-orb absolute -left-16 top-8 h-72 w-72 rounded-full bg-[#dfff63]/40 blur-3xl" />
          <div className="ambient-orb ambient-orb-delay absolute -right-10 top-24 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
          <svg className="hero-waves absolute inset-x-0 bottom-0 h-48 w-full sm:h-56" viewBox="0 0 1440 220" preserveAspectRatio="none">
            <path
              className="hero-wave hero-wave-1"
              fill="rgba(223, 255, 99, 0.22)"
              d="M0,140 C240,200 480,60 720,110 C960,160 1200,180 1440,100 L1440,220 L0,220 Z"
            />
            <path
              className="hero-wave hero-wave-2"
              fill="rgba(15, 23, 42, 0.06)"
              d="M0,160 C280,100 520,190 760,150 C1000,110 1220,60 1440,120 L1440,220 L0,220 Z"
            />
            <path
              className="hero-wave hero-wave-3"
              fill="rgba(16, 185, 129, 0.08)"
              d="M0,180 C320,140 560,200 800,170 C1040,140 1240,150 1440,170 L1440,220 L0,220 Z"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              AI toolkit · Image · Video · Audio
            </p>
            <h1 id="hero-heading" className="max-w-3xl text-balance text-[3.05rem] font-semibold leading-[0.94] tracking-[-0.065em] sm:text-7xl lg:text-[5.35rem]">
              Crafvio
              <span className="block text-[0.72em] font-semibold tracking-[-0.05em] text-slate-800 dark:text-slate-100">
                Every AI creative tool,{" "}
                <span className="relative whitespace-nowrap">
                  one workspace
                  <span className="absolute -bottom-1 left-0 -z-10 h-3.5 w-full -rotate-1 rounded-full bg-[#dfff63]" />
                </span>
                .
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
              Remove backgrounds, upscale and enhance photos, generate images and short video,
              caption clips, and clean audio — without juggling a dozen AI sites.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="lime" size="lg">
                <Link href="/tools">Explore all tools <ArrowRight className="size-4" /></Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/tools/background-remover">Try background remover</Link>
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-lime-600" /> 17 tools across three suites
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-lime-600" /> Credits shown before processing
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[40rem] lg:max-w-none">
            <Image
              src={heroImages.devices}
              alt="Crafvio on laptop and phone — AI image, video, and audio toolkit workspace"
              width={1600}
              height={900}
              priority
              unoptimized
              className="h-auto w-full drop-shadow-xl"
              sizes="(max-width: 1024px) 92vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white dark:border-white/10 dark:bg-[#111827]" aria-label="Trusted by teams">
        <div className="mx-auto grid max-w-[90rem] gap-6 px-8 py-8 sm:px-14 xl:px-20 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="section-kicker">Built for creators</p>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Designers, sellers, and short-form teams use Crafvio to finish assets faster.
            </p>
          </div>
          <div className="overflow-hidden">
            <div className="trusted-marquee flex min-w-max items-center gap-10 text-lg font-semibold tracking-tight text-slate-400 dark:text-slate-500">
              {[...trustedLogos, ...trustedLogos].map((logo, index) => (
                <span key={`${logo}-${index}`} className="whitespace-nowrap">{logo}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="bg-[#f5f4ee] px-8 py-20 sm:px-14 sm:py-28 xl:px-20 dark:bg-[#0b1220]">
        <div className="mx-auto max-w-[90rem]">
          <div className="max-w-3xl">
            <p className="section-kicker">Three AI suites</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
              Image, video, and audio tools that share one flow.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
              Stop hopping between single-purpose AI apps. Crafvio groups the everyday creative
              jobs — edit, generate, caption, and clean — into one credit-based workspace.
            </p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <article
                  key={category.id}
                  className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-black/5 sm:p-8 dark:bg-[#111827] dark:ring-white/10"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-slate-950 text-[#dfff63] dark:bg-white dark:text-slate-950">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">{category.name}</h3>
                  <p className="mt-2 text-lg font-medium text-slate-800 dark:text-slate-100">{category.headline}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{category.copy}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {category.tools.map((tool) => (
                      <li key={tool} className="flex items-center gap-2">
                        <Check className="size-3.5 shrink-0 text-lime-600 dark:text-[#dfff63]" aria-hidden="true" />
                        {tool}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={category.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 transition hover:gap-2.5 dark:text-white"
                  >
                    Browse {category.name} <ArrowRight className="size-3.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="tools" className="bg-slate-950 px-8 py-20 text-white sm:px-14 sm:py-28 xl:px-20">
        <div className="mx-auto max-w-[90rem]">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="section-kicker text-[#dfff63]">Popular AI tools</p>
              <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
                The toolkit creators open every week.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/55">
                From background removers and upscalers to text-to-video, subtitles, and noise cleanup —
                each tool shows cost upfront and a clear before-and-after preview.
              </p>
            </div>
            <Button asChild variant="lime">
              <Link href="/tools">Browse all tools <ArrowRight className="size-4" /></Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="group relative overflow-hidden rounded-[1.6rem] bg-white p-2 text-slate-950 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#dfff63]/10"
                >
                  <div
                    className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-cover bg-center transition duration-500 group-hover:scale-[1.025]"
                    style={{ backgroundImage: `url('${tool.image}')` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <span className="absolute left-3 top-3 grid size-10 place-items-center rounded-2xl bg-[#dfff63] text-slate-950 shadow-lg">
                      <Icon className="size-5" />
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h3 className="text-lg font-semibold tracking-[-0.03em]">{tool.name}</h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-white/70">{tool.note}</p>
                    </div>
                  </div>
                  <span className="absolute right-5 top-5 grid size-9 shrink-0 place-items-center rounded-full bg-white text-slate-950 shadow-lg transition group-hover:translate-x-1">
                    <ArrowRight className="size-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#dfff63] px-8 py-20 sm:px-14 sm:py-28 xl:px-20">
        <div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
          <div>
            <p className="section-kicker text-slate-700">Same rhythm on every tool</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
              Upload or prompt. Preview. Export.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-slate-700">
              Whether you are removing a background, generating a clip, or cleaning audio, Crafvio
              keeps one simple path so you spend time on the result — not on learning a new UI.
            </p>
            <Button asChild className="mt-8">
              <Link href="/tools">Start in the toolkit <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["1", "Choose a tool", "Pick from image, video, or audio AI — or open a tool by name."],
              ["2", "Set options", "Quality, format, duration, and model tier match the job."],
              ["3", "Preview & export", "Judge the result first, then spend credits when it looks right."],
            ].map(([step, title, copy]) => (
              <div key={step} className="rounded-[2rem] bg-slate-950 p-7 text-white shadow-xl shadow-lime-900/10">
                <span className="grid size-10 place-items-center rounded-full bg-[#dfff63] text-sm font-bold text-slate-950">
                  {step}
                </span>
                <h3 className="mt-8 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/55">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="bg-[#f5f4ee] px-8 py-20 sm:px-14 sm:py-28 xl:px-20 dark:bg-[#0b1220]">
        <div className="mx-auto max-w-[90rem]">
          <div className="max-w-3xl">
            <p className="section-kicker">Creator reviews</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
              Teams that ship image, video, and audio from one place.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className={`rounded-[2rem] p-7 shadow-sm ring-1 ring-black/5 sm:p-8 dark:ring-white/10 ${
                  index === 1 || index === 4
                    ? "bg-slate-950 text-white"
                    : "bg-white text-slate-950 dark:bg-[#111827] dark:text-slate-50"
                } ${index === 3 ? "md:col-span-2 xl:col-span-1" : ""}`}
              >
                <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-7 text-xl font-medium leading-8 tracking-tight">
                  “{item.quote}”
                </blockquote>
                <div className="mt-8 flex items-center gap-3">
                  <Image
                    src={item.avatar}
                    alt={`${item.name} portrait`}
                    width={44}
                    height={44}
                    unoptimized
                    className="size-11 rounded-full object-cover ring-2 ring-black/5"
                  />
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p
                      className={`text-xs ${
                        index === 1 || index === 4 ? "text-white/45" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-white px-8 py-20 sm:px-14 sm:py-28 xl:px-20 dark:bg-[#111827]">
        <div className="mx-auto max-w-[90rem]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker">Simple credits</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
              One credit wallet for the whole toolkit.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
              Image edits, video generation, subtitles, and audio cleanup share the same clear pricing —
              cost before you run, preview before you commit.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl gap-5 lg:grid-cols-3 lg:items-center">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`relative rounded-[2rem] border p-7 sm:p-8 ${
                  plan.featured
                    ? "border-slate-950 bg-slate-950 text-white shadow-2xl lg:py-11 dark:border-white"
                    : "border-slate-200 bg-[#fafaf7] dark:border-white/10 dark:bg-[#0b1220]"
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-0 -translate-y-1/2 rounded-full bg-[#dfff63] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-950">
                    Most popular
                  </span>
                )}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${plan.featured ? "bg-white/10 text-white/70" : "bg-white text-slate-500 dark:bg-white/10 dark:text-slate-300"}`}>
                    {plan.credits}
                  </span>
                </div>
                <div className="mt-8 flex items-end gap-1">
                  <span className="text-5xl font-semibold tracking-[-0.05em]">{plan.price}</span>
                  <span className={`pb-1 text-sm ${plan.featured ? "text-white/45" : "text-slate-400"}`}>/month</span>
                </div>
                <p className={`mt-3 text-sm ${plan.featured ? "text-white/55" : "text-slate-500 dark:text-slate-400"}`}>{plan.note}</p>
                <Button asChild variant={plan.featured ? "lime" : "default"} size="lg" className="mt-8 w-full">
                  <Link href={`/login?next=/pricing-${plan.name.toLowerCase()}`}>Choose {plan.name}</Link>
                </Button>
                <div className={`my-7 h-px ${plan.featured ? "bg-white/10" : "bg-slate-200"}`} />
                <ul className="space-y-4 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <Check className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-[#dfff63]" : "text-lime-600"}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#f5f4ee] px-8 py-20 sm:px-14 sm:py-28 xl:px-20 dark:bg-[#0b1220]">
        <div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="section-kicker">FAQ</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              AI toolkit questions, answered.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
              Looking for a background remover, upscaler, text-to-video tool, or audio cleanup in one place?
              Here is how Crafvio fits.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-black/5 open:shadow-md sm:p-6 dark:bg-[#111827] dark:ring-white/10"
              >
                <summary className="cursor-pointer list-none text-lg font-semibold tracking-tight marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {item.question}
                    <span className="mt-1 text-slate-400 transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f4ee] px-8 pb-16 sm:px-14 sm:pb-24 xl:px-20 dark:bg-[#0b1220]">
        <div className="relative mx-auto max-w-[90rem] overflow-hidden rounded-[2.5rem] bg-slate-950 px-6 py-14 text-white sm:px-12 sm:py-20">
          <div className="ambient-orb absolute -right-24 -top-36 size-[32rem] rounded-full bg-[#dfff63] opacity-80" aria-hidden="true" />
          <div className="ambient-orb ambient-orb-delay absolute -bottom-32 right-[18%] size-[22rem] rounded-full bg-emerald-600/50" aria-hidden="true" />
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
              Open the toolkit. Finish the asset.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/55">
              Image, video, and audio AI with clear previews and credit costs — ready when you are.
            </p>
            <Button asChild variant="lime" size="lg" className="mt-8">
              <Link href="/tools">Explore all tools <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 px-8 py-12 text-white sm:px-14 xl:px-20">
        <div className="mx-auto grid max-w-[90rem] gap-10 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label="Crafvio home">
              <span className="grid size-9 place-items-center rounded-xl bg-[#dfff63] text-slate-950">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <span>Crafvio</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/50">
              Browser-based AI tools for images, video, and audio — clear previews, predictable credits,
              and exports ready for real work.
            </p>
            <div className="mt-6 flex gap-2">
              {["IG", "YT", "IN", "X"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="grid size-9 place-items-center rounded-full border border-white/10 text-xs font-bold text-white/60 transition hover:border-[#dfff63] hover:text-[#dfff63]"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          {[
            [
              "Product",
              [
                ["All tools", "/tools"],
                ["Image AI", "/tools#image"],
                ["Video AI", "/tools#video"],
                ["Audio AI", "/tools#audio"],
              ],
            ],
            [
              "Popular",
              [
                ["Background remover", "/tools/background-remover"],
                ["Image upscaler", "/tools/image-upscaler"],
                ["Text to video", "/tools/text-to-video"],
                ["Speech-to-text", "/tools/speech-to-text"],
              ],
            ],
            [
              "Company",
              [
                ["Pricing", "#pricing"],
                ["FAQ", "#faq"],
                ["Contact", "/contact"],
                ["Sign in", "/login"],
              ],
            ],
            [
              "Legal",
              [
                ["Privacy policy", "/privacy"],
                ["Terms", "/terms"],
                ["Acceptable use", "/terms"],
                ["Support", "mailto:hello@crafvio.ai"],
              ],
            ],
          ].map(([title, links]) => (
            <div key={title as string}>
              <p className="text-sm font-semibold text-white">{title as string}</p>
              <div className="mt-4 space-y-3">
                {(links as string[][]).map(([label, href]) => (
                  <Link key={label} href={href} className="block text-sm text-white/45 transition hover:text-[#dfff63]">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-[90rem] flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Crafvio. All rights reserved.</p>
          <p>AI image, video &amp; audio tools · Mock social proof until launch.</p>
        </div>
      </footer>
    </main>
  );
}
