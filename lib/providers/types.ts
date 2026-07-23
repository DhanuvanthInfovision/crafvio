import type { ToolSlug } from "@/lib/tool-catalog";

export type ProviderStatus = "queued" | "processing" | "completed" | "failed";

export type ProviderInput = {
  jobId: string;
  tool: ToolSlug;
  mode: string;
  inputUrl?: string;
  prompt?: string;
  aspectRatio?: string;
};

export type ProviderResult = {
  outputUrl: string;
  width: number;
  height: number;
  mimeType: string;
  seed?: number;
};

export type ProviderJob = {
  providerJobId: string;
  status: ProviderStatus;
  result?: ProviderResult;
  error?: { code: string; message: string };
};

export interface AiProvider {
  readonly name: string;
  estimateCost(input: ProviderInput): Promise<number>;
  validate(input: ProviderInput): Promise<void>;
  submit(input: ProviderInput): Promise<ProviderJob>;
  getStatus(providerJobId: string): Promise<ProviderJob>;
  parseResult(payload: unknown): ProviderResult;
  cancel(providerJobId: string): Promise<boolean>;
}
