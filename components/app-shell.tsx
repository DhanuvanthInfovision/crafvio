"use client";

import Link from "next/link";
import { type FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Coins,
  ImageIcon,
  LogOut,
  Mail,
  Search,
  Sparkles,
  UserCircle,
} from "lucide-react";
import { toolCategories, toolCategoryMeta, tools } from "@/lib/tool-catalog";

const searchableTools = [
  ...tools.map((tool) => ({
    name: tool.name,
    description: tool.description,
    href: `/tools/${tool.slug}`,
    category: toolCategoryMeta[tool.category].name,
    keywords: [
      tool.shortName,
      tool.eyebrow,
      tool.output,
      ...tool.modes,
      ...tool.searchPhrases,
    ],
  })),
];

function normalizeSearch(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function scoreSearchResult(query: string, entry: (typeof searchableTools)[number]) {
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) return 1;

  const haystack = normalizeSearch(
    [
      entry.name,
      entry.description,
      entry.category,
      ...entry.keywords,
    ].join(" "),
  );
  const queryWords = normalizedQuery.split(" ").filter(Boolean);

  let score = 0;
  if (haystack.includes(normalizedQuery)) score += 8;
  for (const word of queryWords) {
    if (haystack.includes(word)) score += 2;
  }

  const intentMatches = [
    [["background", "transparent", "cutout", "remove bg"], "Background remover"],
    [["sharp", "larger", "resolution", "upscale", "enlarge"], "Image upscaler"],
    [["enhance", "polish", "clear", "clarity", "bright"], "Image enhancer"],
    [["object", "erase", "distraction", "remove text", "cleanup"], "Object remover"],
    [["change background", "replace background", "studio background"], "Background changer"],
    [["restore", "old photo", "repair photo", "colorize"], "Old photo restoration"],
    [["edit", "prompt edit", "replace element", "image to image"], "AI image generator"],
    [["product", "ecommerce", "marketplace"], "Product background generator"],
    [["animate", "image to video", "make video"], "Image to video"],
    [["text to video", "prompt to video", "generate video"], "Text to video"],
    [["video to video", "restyle video", "transform video"], "Video to video"],
    [["video enhance", "clear video", "improve video"], "Video enhancer"],
    [["video background", "green screen"], "Video background remover"],
    [["generate", "prompt", "create image", "text to image", "ai art"], "AI image generator"],
    [["caption", "subtitle"], "Automatic subtitles"],
    [["noise", "voice", "audio"], "Noise remover"],
    [["transcribe", "speech to text", "voice to text"], "Speech-to-text"],
  ] as const;

  for (const [phrases, toolName] of intentMatches) {
    if (entry.name === toolName && phrases.some((phrase) => normalizedQuery.includes(phrase))) {
      score += 12;
    }
  }

  return score;
}

export function AppShell({
  children,
}: {
  children: React.ReactNode;
  active?: string;
}) {
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const categories = toolCategories.map((category) => ({
    name: category.navName,
    href: `/tools#${category.id}`,
    items: category.tools.map((tool) => [tool.name, `/tools/${tool.slug}`] as const),
  }));
  const searchResults = useMemo(
    () =>
      searchableTools
        .map((entry) => ({ ...entry, score: scoreSearchResult(searchQuery, entry) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5),
    [searchQuery],
  );

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const [bestMatch] = searchResults;
    if (!bestMatch) return;
    setSearchOpen(false);
    setSearchQuery("");
    router.push(bestMatch.href);
  }

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#f5f5f0]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-7">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-[#dfff63]">
              <Sparkles className="size-4" />
            </span>
            PixelForge
          </Link>
          <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
            <nav className="flex items-center gap-7 text-sm font-medium text-slate-600">
              {categories.map((category) => (
                <div key={category.name} className="relative">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full px-1 py-2 transition hover:text-slate-950"
                    onClick={() =>
                      setOpenCategory((current) => (current === category.name ? null : category.name))
                    }
                    aria-expanded={openCategory === category.name}
                  >
                    {category.name} <ChevronDown className="size-3.5" />
                  </button>
                  <div
                    className={
                      openCategory === category.name
                        ? "visible absolute left-0 top-11 w-64 rounded-lg border border-slate-200 bg-white p-2 opacity-100 shadow-2xl shadow-slate-900/12 transition"
                        : "invisible absolute left-0 top-11 w-64 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-2xl shadow-slate-900/12 transition"
                    }
                  >
                    <Link
                      href={category.href}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-950 hover:bg-slate-100"
                      onClick={() => setOpenCategory(null)}
                    >
                      <ImageIcon className="size-4 text-slate-400" />
                      All {category.name}
                    </Link>
                    <div className="mt-1 border-t border-slate-100 pt-1">
                      {category.items.map(([label, href]) => (
                        <Link
                          key={label}
                          href={href}
                          className="block rounded-md px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-950"
                          onClick={() => setOpenCategory(null)}
                        >
                          {label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </nav>
          </div>
          <nav className="flex items-center gap-2">
            <form onSubmit={handleSearchSubmit} className="relative hidden w-[min(30vw,22rem)] lg:block">
              <label htmlFor="semantic-tool-search" className="sr-only">
                Search PixelForge tools
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                id="semantic-tool-search"
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => window.setTimeout(() => setSearchOpen(false), 120)}
                placeholder="Search tools or intent"
                className="h-10 w-full rounded-full border border-slate-200 bg-white pl-9 pr-4 text-sm font-medium text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-300 focus:ring-4 focus:ring-[#dfff63]/35"
                autoComplete="off"
              />
              <div
                className={
                  searchOpen
                    ? "visible absolute right-0 top-12 w-[22rem] rounded-lg border border-slate-200 bg-white p-2 opacity-100 shadow-2xl shadow-slate-900/12 transition"
                    : "invisible absolute right-0 top-12 w-[22rem] rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-2xl shadow-slate-900/12 transition"
                }
              >
                <p className="px-3 py-2 text-xs font-medium text-slate-400">
                  Try “remove background”, “make sharper”, or “extract text”
                </p>
                <div className="space-y-1">
                  {searchResults.map((result) => (
                    <Link
                      key={`${result.category}-${result.name}`}
                      href={result.href}
                      className="block rounded-md px-3 py-2 transition hover:bg-slate-100"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-slate-950">{result.name}</span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[0.68rem] font-medium text-slate-500">
                          {result.category}
                        </span>
                      </span>
                      <span className="mt-1 block truncate text-xs text-slate-500">
                        {result.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </form>
            <div className="relative">
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full bg-white ring-1 ring-slate-200 transition hover:bg-slate-50"
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
                onClick={() => setProfileOpen((open) => !open)}
              >
                <UserCircle className="size-5 text-slate-700" />
              </button>
              <div
                className={
                  profileOpen
                    ? "visible absolute right-0 top-12 w-56 rounded-lg border border-slate-200 bg-white p-2 opacity-100 shadow-xl shadow-slate-900/10 transition"
                    : "invisible absolute right-0 top-12 w-56 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-xl shadow-slate-900/10 transition"
                }
              >
                <div className="px-3 py-2">
                  <p className="text-sm font-medium">PixelForge account</p>
                  <p className="mt-1 text-xs text-slate-500">Trial workspace</p>
                </div>
                <div className="mx-2 mb-2 flex items-center justify-between rounded-lg bg-slate-950 px-3 py-2.5 text-sm text-white">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Coins className="size-4 text-[#dfff63]" />
                    Credits
                  </span>
                  <span className="font-semibold">5</span>
                </div>
                <Link href="/login" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100" onClick={() => setProfileOpen(false)}>
                  <LogOut className="size-4" />
                  Sign out
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1500px] gap-8 px-4 py-10 sm:px-7 md:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
              <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-[#dfff63]">
                <Sparkles className="size-4" />
              </span>
              PixelForge
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500">
              A focused AI utility workspace for images today, with video,
              audio, and document tools staged next.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                ["Instagram", Sparkles],
                ["YouTube", ImageIcon],
                ["LinkedIn", UserCircle],
                ["Email", Mail],
              ].map(([label, Icon]) => (
                <a
                  key={label as string}
                  href={label === "Email" ? "mailto:hello@pixelforge.ai" : "#"}
                  aria-label={label as string}
                  className="grid size-9 place-items-center rounded-full border border-slate-200 text-slate-500 transition hover:border-slate-950 hover:text-slate-950"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {categories.map((category) => (
            <div key={category.name}>
              <Link href={category.href} className="text-sm font-medium">{category.name}</Link>
              <div className="mt-3 space-y-2">
                {category.items.slice(0, 5).map(([label, href]) => (
                  <Link key={label} href={href} className="block text-sm text-slate-500 hover:text-slate-950">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 border-t border-slate-100 px-4 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p>© 2026 PixelForge. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/contact" className="hover:text-slate-950">Contact</Link>
            <Link href="/terms" className="hover:text-slate-950">Terms and conditions</Link>
            <Link href="/privacy" className="hover:text-slate-950">Privacy policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
