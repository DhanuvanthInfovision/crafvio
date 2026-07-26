import type { ToolSlug } from "@/lib/tool-catalog";

export const heroImages = {
  main: "/images/hero/workspace-main.jpg",
  secondary: "/images/hero/detail-secondary.jpg",
  login: "/images/hero/workspace-login.jpg",
  laptop: "/images/hero/laptop-device.png",
  phone: "/images/hero/phone-device.png",
  devices: "/images/hero/devices-combined.png",
} as const;

export const testimonialAvatars = {
  maya: "/images/avatars/maya.jpg",
  jon: "/images/avatars/jon.jpg",
  ana: "/images/avatars/ana.jpg",
  ravi: "/images/avatars/ravi.jpg",
  lina: "/images/avatars/lina.jpg",
} as const;

export const toolImages: Record<ToolSlug, string> = {
  "background-remover": "/images/tools/background-remover.jpg",
  "background-changer": "/images/tools/background-changer.jpg",
  "image-upscaler": "/images/tools/image-upscaler.jpg",
  "image-enhancer": "/images/tools/image-enhancer.jpg",
  "face-enhancer": "/images/tools/face-enhancer.jpg",
  "object-remover": "/images/tools/object-remover.jpg",
  "old-photo-restoration": "/images/tools/old-photo-restoration.jpg",
  "ai-image-generator": "/images/tools/ai-image-generator.jpg",
  "product-background-generator": "/images/tools/product-background-generator.jpg",
  "image-to-video": "/images/tools/image-to-video.jpg",
  "text-to-video": "/images/tools/text-to-video.jpg",
  "video-to-video": "/images/tools/video-to-video.jpg",
  "video-enhancer": "/images/tools/video-enhancer.jpg",
  "video-background-remover": "/images/tools/video-background-remover.jpg",
  "automatic-subtitles": "/images/tools/automatic-subtitles.jpg",
  "noise-remover": "/images/tools/noise-remover.jpg",
  "speech-to-text": "/images/tools/speech-to-text.jpg",
};

export function getToolImage(slug: ToolSlug) {
  return toolImages[slug];
}
