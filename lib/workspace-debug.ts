"use client";

import { useState } from "react";

export type UploadProofVariant = "image-only" | "hidden";
export type ShowcaseCaptionVariant = "clean" | "gradient";

export type WorkspaceDebugPrefs = {
  uploadProof: UploadProofVariant;
  showcaseCaption: ShowcaseCaptionVariant;
};

const STORAGE_KEY = "crafvio_workspace_debug";

export const defaultWorkspaceDebugPrefs: WorkspaceDebugPrefs = {
  uploadProof: "image-only",
  showcaseCaption: "clean",
};

function readPrefs(): WorkspaceDebugPrefs {
  if (typeof window === "undefined") return defaultWorkspaceDebugPrefs;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultWorkspaceDebugPrefs;
    const parsed = JSON.parse(raw) as Partial<WorkspaceDebugPrefs>;
    return {
      uploadProof: parsed.uploadProof === "hidden" ? "hidden" : "image-only",
      showcaseCaption: parsed.showcaseCaption === "gradient" ? "gradient" : "clean",
    };
  } catch {
    return defaultWorkspaceDebugPrefs;
  }
}

export function useWorkspaceDebugPrefs() {
  const [prefs, setPrefs] = useState<WorkspaceDebugPrefs>(() => readPrefs());

  function updatePrefs(patch: Partial<WorkspaceDebugPrefs>) {
    setPrefs((current) => {
      const next = { ...current, ...patch };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  return { prefs, updatePrefs, ready: true };
}
