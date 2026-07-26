import type {
  AiProvider,
  ProviderInput,
  ProviderJob,
  ProviderResult,
} from "./types";
import { toolImages } from "@/lib/tool-images";

const demoOutputs: Record<string, string> = {
  "background-remover": toolImages["background-remover"],
  "image-upscaler": toolImages["image-upscaler"],
  "image-enhancer": toolImages["image-enhancer"],
  "face-enhancer": toolImages["face-enhancer"],
  "background-changer": toolImages["background-changer"],
  "object-remover": toolImages["object-remover"],
  "old-photo-restoration": toolImages["old-photo-restoration"],
  "ai-image-generator": toolImages["ai-image-generator"],
  "product-background-generator": toolImages["product-background-generator"],
  "image-to-video": "https://example.com/crafvio/mock-image-to-video.mp4",
  "text-to-video": "https://example.com/crafvio/mock-text-to-video.mp4",
  "video-to-video": "https://example.com/crafvio/mock-video-to-video.mp4",
  "video-enhancer": "https://example.com/crafvio/mock-enhanced-video.mp4",
  "video-background-remover": "https://example.com/crafvio/mock-video-cutout.mp4",
  "automatic-subtitles": "https://example.com/crafvio/mock-captioned-video.mp4",
  "noise-remover": "https://example.com/crafvio/mock-clean-audio.wav",
  "speech-to-text": "https://example.com/crafvio/mock-transcript.txt",
};

function mimeTypeForTool(tool: string) {
  if (tool.includes("video") || tool === "automatic-subtitles") return "video/mp4";
  if (tool.includes("audio") || tool === "noise-remover") return "audio/mpeg";
  if (tool === "speech-to-text") return "text/plain";
  return "image/jpeg";
}

export class MockAiProvider implements AiProvider {
  readonly name = "mock";

  async estimateCost(input: ProviderInput) {
    void input;
    return 0;
  }

  async validate(input: ProviderInput) {
    if (!demoOutputs[input.tool]) {
      throw new Error("Unsupported mock tool");
    }
  }

  async submit(input: ProviderInput): Promise<ProviderJob> {
    await this.validate(input);
    return {
      providerJobId: `mock_${input.jobId}`,
      status: "completed",
      result: {
        outputUrl: demoOutputs[input.tool],
        width: input.aspectRatio === "portrait" ? 1024 : 1536,
        height: input.aspectRatio === "portrait" ? 1536 : 1024,
        mimeType: mimeTypeForTool(input.tool),
        seed: input.tool === "ai-image-generator" ? 481516 : undefined,
      },
    };
  }

  async getStatus(providerJobId: string): Promise<ProviderJob> {
    return {
      providerJobId,
      status: "completed",
      result: {
        outputUrl: demoOutputs["ai-image-generator"],
        width: 1536,
        height: 1024,
        mimeType: "image/jpeg",
      },
    };
  }

  parseResult(payload: unknown): ProviderResult {
    return payload as ProviderResult;
  }

  async cancel() {
    return false;
  }
}
