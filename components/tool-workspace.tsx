"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Download,
  FileImage,
  LoaderCircle,
  LockKeyhole,
  RefreshCw,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ToolDefinition } from "@/lib/tool-catalog";
import { cn } from "@/lib/utils";

type UiStatus = "idle" | "uploading" | "processing" | "success" | "error";

export function ToolWorkspace({ tool }: { tool: ToolDefinition }) {
  const [mode, setMode] = useState(tool.modes[0]);
  const [status, setStatus] = useState<UiStatus>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const cost = useMemo(() => {
    if (mode.toLowerCase().includes("quality") || mode.includes("4×")) {
      return tool.credits * 2;
    }
    return tool.credits;
  }, [mode, tool.credits]);

  function selectFile(nextFile?: File) {
    if (!nextFile) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(nextFile.type)) {
      setError("Choose a JPG, PNG, or WebP image.");
      setStatus("error");
      return;
    }
    if (nextFile.size > 15 * 1024 * 1024) {
      setError("This image is larger than the 15 MB limit.");
      setStatus("error");
      return;
    }
    setFile(nextFile);
    setPreview(URL.createObjectURL(nextFile));
    setResult(null);
    setError(null);
    setStatus("idle");
  }

  async function runJob() {
    if (tool.input === "image" && !file) {
      inputRef.current?.click();
      return;
    }
    if (tool.input === "prompt" && prompt.trim().length < 3) {
      setError("Describe the image you want in at least a few words.");
      setStatus("error");
      return;
    }

    setError(null);
    try {
      let inputKey: string | undefined;
      if (file) {
        setStatus("uploading");
        const signResponse = await fetch("/api/uploads/sign", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            filename: file.name,
            contentType: file.type,
            size: file.size,
          }),
        });
        const signed = (await signResponse.json()) as {
          key: string;
          uploadUrl: string;
          error?: string;
        };
        if (!signResponse.ok) throw new Error(signed.error ?? "Upload could not be prepared.");
        const uploadResponse = await fetch(signed.uploadUrl, {
          method: "PUT",
          headers: { "content-type": file.type },
          body: file,
        });
        if (!uploadResponse.ok) throw new Error("Upload failed. Please try again.");
        inputKey = signed.key;
      }

      setStatus("processing");
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          tool: tool.slug,
          mode,
          inputKey,
          prompt: prompt || undefined,
          aspectRatio: "landscape",
          idempotencyKey: crypto.randomUUID(),
        }),
      });
      const data = (await response.json()) as {
        error?: string;
        job: {
          result?: { outputUrl?: string };
        };
      };
      if (!response.ok) throw new Error(data.error ?? "The job could not be started.");
      setResult(data.job.result?.outputUrl ?? preview);
      setStatus("success");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const waiting = status === "uploading" || status === "processing";

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
      <section className="min-h-[590px] overflow-hidden rounded-[2rem] border border-slate-200 bg-white">
        {status === "success" && result ? (
          <div className="flex min-h-[590px] flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <span className="grid size-6 place-items-center rounded-full bg-emerald-100">
                  <Check className="size-3.5" />
                </span>
                Result ready
              </div>
              <button
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600"
                onClick={() => {
                  setResult(null);
                  setStatus("idle");
                }}
              >
                <RefreshCw className="size-4" /> Start over
              </button>
            </div>
            <div className="checkerboard relative flex-1 min-h-[430px]">
              <Image src={result} alt={`${tool.name} result`} fill unoptimized className="object-cover" />
              {preview && tool.input === "image" && (
                <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 overflow-hidden rounded-full bg-slate-950/90 p-1 text-xs font-semibold text-white shadow-xl">
                  <span className="rounded-full bg-white px-4 py-2 text-slate-950">Result</span>
                  <span className="px-4 py-2">Original saved</span>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-3 border-t border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold">{tool.output}</p>
                <p className="text-xs text-slate-500">Mock provider · no credits charged in local mode</p>
              </div>
              <Button asChild>
                <a href={result} target="_blank" rel="noreferrer">
                  <Download className="size-4" /> Open result
                </a>
              </Button>
            </div>
          </div>
        ) : waiting ? (
          <div className="grid min-h-[590px] place-items-center px-6 text-center">
            <div>
              <div className="mx-auto grid size-20 place-items-center rounded-3xl bg-[#dfff63]">
                <LoaderCircle className="size-8 animate-spin" />
              </div>
              <h2 className="mt-6 text-2xl font-semibold">
                {status === "uploading" ? "Securing your upload" : "Forging the result"}
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                {status === "uploading"
                  ? "Your browser is sending the file through a short-lived signed route."
                  : "The provider is processing the job. Credits are finalized only after success."}
              </p>
              <div className="mx-auto mt-7 h-1.5 w-60 overflow-hidden rounded-full bg-slate-100">
                <div className="progress-bar h-full rounded-full bg-slate-950" />
              </div>
            </div>
          </div>
        ) : tool.input === "prompt" ? (
          <div className="flex min-h-[590px] flex-col p-6 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl bg-violet-100 text-violet-700">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="font-semibold">Describe your scene</p>
                <p className="text-xs text-slate-500">Clear subjects, light, and mood work best.</p>
              </div>
            </div>
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              className="mt-6 min-h-64 flex-1 resize-none rounded-3xl border border-slate-200 bg-slate-50 p-6 text-lg leading-8 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
              placeholder="A sculptural orange chair in a quiet concrete gallery, soft morning light, editorial product photography..."
              aria-label="Image prompt"
            />
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span>Provider safety filters apply</span>
              <span>{prompt.length} / 1,500</span>
            </div>
          </div>
        ) : preview ? (
          <div className="flex min-h-[590px] flex-col">
            <div className="relative flex-1 min-h-[470px] bg-slate-100">
              <Image src={preview} alt="Selected source preview" fill unoptimized className="object-contain" />
              <button
                className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-lg"
                onClick={() => inputRef.current?.click()}
              >
                Replace image
              </button>
            </div>
            <div className="flex items-center gap-3 border-t border-slate-200 p-5">
              <FileImage className="size-5 text-slate-400" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{file?.name}</p>
                <p className="text-xs text-slate-500">
                  {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : ""}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="grid min-h-[590px] cursor-pointer place-items-center p-6 text-center"
            onClick={() => inputRef.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              selectFile(event.dataTransfer.files[0]);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
            }}
          >
            <div className="max-w-md">
              <div className="mx-auto grid size-20 place-items-center rounded-[1.7rem] bg-[#dfff63]">
                <UploadCloud className="size-8" />
              </div>
              <h2 className="mt-6 text-2xl font-semibold">Drop an image here</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Or choose a file from your device. JPG, PNG, and WebP up to 15 MB.
              </p>
              <Button className="mt-6" variant="secondary" type="button">
                Choose image
              </Button>
            </div>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => selectFile(event.target.files?.[0])}
        />
      </section>

      <aside className="self-start rounded-[2rem] border border-slate-200 bg-white p-6 xl:sticky xl:top-24">
        <p className="text-xs font-semibold uppercase tracking-[.15em] text-slate-400">Job settings</p>
        <h2 className="mt-2 text-xl font-semibold">{tool.shortName}</h2>
        <div className="mt-7">
          <label className="text-sm font-semibold">Mode</label>
          <div className="mt-3 grid gap-2">
            {tool.modes.map((option) => (
              <button
                key={option}
                className={cn(
                  "flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition",
                  option === mode
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 hover:border-slate-400",
                )}
                onClick={() => setMode(option)}
              >
                {option}
                {option === mode && <Check className="size-4 text-[#dfff63]" />}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-7 rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Estimated cost</span>
            <strong>{cost} {cost === 1 ? "credit" : "credits"}</strong>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-slate-500">Output</span>
            <strong className="text-right">{tool.output}</strong>
          </div>
        </div>
        {status === "error" && error && (
          <div className="mt-4 flex gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-800" role="alert">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{error} <span className="block pt-1 text-xs text-red-600">Ref: PF-DEMO</span></span>
          </div>
        )}
        <Button className="mt-5 w-full" variant="lime" size="lg" onClick={runJob} disabled={waiting}>
          {waiting ? <LoaderCircle className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
          {status === "success" ? "Run another job" : `Process for ${cost} cr`}
          {!waiting && <ArrowRight className="size-4" />}
        </Button>
        <div className="mt-5 flex gap-2.5 text-xs leading-5 text-slate-500">
          <LockKeyhole className="mt-0.5 size-4 shrink-0" />
          <p>Credits are reserved before processing and automatically refunded if the provider fails.</p>
        </div>
      </aside>
    </div>
  );
}
