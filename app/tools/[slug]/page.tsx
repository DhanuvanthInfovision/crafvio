import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { ToolWorkspace } from "@/components/tool-workspace";
import { getTool, tools } from "@/lib/tool-catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  return {
    title: tool.name,
    description: tool.description,
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  return (
    <AppShell>
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-10">
        <div className="mb-7">
          <p className="section-kicker">{tool.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">{tool.name}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{tool.description}</p>
        </div>
        <ToolWorkspace tool={tool} />
      </main>
    </AppShell>
  );
}
