import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getAiProvider } from "@/lib/providers";
import { createJobSchema } from "@/lib/validation";
import { getTool } from "@/lib/tool-catalog";
import { saveJob, type PlatformJob } from "@/lib/jobs/mock-store";

export async function POST(request: Request) {
  const correlationId = crypto.randomUUID();
  try {
    const input = createJobSchema.parse(await request.json());
    const tool = getTool(input.tool);
    if (!tool) throw new Error("Unknown tool");

    const isPremium = input.mode.includes("4×") || input.mode.toLowerCase().includes("quality");
    const reservedCredits = isPremium ? tool.credits * 2 : tool.credits;
    const id = crypto.randomUUID();
    const provider = getAiProvider();

    // In production this transition is one PostgreSQL transaction:
    // create job -> lock profile -> write reservation ledger entry -> update cache.
    const queued: PlatformJob = {
      id,
      tool: input.tool,
      mode: input.mode,
      status: "queued",
      reservedCredits,
      chargedCredits: 0,
      provider: provider.name,
      correlationId,
      createdAt: new Date().toISOString(),
    };
    saveJob(queued);

    try {
      const submitted = await provider.submit({
        jobId: id,
        tool: input.tool,
        mode: input.mode,
        modelTier: input.modelTier,
        inputUrl: input.inputKey ? `mock-r2://${input.inputKey}` : undefined,
        prompt: input.prompt,
        aspectRatio: input.aspectRatio,
        mask: input.mask,
      });
      const completed = saveJob({
        ...queued,
        status: submitted.status === "failed" ? "failed" : "completed",
        result: submitted.result,
        error: submitted.error,
        chargedCredits: submitted.status === "failed" ? 0 : reservedCredits,
        reservedCredits: 0,
      });
      return NextResponse.json({ job: completed, correlationId }, { status: 201 });
    } catch (providerError) {
      // The production transaction inserts a refund entry before marking failed.
      const failed = saveJob({
        ...queued,
        status: "failed",
        reservedCredits: 0,
        chargedCredits: 0,
        error: {
          code: "PROVIDER_ERROR",
          message: providerError instanceof Error ? providerError.message : "Provider failed",
        },
      });
      return NextResponse.json(
        { error: failed.error?.message, job: failed, correlationId },
        { status: 502 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof ZodError ? error.issues[0]?.message : "Job creation failed.",
        correlationId,
      },
      { status: 400 },
    );
  }
}
