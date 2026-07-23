import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { paymentOrderSchema } from "@/lib/validation";

const packs = {
  starter: { amountPaise: 9_900, credits: 25 },
  creator: { amountPaise: 29_900, credits: 100 },
};

export async function POST(request: Request) {
  const correlationId = crypto.randomUUID();
  try {
    const input = paymentOrderSchema.parse(await request.json());
    const pack = packs[input.pack];
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        {
          error: "Payments are in preview mode. Configure Razorpay to create live orders.",
          code: "PAYMENTS_NOT_CONFIGURED",
          pack,
          correlationId,
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        error: "Razorpay adapter is defined but disabled until Phase 4 launch review.",
        code: "PAYMENTS_DISABLED",
        pack,
        correlationId,
      },
      { status: 503 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof ZodError ? error.issues[0]?.message : "Order validation failed.",
        correlationId,
      },
      { status: 400 },
    );
  }
}
