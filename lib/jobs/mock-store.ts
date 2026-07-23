import "server-only";
import type { ProviderResult } from "@/lib/providers/types";
import type { ToolSlug } from "@/lib/tool-catalog";

export type PlatformJob = {
  id: string;
  tool: ToolSlug;
  mode: string;
  status: "queued" | "processing" | "completed" | "failed";
  reservedCredits: number;
  chargedCredits: number;
  provider: string;
  result?: ProviderResult;
  error?: { code: string; message: string };
  correlationId: string;
  createdAt: string;
};

const globalStore = globalThis as typeof globalThis & {
  pixelForgeJobs?: Map<string, PlatformJob>;
};

const jobs = globalStore.pixelForgeJobs ?? new Map<string, PlatformJob>();
globalStore.pixelForgeJobs = jobs;

export function saveJob(job: PlatformJob) {
  jobs.set(job.id, job);
  return job;
}

export function getJob(id: string) {
  return jobs.get(id);
}
