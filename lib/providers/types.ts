import type { ToolSlug } from "@/lib/tool-catalog";

export type ProviderStatus = "queued" | "processing" | "completed" | "failed";

export type ProviderInput = {
  jobId: string;
  tool: ToolSlug;
  mode: string;
  modelTier?: "fast" | "default" | "pro";
  inputUrl?: string;
  prompt?: string;
  aspectRatio?: string;
  mask?: {
    type: "rectangle" | "brush";
    rectangle?: { x: number; y: number; width: number; height: number };
    points?: Array<{ x: number; y: number }>;
    brushSize?: number;
  };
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
