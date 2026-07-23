export const toolSlugs = [
  "background-remover",
  "image-upscaler",
  "image-enhancer",
  "ai-image-generator",
] as const;

export type ToolSlug = (typeof toolSlugs)[number];

export type ToolDefinition = {
  slug: ToolSlug;
  name: string;
  shortName: string;
  description: string;
  eyebrow: string;
  credits: number;
  modes: readonly string[];
  input: "image" | "prompt";
  output: string;
  accent: string;
};

export const tools: ToolDefinition[] = [
  {
    slug: "background-remover",
    name: "Background remover",
    shortName: "Remove background",
    description:
      "Lift products, people, and pets from busy scenes with clean, transparent edges.",
    eyebrow: "Clean cutouts",
    credits: 1,
    modes: ["Preview", "HD"],
    input: "image",
    output: "Transparent PNG",
    accent: "lime",
  },
  {
    slug: "image-upscaler",
    name: "Image upscaler",
    shortName: "Upscale image",
    description:
      "Increase resolution while recovering believable detail for print, shops, and social.",
    eyebrow: "Sharper detail",
    credits: 2,
    modes: ["2× General", "4× General", "2× Portrait", "4× Portrait"],
    input: "image",
    output: "High-resolution image",
    accent: "violet",
  },
  {
    slug: "image-enhancer",
    name: "Image enhancer",
    shortName: "Enhance photo",
    description:
      "Improve exposure, texture, and clarity in one dependable pass without over-editing.",
    eyebrow: "Natural polish",
    credits: 2,
    modes: ["Auto Improve", "Face Enhance"],
    input: "image",
    output: "Enhanced image",
    accent: "orange",
  },
  {
    slug: "ai-image-generator",
    name: "AI image generator",
    shortName: "Generate image",
    description:
      "Turn a clear prompt into ready-to-use visuals in fast or quality mode.",
    eyebrow: "From words to pixels",
    credits: 2,
    modes: ["Fast", "Quality"],
    input: "prompt",
    output: "PNG or JPEG",
    accent: "blue",
  },
];

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
