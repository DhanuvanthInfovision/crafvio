import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    balance: 5,
    source: "mock",
    transactions: [
      {
        id: "demo-signup-grant",
        amount: 5,
        type: "grant",
        description: "Introductory credit grant",
        createdAt: new Date().toISOString(),
      },
    ],
  });
}
