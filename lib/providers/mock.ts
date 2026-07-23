import type {
  AiProvider,
  ProviderInput,
  ProviderJob,
  ProviderResult,
} from "./types";

const demoOutputs: Record<string, string> = {
  "background-remover":
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=85",
  "image-upscaler":
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1400&q=90",
  "image-enhancer":
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=90",
  "ai-image-generator":
    "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=90",
};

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
        mimeType: "image/jpeg",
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
