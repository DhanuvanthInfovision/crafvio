import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { uploadSignSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const correlationId = crypto.randomUUID();
  try {
    const input = uploadSignSchema.parse(await request.json());
    const safeName = input.filename.replace(/[^a-zA-Z0-9._-]/g, "-");
    const key = `temporary/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`;

    // The same response shape is used by the production R2 signer. In local
    // mock mode the signature token authorizes one upload route.
    const token = btoa(
      JSON.stringify({
        key,
        contentType: input.contentType,
        expiresAt: Date.now() + 5 * 60_000,
      }),
    );

    return NextResponse.json({
      key,
      uploadUrl: `/api/uploads/mock?token=${encodeURIComponent(token)}`,
      expiresIn: 300,
      correlationId,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof ZodError ? error.issues[0]?.message : "Upload signing failed.",
        correlationId,
      },
      { status: 400 },
    );
  }
}
