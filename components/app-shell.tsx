import Link from "next/link";
import { Coins, LayoutGrid, LogIn, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: string;
}) {
  return (
    <div className="min-h-screen bg-[#f5f5f0] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#f5f5f0]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-[1500px] items-center justify-between px-4 sm:px-7">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-[#dfff63]">
              <Sparkles className="size-4" />
            </span>
            PixelForge
          </Link>
          <nav className="flex items-center gap-1">
            <Button asChild variant={active === "dashboard" ? "secondary" : "ghost"} size="sm">
              <Link href="/dashboard"><LayoutGrid className="size-4" /> Dashboard</Link>
            </Button>
            <div className="hidden items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold ring-1 ring-slate-200 sm:flex">
              <Coins className="size-4 text-amber-500" /> 5 credits
            </div>
            <Button asChild variant="ghost" size="icon">
              <Link href="/login" aria-label="Sign in"><LogIn className="size-4" /></Link>
            </Button>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
