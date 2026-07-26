export const toolSlugs = [
  "background-remover",
  "background-changer",
  "image-upscaler",
  "image-enhancer",
  "face-enhancer",
  "object-remover",
  "old-photo-restoration",
  "ai-image-generator",
  "product-background-generator",
  "image-to-video",
  "text-to-video",
  "video-to-video",
  "video-enhancer",
  "video-background-remover",
  "automatic-subtitles",
  "noise-remover",
  "speech-to-text",
] as const;

export type ToolSlug = (typeof toolSlugs)[number];

export type ToolCategoryId = "image" | "video" | "audio";
export type ToolTier = "limited" | "credit";
export type ToolInput = "image" | "prompt" | "video" | "audio";
export type ModelTier = "fast" | "default" | "pro";
export type ToolConfiguration =
  | {
      id: string;
      label: string;
      type: "select";
      defaultValue: string;
      options: readonly string[];
      help?: string;
    }
  | {
      id: string;
      label: string;
      type: "text";
      defaultValue: string;
      placeholder?: string;
      help?: string;
    };

export type ToolDefinition = {
  slug: ToolSlug;
  name: string;
  shortName: string;
  description: string;
  eyebrow: string;
  credits: number;
  tier: ToolTier;
  category: ToolCategoryId;
  modelTiers: readonly ModelTier[];
  modes: readonly string[];
  input: ToolInput;
  output: string;
  accent: string;
  accept: string;
  maxSizeMb: number;
  uploadTitle: string;
  uploadHelp: string;
  searchPhrases: readonly string[];
  modelUseCase: string;
  estimatedTokens?: number;
  configurations?: readonly ToolConfiguration[];
};

export const toolCategoryMeta: Record<
  ToolCategoryId,
  { name: string; navName: string; description: string }
> = {
  image: {
    name: "Image AI",
    navName: "Image",
    description: "Fix, restore, edit, and generate high-quality visuals.",
  },
  video: {
    name: "Video AI",
    navName: "Video",
    description: "Generate, enhance, caption, and clean short videos.",
  },
  audio: {
    name: "Audio AI",
    navName: "Audio",
    description: "Clean speech, transcribe audio, and prepare creator assets.",
  },
};

export const tools: ToolDefinition[] = [
  {
    slug: "background-remover",
    name: "Background remover",
    shortName: "Remove background",
    description:
      "Create clean transparent cutouts for products, people, pets, and profile images.",
    eyebrow: "Clean cutouts",
    credits: 1,
    tier: "limited",
    category: "image",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Free preview", "HD export", "Pro edge detail"],
    input: "image",
    output: "Transparent PNG",
    accent: "lime",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop an image here",
    uploadHelp: "JPG, PNG, and WebP up to 15 MB. Preview first, HD uses credits.",
    searchPhrases: ["remove background", "transparent background", "cutout", "remove bg"],
    modelUseCase: "Segmentation/cutout model with transparent PNG output.",
    configurations: [
      {
        id: "quality",
        label: "Quality",
        type: "select",
        defaultValue: "Standard",
        options: ["Preview", "Standard", "High"],
        help: "Output is always a transparent PNG.",
      },
    ],
  },
  {
    slug: "background-changer",
    name: "Background changer",
    shortName: "Change background",
    description:
      "Replace plain or messy backgrounds with clean colors, scenes, studios, or branded looks.",
    eyebrow: "Scene swap",
    credits: 2,
    tier: "credit",
    category: "image",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Solid color", "Studio scene", "Prompted background"],
    input: "image",
    output: "Edited image",
    accent: "blue",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop an image to change its background",
    uploadHelp: "Use your own product, portrait, or object photo and describe the new background.",
    searchPhrases: ["change background", "replace background", "product background", "studio background"],
    modelUseCase: "Background removal plus generative replacement or compositing model.",
    configurations: [
      {
        id: "quality",
        label: "Quality",
        type: "select",
        defaultValue: "Standard",
        options: ["Preview", "Standard", "High"],
      },
      {
        id: "outputFormat",
        label: "Output format",
        type: "select",
        defaultValue: "JPEG",
        options: ["JPEG", "PNG", "WebP"],
      },
    ],
  },
  {
    slug: "image-upscaler",
    name: "Image upscaler",
    shortName: "Upscale image",
    description:
      "Increase resolution while recovering believable detail for shops, social, and print.",
    eyebrow: "Sharper detail",
    credits: 2,
    tier: "limited",
    category: "image",
    modelTiers: ["fast", "default", "pro"],
    modes: ["2× preview", "4× HD", "Pro detail"],
    input: "image",
    output: "High-resolution image",
    accent: "violet",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop an image to upscale",
    uploadHelp: "Preview before HD export. Best for low-resolution or compressed images.",
    searchPhrases: ["upscale image", "make image larger", "increase resolution", "sharpen image"],
    modelUseCase: "Super-resolution model with fast and quality variants.",
    configurations: [
      {
        id: "outputFormat",
        label: "Output format",
        type: "select",
        defaultValue: "PNG",
        options: ["PNG", "JPEG", "WebP"],
      },
    ],
  },
  {
    slug: "image-enhancer",
    name: "Image enhancer",
    shortName: "Enhance photo",
    description:
      "Improve lighting, color, detail, and clarity in one dependable photo-polish pass.",
    eyebrow: "Natural polish",
    credits: 2,
    tier: "limited",
    category: "image",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Auto improve", "Portrait polish", "Pro clarity"],
    input: "image",
    output: "Enhanced image",
    accent: "orange",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop a photo to enhance",
    uploadHelp: "Great for dull, blurry, dark, or compressed photos.",
    searchPhrases: ["enhance photo", "fix image", "improve clarity", "make photo clear"],
    modelUseCase: "Image restoration/enhancement model with optional face-aware mode.",
    configurations: [
      {
        id: "outputFormat",
        label: "Output format",
        type: "select",
        defaultValue: "JPEG",
        options: ["JPEG", "PNG", "WebP"],
      },
    ],
  },
  {
    slug: "face-enhancer",
    name: "Face enhancer",
    shortName: "Enhance face",
    description:
      "Recover facial clarity in selfies, profile photos, old portraits, and compressed images.",
    eyebrow: "Portrait repair",
    credits: 2,
    tier: "limited",
    category: "image",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Natural", "Profile photo", "Pro portrait"],
    input: "image",
    output: "Enhanced portrait",
    accent: "rose",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop a portrait to enhance",
    uploadHelp: "Best for faces you own or have permission to edit.",
    searchPhrases: ["face enhancer", "enhance selfie", "fix portrait", "clear face"],
    modelUseCase: "Face restoration model with conservative natural output.",
    configurations: [
      {
        id: "outputFormat",
        label: "Output format",
        type: "select",
        defaultValue: "JPEG",
        options: ["JPEG", "PNG", "WebP"],
      },
    ],
  },
  {
    slug: "object-remover",
    name: "Object remover",
    shortName: "Remove object",
    description:
      "Erase distractions, unwanted objects, or text from images you own using masks.",
    eyebrow: "AI cleanup",
    credits: 3,
    tier: "credit",
    category: "image",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Rectangle selection", "Brush mask", "Prompt refine"],
    input: "image",
    output: "Cleaned image",
    accent: "rose",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop an image to clean up",
    uploadHelp: "For objects, text, or distractions in images you own or can modify.",
    searchPhrases: ["object remover", "remove object", "erase text", "remove distraction"],
    modelUseCase: "Inpainting/eraser model with mask support and safe ownership confirmation.",
    configurations: [
      {
        id: "outputFormat",
        label: "Output format",
        type: "select",
        defaultValue: "PNG",
        options: ["PNG", "JPEG", "WebP"],
      },
    ],
  },
  {
    slug: "old-photo-restoration",
    name: "Old photo restoration",
    shortName: "Restore photo",
    description:
      "Repair faded, scratched, blurry, or damaged old photos while preserving the memory.",
    eyebrow: "Photo repair",
    credits: 3,
    tier: "credit",
    category: "image",
    modelTiers: ["default", "pro"],
    modes: ["Restore", "Restore + colorize", "Pro repair"],
    input: "image",
    output: "Restored photo",
    accent: "orange",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop an old photo to restore",
    uploadHelp: "Works best with scanned photos or clear phone captures.",
    searchPhrases: ["restore old photo", "repair photo", "colorize photo", "fix damaged photo"],
    modelUseCase: "Restoration/editing model for scratches, blur, fading, and optional colorization.",
    configurations: [
      {
        id: "outputFormat",
        label: "Output format",
        type: "select",
        defaultValue: "JPEG",
        options: ["JPEG", "PNG"],
      },
    ],
  },
  {
    slug: "ai-image-generator",
    name: "AI image generator",
    shortName: "Generate or edit image",
    description:
      "Create new visuals from text or upload a reference image for prompt-based edits.",
    eyebrow: "Prompt + reference",
    credits: 2,
    tier: "credit",
    category: "image",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Text to image", "Reference edit", "Pro creative"],
    input: "prompt",
    output: "PNG or JPEG",
    accent: "blue",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Describe what you want to create",
    uploadHelp: "Add an optional reference image when you want the result to follow an existing photo.",
    searchPhrases: ["ai image generator", "generate image", "text to image", "create art", "ai image editor", "edit image with prompt", "image to image"],
    modelUseCase: "Text-to-image and image-to-image provider route with selectable speed/quality tiers.",
    estimatedTokens: 1800,
    configurations: [
      {
        id: "aspectRatio",
        label: "Aspect ratio",
        type: "select",
        defaultValue: "1:1",
        options: ["1:1", "16:9", "9:16", "4:5", "3:2"],
        help: "Pulled from the selected model route.",
      },
      {
        id: "quality",
        label: "Quality",
        type: "select",
        defaultValue: "Standard",
        options: ["Draft", "Standard", "High"],
      },
    ],
  },
  {
    slug: "product-background-generator",
    name: "Product background generator",
    shortName: "Generate product scene",
    description:
      "Place products into studio, lifestyle, marketplace, or ad-ready backgrounds.",
    eyebrow: "Product scenes",
    credits: 3,
    tier: "credit",
    category: "image",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Marketplace", "Studio", "Lifestyle"],
    input: "image",
    output: "Product image",
    accent: "lime",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop a product image",
    uploadHelp: "Best with one clear product or object in the frame.",
    searchPhrases: ["product background", "product photo", "ai product scene", "ecommerce image"],
    modelUseCase: "Cutout plus generative background model for ecommerce/product photography.",
    configurations: [
      {
        id: "outputFormat",
        label: "Output format",
        type: "select",
        defaultValue: "JPEG",
        options: ["JPEG", "PNG", "WebP"],
      },
    ],
  },
  {
    slug: "image-to-video",
    name: "Image to video",
    shortName: "Animate image",
    description:
      "Animate a product, poster, character, or still image into a short motion clip.",
    eyebrow: "Image motion",
    credits: 25,
    tier: "credit",
    category: "video",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Fast 5s", "Balanced 5s", "Pro 5s"],
    input: "image",
    output: "Short video",
    accent: "violet",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Drop an image to animate",
    uploadHelp: "Create short clips from images. Video generation uses more credits.",
    searchPhrases: ["image to video", "animate image", "make video from photo", "ai video"],
    modelUseCase: "Image-to-video model with fast/default/pro provider options.",
    estimatedTokens: 18000,
    configurations: [
      {
        id: "duration",
        label: "Duration",
        type: "select",
        defaultValue: "5 seconds",
        options: ["3 seconds", "5 seconds", "8 seconds"],
      },
      {
        id: "motion",
        label: "Motion strength",
        type: "select",
        defaultValue: "Natural",
        options: ["Subtle", "Natural", "Dynamic"],
      },
    ],
  },
  {
    slug: "text-to-video",
    name: "Text to video",
    shortName: "Generate video",
    description:
      "Turn a written scene into a short AI video for concepts, ads, reels, and storyboards.",
    eyebrow: "Prompt motion",
    credits: 30,
    tier: "credit",
    category: "video",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Fast concept", "Balanced clip", "Pro cinematic"],
    input: "prompt",
    output: "Short video",
    accent: "blue",
    accept: "image/jpeg,image/png,image/webp",
    maxSizeMb: 15,
    uploadTitle: "Describe a video scene",
    uploadHelp: "Optionally add a reference frame to guide composition or character style.",
    searchPhrases: ["text to video", "generate video", "prompt to video", "ai video generator"],
    modelUseCase: "Text-to-video route with duration, aspect ratio, and motion controls from the model API.",
    estimatedTokens: 22000,
    configurations: [
      {
        id: "aspectRatio",
        label: "Aspect ratio",
        type: "select",
        defaultValue: "16:9",
        options: ["16:9", "9:16", "1:1"],
      },
      {
        id: "duration",
        label: "Duration",
        type: "select",
        defaultValue: "5 seconds",
        options: ["3 seconds", "5 seconds", "8 seconds"],
      },
      {
        id: "style",
        label: "Style",
        type: "select",
        defaultValue: "Realistic",
        options: ["Realistic", "Product ad", "Cinematic", "Animation"],
      },
    ],
  },
  {
    slug: "video-to-video",
    name: "Video to video",
    shortName: "Restyle video",
    description:
      "Transform an existing clip with a new style, lighting, scene direction, or creative treatment.",
    eyebrow: "Clip transform",
    credits: 35,
    tier: "credit",
    category: "video",
    modelTiers: ["default", "pro"],
    modes: ["Style transfer", "Scene refine", "Pro transform"],
    input: "video",
    output: "Transformed video",
    accent: "violet",
    accept: "video/mp4,video/webm,video/quicktime",
    maxSizeMb: 200,
    uploadTitle: "Drop a video to transform",
    uploadHelp: "Upload a short clip, then describe the style or changes you want.",
    searchPhrases: ["video to video", "restyle video", "transform video", "video edit with prompt"],
    modelUseCase: "Video-to-video model route with prompt conditioning and duration limits.",
    estimatedTokens: 26000,
    configurations: [
      {
        id: "strength",
        label: "Transform strength",
        type: "select",
        defaultValue: "Balanced",
        options: ["Subtle", "Balanced", "Strong"],
      },
      {
        id: "preserve",
        label: "Preserve",
        type: "select",
        defaultValue: "Main subject",
        options: ["Main subject", "Camera motion", "Scene layout"],
      },
    ],
  },
  {
    slug: "video-enhancer",
    name: "Video enhancer",
    shortName: "Enhance video",
    description:
      "Improve short clips with better clarity, cleaner details, and more polished output.",
    eyebrow: "Video polish",
    credits: 20,
    tier: "credit",
    category: "video",
    modelTiers: ["default", "pro"],
    modes: ["Short clip", "Pro enhance"],
    input: "video",
    output: "Enhanced video",
    accent: "blue",
    accept: "video/mp4,video/webm,video/quicktime",
    maxSizeMb: 200,
    uploadTitle: "Drop a short video to enhance",
    uploadHelp: "Best for 5–30 second clips. Longer clips should be queued later.",
    searchPhrases: ["video enhancer", "enhance video", "improve video quality", "clear video"],
    modelUseCase: "Video enhancement/upscaling model for short clips.",
  },
  {
    slug: "video-background-remover",
    name: "Video background remover",
    shortName: "Remove video background",
    description:
      "Separate a person or subject from a short clip for creator, ecommerce, and social use.",
    eyebrow: "Video cutout",
    credits: 25,
    tier: "credit",
    category: "video",
    modelTiers: ["default", "pro"],
    modes: ["Preview clip", "HD clip"],
    input: "video",
    output: "Video with removed background",
    accent: "rose",
    accept: "video/mp4,video/webm,video/quicktime",
    maxSizeMb: 200,
    uploadTitle: "Drop a short video",
    uploadHelp: "Use short clips first. Background removal is expensive and should be credit-based.",
    searchPhrases: ["remove video background", "video cutout", "transparent video", "green screen"],
    modelUseCase: "Video segmentation/background removal model with strict duration limits.",
    configurations: [
      {
        id: "quality",
        label: "Output quality",
        type: "select",
        defaultValue: "Standard",
        options: ["Preview", "Standard", "High"],
        help: "Transparent or solid-background MP4 export depending on provider support.",
      },
    ],
  },
  {
    slug: "automatic-subtitles",
    name: "Automatic subtitles",
    shortName: "Generate subtitles",
    description:
      "Create captions for reels, shorts, podcasts, lessons, and social videos.",
    eyebrow: "Caption engine",
    credits: 2,
    tier: "limited",
    category: "video",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Plain captions", "Styled captions", "Speaker-aware"],
    input: "video",
    output: "Subtitle file + captioned video",
    accent: "orange",
    accept: "video/mp4,video/webm,video/quicktime",
    maxSizeMb: 200,
    uploadTitle: "Drop a video for subtitles",
    uploadHelp: "Short videos can get a preview. Styled exports use credits.",
    searchPhrases: ["automatic subtitles", "generate captions", "video transcription", "reels captions"],
    modelUseCase: "Speech-to-text plus caption rendering pipeline.",
  },
  {
    slug: "noise-remover",
    name: "Noise remover",
    shortName: "Remove noise",
    description:
      "Clean background hiss, room noise, hum, and rough voice recordings.",
    eyebrow: "Voice cleanup",
    credits: 1,
    tier: "limited",
    category: "audio",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Voice cleanup", "Podcast cleanup", "Pro isolation"],
    input: "audio",
    output: "Clean audio",
    accent: "violet",
    accept: "audio/mpeg,audio/wav,audio/x-wav,audio/mp4,audio/aac,audio/webm",
    maxSizeMb: 100,
    uploadTitle: "Drop audio to clean noise",
    uploadHelp: "Short voice clips can be previewed before paid longer processing.",
    searchPhrases: ["remove noise", "clean audio", "voice enhancer", "podcast cleanup"],
    modelUseCase: "Audio denoise/voice isolation model.",
    configurations: [
      {
        id: "cleanupLevel",
        label: "Cleanup level",
        type: "select",
        defaultValue: "Balanced",
        options: ["Light", "Balanced", "Strong"],
      },
    ],
  },
  {
    slug: "speech-to-text",
    name: "Speech-to-text",
    shortName: "Transcribe audio",
    description:
      "Transcribe meetings, podcasts, interviews, lessons, voice notes, and creator audio.",
    eyebrow: "Transcription",
    credits: 1,
    tier: "limited",
    category: "audio",
    modelTiers: ["fast", "default", "pro"],
    modes: ["Fast transcript", "Accurate transcript", "Speaker-aware"],
    input: "audio",
    output: "Text transcript",
    accent: "blue",
    accept: "audio/mpeg,audio/wav,audio/x-wav,audio/mp4,audio/aac,audio/webm",
    maxSizeMb: 100,
    uploadTitle: "Drop audio to transcribe",
    uploadHelp: "Short files can be tested first. Longer transcripts use credits.",
    searchPhrases: ["speech to text", "transcribe audio", "audio transcription", "voice to text"],
    modelUseCase: "Speech recognition model with optional diarization/translation later.",
    configurations: [
      {
        id: "language",
        label: "Language",
        type: "select",
        defaultValue: "Auto detect",
        options: ["Auto detect", "English", "Hindi", "Spanish"],
      },
    ],
  },
];

export const toolCategories = (Object.keys(toolCategoryMeta) as ToolCategoryId[]).map((id) => ({
  id,
  ...toolCategoryMeta[id],
  tools: tools.filter((tool) => tool.category === id),
}));

export const aiTools = tools;
export const freeTools: ToolDefinition[] = [];

export function getTool(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
