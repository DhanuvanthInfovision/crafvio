import { NextResponse } from "next/server";

export async function PUT(request: Request) {
  const correlationId = crypto.randomUUID();
  try {
    const url = new URL(request.url);
    const token = url.searchParams.get("token");
    if (!token) throw new Error("Missing upload token");
    const payload = JSON.parse(atob(token)) as {
      key: string;
      contentType: string;
      expiresAt: number;
    };
    if (payload.expiresAt < Date.now()) throw new Error("Upload token expired");
    if (request.headers.get("content-type") !== payload.contentType) {
      throw new Error("Content type does not match signed metadata");
    }
    await request.arrayBuffer();
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json(
      { error: "The signed upload is invalid or expired.", correlationId },
      { status: 403 },
    );
  }
}
