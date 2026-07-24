import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { DashboardWorkspace } from "@/components/dashboard-workspace";

export const metadata: Metadata = {
  title: "Tools",
  description: "Open PixelForge image, video, and audio AI tools.",
};

export default function ToolsPage() {
  return (
    <AppShell>
      <DashboardWorkspace />
    </AppShell>
  );
}
