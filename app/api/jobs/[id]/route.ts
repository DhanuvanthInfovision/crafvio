import { NextResponse } from "next/server";
import { getJob } from "@/lib/jobs/mock-store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const correlationId = crypto.randomUUID();
  const { id } = await context.params;
  const job = getJob(id);
  if (!job) {
    return NextResponse.json(
      { error: "Job not found.", correlationId },
      { status: 404 },
    );
  }
  return NextResponse.json({ job, correlationId });
}
