import "server-only";
import type { AiProvider, ProviderInput, ProviderJob, ProviderResult } from "./types";

export class FalAiProvider implements AiProvider {
  readonly name = "fal";

  private get apiKey() {
    const value = process.env.FAL_KEY;
    if (!value) throw new Error("FAL_KEY is not configured");
    return value;
  }

  async estimateCost() {
    return 0;
  }

  async validate(input: ProviderInput) {
    if (!input.inputUrl && !input.prompt) {
      throw new Error("Provider input is missing");
    }
  }

  async submit(input: ProviderInput): Promise<ProviderJob> {
    void input;
    void this.apiKey;
    throw new Error(
      "Live fal.ai routing is an explicit Phase 3 boundary. Configure model IDs before enabling it.",
    );
  }

  async getStatus(providerJobId: string): Promise<ProviderJob> {
    void providerJobId;
    void this.apiKey;
    throw new Error("Live fal.ai status polling is not enabled");
  }

  parseResult(payload: unknown): ProviderResult {
    return payload as ProviderResult;
  }

  async cancel() {
    return false;
  }
}
