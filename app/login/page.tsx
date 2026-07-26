"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroImages } from "@/lib/tool-images";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/auth/magic-link", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (response.ok) {
      window.localStorage.setItem("crafvio_demo_signed_in", "true");
      setSent(true);
      router.push("/tools");
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f5f5f0] lg:grid-cols-2">
      <section className="flex min-h-screen flex-col px-6 py-6 sm:px-12 sm:py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold">
          <ArrowLeft className="size-4" /> Back to Crafvio
        </Link>
        <div className="mx-auto my-auto w-full max-w-md py-14">
          <div className="grid size-12 place-items-center rounded-2xl bg-slate-950 text-[#dfff63]">
            <Sparkles className="size-5" />
          </div>
          <h1 className="mt-7 text-4xl font-semibold tracking-[-.04em]">Keep your work.</h1>
          <p className="mt-3 leading-7 text-slate-500">
            Sign in to claim five introductory credits, preserve job history, and
            reopen results on any device.
          </p>
          {sent ? (
            <div className="mt-8 rounded-3xl bg-emerald-50 p-6 text-emerald-900 ring-1 ring-emerald-200">
              <Check className="size-6" />
              <p className="mt-4 font-semibold">Check your inbox</p>
              <p className="mt-1 text-sm leading-6">
                If Supabase is configured, we sent a secure sign-in link to {email}.
                In demo mode, continue to the workspace.
              </p>
              <Button asChild className="mt-5">
                <Link href="/tools">Continue to tools</Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8">
              <label htmlFor="email" className="text-sm font-semibold">Email address</label>
              <div className="mt-2 flex items-center rounded-2xl border border-slate-200 bg-white px-4 focus-within:ring-2 focus-within:ring-slate-950">
                <Mail className="size-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-13 flex-1 bg-transparent px-3 text-sm outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <Button className="mt-4 w-full" size="lg">Email me a secure link</Button>
              <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
                <span className="h-px flex-1 bg-slate-200" /> or <span className="h-px flex-1 bg-slate-200" />
              </div>
              <Button asChild type="button" variant="secondary" size="lg" className="w-full">
                <Link
                  href="/tools"
                  onClick={() => window.localStorage.setItem("crafvio_demo_signed_in", "true")}
                >
                  Continue with Google
                </Link>
              </Button>
            </form>
          )}
          <p className="mt-7 text-xs leading-5 text-slate-400">
            By continuing, you agree to the acceptable-use and privacy terms.
            Provider credentials remain on the server.
          </p>
        </div>
      </section>
      <section className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="ambient-orb absolute -right-24 -top-24 size-[30rem] rounded-full bg-violet-600/30 blur-3xl" />
        <div className="ambient-orb ambient-orb-delay absolute -bottom-28 left-8 size-[22rem] rounded-full bg-[#dfff63]/20 blur-3xl" />
        <p className="relative text-sm font-semibold text-[#dfff63]">Five credits on us</p>
        <div className="relative">
          <div
            className="mb-10 h-80 overflow-hidden rounded-[2rem] bg-cover bg-center shadow-2xl ring-1 ring-white/10"
            style={{
              backgroundImage: `url('${heroImages.login}')`,
            }}
          >
            <div className="flex h-full items-end bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-6">
              <div className="rounded-2xl bg-white/90 p-4 text-slate-950 backdrop-blur">
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">
                  Saved workspace
                </p>
                <p className="mt-1 text-lg font-semibold">Return to every result and export.</p>
              </div>
            </div>
          </div>
          <p className="max-w-xl text-5xl font-semibold leading-[1.02] tracking-[-.05em]">
            Less friction between your rough image and the one you can actually use.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {["Signed uploads", "Clear costs", "Failure refunds"].map((item) => (
              <div key={item} className="rounded-2xl bg-white/7 p-4 text-sm ring-1 ring-white/10">
                <Check className="mb-7 size-4 text-[#dfff63]" /> {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
