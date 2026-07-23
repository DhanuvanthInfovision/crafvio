import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ email: z.string().email().max(320) });

export async function POST(request: Request) {
  const correlationId = crypto.randomUUID();
  try {
    const { email } = schema.parse(await request.json());
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (url && anonKey) {
      const supabase = createClient(url, anonKey);
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${new URL(request.url).origin}/dashboard` },
      });
      if (error) throw error;
    }

    // Deliberately return the same response in configured and demo modes to
    // avoid leaking whether an email address exists.
    return NextResponse.json({ accepted: true, correlationId });
  } catch {
    return NextResponse.json(
      { error: "Enter a valid email address.", correlationId },
      { status: 400 },
    );
  }
}
