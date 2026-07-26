"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AudioLines,
  ChevronDown,
  ChevronRight,
  ImageIcon,
  Layers3,
  Scissors,
  Sparkles,
  Subtitles,
  Video,
  WandSparkles,
  Zap,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { ToolWorkspace } from "@/components/tool-workspace";
import { getTool, toolCategories, tools, type ToolSlug } from "@/lib/tool-catalog";
import { toolImages } from "@/lib/tool-images";
import { cn } from "@/lib/utils";
import { useWorkspaceDebugPrefs } from "@/lib/workspace-debug";

const imageIconMap: Record<ToolSlug, typeof ImageIcon> = {
  "background-remover": Scissors,
  "image-upscaler": Zap,
  "image-enhancer": WandSparkles,
  "face-enhancer": Sparkles,
  "object-remover": Layers3,
  "ai-image-generator": Sparkles,
  "background-changer": ImageIcon,
  "old-photo-restoration": WandSparkles,
  "product-background-generator": ImageIcon,
  "image-to-video": Video,
  "text-to-video": Video,
  "video-to-video": WandSparkles,
  "video-enhancer": WandSparkles,
  "video-background-remover": Scissors,
  "automatic-subtitles": Subtitles,
  "noise-remover": WandSparkles,
  "speech-to-text": Subtitles,
};

const categoryIconMap = {
  image: ImageIcon,
  video: Video,
  audio: AudioLines,
};

export function DashboardWorkspace({ initialSlug = "background-remover" }: { initialSlug?: ToolSlug }) {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    image: true,
    video: false,
    audio: false,
  });
  const [debugOpen, setDebugOpen] = useState(false);
  const { prefs, updatePrefs } = useWorkspaceDebugPrefs();
  const sidebarRef = useRef<HTMLElement | null>(null);
  const categoryRefs = useRef<Partial<Record<string, HTMLDivElement | null>>>({});
  const pendingScrollCategory = useRef<string | null>(null);

  const activeTool = getTool(initialSlug) ?? tools[0];
  const ActiveIcon = imageIconMap[activeTool.slug] ?? Sparkles;

  useEffect(() => {
    const categoryId = pendingScrollCategory.current;
    if (!categoryId || !openCategories[categoryId]) return;
    pendingScrollCategory.current = null;

    const node = categoryRefs.current[categoryId];
    const sidebar = sidebarRef.current;
    if (!node || !sidebar) return;

    requestAnimationFrame(() => {
      const padding = 12;
      const nodeBottom = node.offsetTop + node.offsetHeight;
      const visibleBottom = sidebar.scrollTop + sidebar.clientHeight;
      if (nodeBottom > visibleBottom - padding) {
        sidebar.scrollTo({
          top: Math.max(0, nodeBottom - sidebar.clientHeight + padding),
          behavior: "smooth",
        });
      }
    });
  }, [openCategories]);

  return (
    <main className="relative min-h-[calc(100vh-4.5rem)] bg-[#f5f5f0]">
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
        {debugOpen && (
          <div className="w-72 rounded-[14px] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/15">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">Debug layout</p>
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-700">Upload proof card</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      ["image-only", "1:1 image"],
                      ["hidden", "Remove card"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      className={cn(
                        "rounded-[12px] border px-2.5 py-2 text-left text-xs font-semibold transition",
                        prefs.uploadProof === value
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 text-slate-600 hover:border-slate-400",
                      )}
                      onClick={() => updatePrefs({ uploadProof: value })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-700">Showcase caption</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(
                    [
                      ["clean", "Image only"],
                      ["gradient", "Gradient text"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      className={cn(
                        "rounded-[12px] border px-2.5 py-2 text-left text-xs font-semibold transition",
                        prefs.showcaseCaption === value
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 text-slate-600 hover:border-slate-400",
                      )}
                      onClick={() => updatePrefs({ showcaseCaption: value })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        <button
          type="button"
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.12em] text-slate-700 shadow-lg shadow-slate-900/10 transition hover:border-slate-400"
          onClick={() => setDebugOpen((open) => !open)}
          aria-expanded={debugOpen}
        >
          {debugOpen ? "Close debug" : "Debug layout"}
        </button>
      </div>

      <div className="mx-auto grid max-w-[1700px] gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:px-7">
        <aside
          ref={sidebarRef}
          className="self-start rounded-lg border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:overflow-auto"
        >
          <div className="px-3 pb-3 pt-2">
            <p className="section-kicker">
              Tool library
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">Workspace</h1>
          </div>

          <nav className="space-y-2" aria-label="Tool categories">
            {toolCategories.map((category) => {
              const CategoryIcon = categoryIconMap[category.id];
              const isOpen = openCategories[category.id];
              return (
                <div
                  key={category.id}
                  id={category.id}
                  ref={(node) => {
                    categoryRefs.current[category.id] = node;
                  }}
                  className="rounded-lg border border-slate-200"
                >
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 px-3 py-3 text-left"
                    onClick={() => {
                      const nextOpen = !isOpen;
                      if (nextOpen) pendingScrollCategory.current = category.id;
                      setOpenCategories((current) => ({
                        ...current,
                        [category.id]: nextOpen,
                      }));
                    }}
                    aria-expanded={isOpen}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-slate-100">
                      <CategoryIcon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{category.name}</span>
                      <span className="block truncate text-xs text-slate-500">
                        {category.description}
                      </span>
                    </span>
                    {isOpen ? (
                      <ChevronDown className="size-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="size-4 text-slate-400" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-200 p-2">
                      {category.tools.map((tool) => {
                        const ToolIcon = imageIconMap[tool.slug] ?? Sparkles;
                        const isActive = tool.slug === activeTool.slug;
                        return (
                          <Link
                            key={tool.slug}
                            href={`/tools/${tool.slug}`}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium transition",
                              isActive
                                ? "bg-slate-950 text-white"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
                            )}
                          >
                            <ToolIcon
                              className={cn(
                                "size-4 shrink-0",
                                isActive ? "text-[#dfff63]" : "text-slate-400",
                              )}
                            />
                            <span className="min-w-0 flex-1 truncate">{tool.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0 space-y-4">
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm sm:px-5">
            <div className="flex items-center gap-3">
                <span className={`grid size-10 shrink-0 place-items-center rounded-lg tool-icon-${activeTool.accent}`}>
                  <ActiveIcon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {activeTool.name}
                  </h2>
                  <p className="mt-1 max-w-3xl truncate text-sm text-slate-500">
                    {activeTool.description}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[0.68rem] font-semibold text-slate-500">
                      {activeTool.tier === "limited" ? "Free preview" : "Credit-based"}
                    </span>
                    {activeTool.modelTiers.map((tier) => (
                      <span
                        key={tier}
                        className="rounded-full bg-[#f5f5f0] px-2.5 py-1 text-[0.68rem] font-semibold capitalize text-slate-500"
                      >
                        {tier}
                      </span>
                    ))}
                  </div>
                </div>
            </div>
          </div>

          <ToolWorkspace
            key={activeTool.slug}
            tool={activeTool}
            uploadProofVariant={prefs.uploadProof}
          />

          <Card className="rounded-[14px] p-5 sm:p-6">
            <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
              <div>
                <p className="section-kicker">Showcase</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                  See the result before you spend time on exports.
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {activeTool.modelUseCase} This area is reserved for a GIF,
                  comparison, or finished-output walkthrough for the selected
                  solution.
                </p>
              </div>
              <div
                className="relative min-h-[22rem] overflow-hidden rounded-[14px] border border-slate-200 bg-cover bg-center"
                style={{ backgroundImage: `url('${toolImages[activeTool.slug]}')` }}
                role="img"
                aria-label={`${activeTool.name} showcase preview`}
              >
                {prefs.showcaseCaption === "gradient" && (
                  <>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[.16em] text-white/55">
                        Example output
                      </p>
                      <p className="mt-1 text-lg font-semibold tracking-tight text-white">
                        {activeTool.name} result preview
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Card>

          <Card className="rounded-lg p-5 sm:p-6">
            <p className="section-kicker">More solutions</p>
            <div className="mt-1 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h3 className="text-2xl font-semibold tracking-tight">
                Explore the AI toolkit
              </h3>
              <p className="max-w-md text-sm leading-6 text-slate-500">
                Pick another outcome when you want a different edit, generation,
                restoration, or cleanup.
              </p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {tools.map((tool) => {
                const ToolIcon = imageIconMap[tool.slug] ?? Sparkles;
                return (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/8"
                  >
                    <div
                      className="relative h-40 overflow-hidden bg-cover bg-center transition duration-500 group-hover:scale-[1.03]"
                      style={{ backgroundImage: `url('${toolImages[tool.slug]}')` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <span className="grid size-11 place-items-center rounded-2xl bg-[#dfff63] text-slate-950 shadow-lg">
                          <ToolIcon className="size-5" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-base font-semibold tracking-tight">
                        {tool.name}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {tool.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
