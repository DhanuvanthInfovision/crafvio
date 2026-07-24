"use client";

import Link from "next/link";
import { useState } from "react";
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
import { cn } from "@/lib/utils";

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

  const activeTool = getTool(initialSlug) ?? tools[0];
  const ActiveIcon = imageIconMap[activeTool.slug];

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-[#f5f5f0]">
      <div className="mx-auto grid max-w-[1700px] gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:px-7">
        <aside className="self-start rounded-lg border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:overflow-auto">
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
                <div key={category.id} id={category.id} className="rounded-lg border border-slate-200">
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 px-3 py-3 text-left"
                    onClick={() =>
                      setOpenCategories((current) => ({
                        ...current,
                        [category.id]: !current[category.id],
                      }))
                    }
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
                        const ToolIcon = imageIconMap[tool.slug];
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

          <ToolWorkspace key={activeTool.slug} tool={activeTool} />

          <Card className="rounded-lg p-5 sm:p-6">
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
              <div className="checkerboard relative min-h-[22rem] overflow-hidden rounded-lg border border-slate-200">
                <div className="absolute inset-8 rounded-2xl bg-gradient-to-br from-[#dfff63] via-orange-200 to-violet-200" />
                <div className="expectation-glow absolute left-1/3 top-10 size-28 rounded-full bg-white/70 blur-xl" />
                <div className="absolute inset-y-0 left-1/2 border-l-2 border-white shadow-xl" />
                <div className="absolute bottom-4 left-4 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white">
                  GIF/video placeholder
                </div>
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
                const ToolIcon = imageIconMap[tool.slug];
                return (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/8"
                  >
                    <div className="checkerboard relative h-40 overflow-hidden">
                      <div className={`absolute inset-5 rounded-2xl tool-icon-${tool.accent}`} />
                      <div className="absolute inset-0 grid place-items-center">
                        <span className={`grid size-16 place-items-center rounded-2xl tool-icon-${tool.accent}`}>
                          <ToolIcon className="size-7" />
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
