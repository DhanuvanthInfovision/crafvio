"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Brush,
  Check,
  Download,
  FileText,
  LoaderCircle,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Square,
  UploadCloud,
  Undo2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ToolConfiguration, ToolDefinition } from "@/lib/tool-catalog";
import { toolImages } from "@/lib/tool-images";
import { cn } from "@/lib/utils";
import type { UploadProofVariant } from "@/lib/workspace-debug";

type UiStatus = "idle" | "uploading" | "processing" | "success" | "error";
type MaskPoint = { x: number; y: number };

const defaultConfigurations: Record<ToolDefinition["input"], readonly ToolConfiguration[]> = {
  image: [
    {
      id: "quality",
      label: "Quality",
      type: "select",
      defaultValue: "Standard",
      options: ["Preview", "Standard", "High"],
    },
    {
      id: "outputFormat",
      label: "Output format",
      type: "select",
      defaultValue: "PNG",
      options: ["PNG", "JPEG", "WebP"],
    },
  ],
  prompt: [
    {
      id: "aspectRatio",
      label: "Aspect ratio",
      type: "select",
      defaultValue: "1:1",
      options: ["1:1", "16:9", "9:16", "4:5"],
    },
    {
      id: "quality",
      label: "Quality",
      type: "select",
      defaultValue: "Standard",
      options: ["Draft", "Standard", "High"],
    },
  ],
  video: [
    {
      id: "duration",
      label: "Clip length",
      type: "select",
      defaultValue: "Original",
      options: ["Original", "5 seconds", "10 seconds", "30 seconds"],
    },
    {
      id: "quality",
      label: "Output quality",
      type: "select",
      defaultValue: "Standard",
      options: ["Preview", "Standard", "High"],
    },
  ],
  audio: [
    {
      id: "cleanupLevel",
      label: "Cleanup level",
      type: "select",
      defaultValue: "Balanced",
      options: ["Light", "Balanced", "Strong"],
    },
    {
      id: "language",
      label: "Language",
      type: "select",
      defaultValue: "Auto detect",
      options: ["Auto detect", "English", "Hindi", "Spanish"],
    },
  ],
};

function getEstimatedTokens(tool: ToolDefinition) {
  return tool.estimatedTokens ?? {
    image: 1200,
    prompt: 1800,
    video: 18000,
    audio: 1500,
  }[tool.input];
}

function getProofImage(tool: ToolDefinition) {
  return toolImages[tool.slug];
}

export function ToolWorkspace({
  tool,
  uploadProofVariant = "image-only",
}: {
  tool: ToolDefinition;
  uploadProofVariant?: UploadProofVariant;
}) {
  const router = useRouter();
  const [mode, setMode] = useState(tool.modes[0]);
  const [modelTier, setModelTier] = useState(tool.modelTiers[0]);
  const [status, setStatus] = useState<UiStatus>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [imageSize, setImageSize] = useState<{ width: number; height: number } | null>(null);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [comparePosition, setComparePosition] = useState(50);
  const [isCompareDragging, setIsCompareDragging] = useState(false);
  const [compareWidth, setCompareWidth] = useState(0);
  const [maskPoints, setMaskPoints] = useState<MaskPoint[]>([]);
  const [rectangle, setRectangle] = useState({ x: 0.38, y: 0.28, width: 0.24, height: 0.22 });
  const [brushSize, setBrushSize] = useState(28);
  const [ownershipConfirmed, setOwnershipConfirmed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const compareRef = useRef<HTMLDivElement>(null);
  const [configurationValues, setConfigurationValues] = useState<Record<string, string>>(() => {
    const initialConfigurations = tool.configurations?.length
      ? tool.configurations
      : defaultConfigurations[tool.input];
    return Object.fromEntries(
      initialConfigurations.map((configuration) => [configuration.id, configuration.defaultValue]),
    );
  });

  useEffect(() => {
    const node = compareRef.current;
    if (!node) return undefined;
    const syncWidth = () => setCompareWidth(node.clientWidth);
    syncWidth();
    const observer = new ResizeObserver(syncWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, [status, result, preview]);

  const effectiveConfigurations = tool.configurations?.length
    ? tool.configurations
    : defaultConfigurations[tool.input];
  const estimatedTokens = getEstimatedTokens(tool);
  const selectedAspectRatio = configurationValues.aspectRatio ?? "1:1";
  const [aspectWidth, aspectHeight] = selectedAspectRatio.split(":").map(Number);
  const promptPreviewStyle = {
    aspectRatio: `${aspectWidth} / ${aspectHeight}`,
    maxHeight: "min(52vh, 480px)",
    width: `min(100%, calc(min(52vh, 480px) * ${aspectWidth / Math.max(aspectHeight, 1)}))`,
    height: "auto",
  } as const;

  const isObjectRemover = tool.slug === "object-remover";
  const isBrushMode = isObjectRemover && mode === "Brush mask";
  const maskReady = isObjectRemover
    ? isBrushMode
      ? maskPoints.length > 0
      : true
    : true;

  function updateCompareFromClientX(clientX: number) {
    const node = compareRef.current;
    if (!node) return;
    const bounds = node.getBoundingClientRect();
    if (bounds.width <= 0) return;
    const next = ((clientX - bounds.left) / bounds.width) * 100;
    setComparePosition(Math.min(100, Math.max(0, next)));
  }

  function onComparePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsCompareDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateCompareFromClientX(event.clientX);
  }

  function onComparePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isCompareDragging) return;
    updateCompareFromClientX(event.clientX);
  }

  function onComparePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (!isCompareDragging) return;
    setIsCompareDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function selectFile(nextFile?: File) {
    if (!nextFile) return;
    const allowedTypes = tool.accept.split(",").filter(Boolean);
    if (allowedTypes.length > 0 && !allowedTypes.includes(nextFile.type)) {
      setError(`Choose a supported ${tool.input} file.`);
      setStatus("error");
      return;
    }
    if (tool.maxSizeMb > 0 && nextFile.size > tool.maxSizeMb * 1024 * 1024) {
      setError(`This file is larger than the ${tool.maxSizeMb} MB limit.`);
      setStatus("error");
      return;
    }
    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    setFile(nextFile);
    setPreview(
      nextFile.type.startsWith("image/") || nextFile.type.startsWith("video/")
        ? URL.createObjectURL(nextFile)
        : null,
    );
    setImageSize(null);
    setResult(null);
    setError(null);
    setMaskPoints([]);
    setRectangle({ x: 0.38, y: 0.28, width: 0.24, height: 0.22 });
    setStatus("idle");
  }

  function resetWorkspace() {
    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setImageSize(null);
    setResult(null);
    setError(null);
    setPrompt("");
    setStatus("idle");
    setMaskPoints([]);
    setRectangle({ x: 0.38, y: 0.28, width: 0.24, height: 0.22 });
    setOwnershipConfirmed(false);
    setComparePosition(50);
    if (inputRef.current) inputRef.current.value = "";
  }

  function updateMaskFromPointer(event: React.PointerEvent<HTMLDivElement>) {
    if (!isObjectRemover) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.min(0.95, Math.max(0.05, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(0.95, Math.max(0.05, (event.clientY - bounds.top) / bounds.height));
    if (isBrushMode) {
      setMaskPoints((current) => [...current.slice(-39), { x, y }]);
      return;
    }
    setRectangle((current) => ({
      ...current,
      x: Math.min(0.82, Math.max(0.02, x - current.width / 2)),
      y: Math.min(0.82, Math.max(0.02, y - current.height / 2)),
    }));
  }

  async function runJob() {
    if (tool.input !== "prompt" && !file) {
      inputRef.current?.click();
      return;
    }
    if (tool.input === "prompt" && prompt.trim().length < 3) {
      setError("Describe the image you want in at least a few words.");
      setStatus("error");
      return;
    }
    if (isObjectRemover && !ownershipConfirmed) {
      setError("Confirm you are authorized to modify this image before processing.");
      setStatus("error");
      return;
    }
    if (isObjectRemover && !maskReady) {
      setError("Mark the object or distraction you want to remove.");
      setStatus("error");
      return;
    }
    if (window.localStorage.getItem("crafvio_demo_signed_in") !== "true") {
      router.push(`/login?next=/tools/${tool.slug}`);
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
          modelTier,
          inputKey,
          prompt: prompt || undefined,
          aspectRatio: configurationValues.aspectRatio ?? "landscape",
          options: configurationValues,
          ownershipConfirmed: isObjectRemover ? ownershipConfirmed : undefined,
          mask: isObjectRemover
            ? isBrushMode
              ? { type: "brush", points: maskPoints, brushSize }
              : { type: "rectangle", rectangle }
            : undefined,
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
  const hasInput = tool.input === "prompt" ? prompt.trim().length > 0 || Boolean(file) : Boolean(file);
  const showSettings = hasInput || waiting || status === "success";
  const compactEmptyUpload = tool.input !== "prompt" && !showSettings;
  const isVideoPreview = file?.type.startsWith("video/") && preview;
  const sourceAspect = imageSize ? imageSize.width / imageSize.height : 4 / 3;
  const fitFrameStyle = {
    aspectRatio: `${sourceAspect}`,
    maxHeight: "min(62vh, 560px)",
    width: `min(100%, calc(min(62vh, 560px) * ${sourceAspect}))`,
  } as const;

  return (
    <div
      className={cn(
        "grid gap-5",
        showSettings && "xl:grid-cols-[minmax(0,1fr)_300px]",
      )}
    >
      <section
        className={cn(
          "w-full overflow-hidden rounded-[14px] border border-slate-200 bg-white",
          compactEmptyUpload && "min-h-[430px]",
          tool.input === "prompt" && !showSettings && "min-h-[520px]",
          // Keep the preview in view while scrolling through tall job settings,
          // then release once that settings column ends (showcase continues below).
          showSettings && "h-fit self-start xl:sticky xl:top-24 xl:z-10",
        )}
      >
        {status === "success" && result ? (
          <div className="flex flex-col">
            <div className="flex items-center border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <span className="grid size-6 place-items-center rounded-full bg-emerald-100">
                  <Check className="size-3.5" />
                </span>
                Result ready
              </div>
            </div>
            <div className="checkerboard flex w-full items-center justify-center overflow-hidden p-4">
              {preview && tool.input === "image" ? (
                <div
                  ref={compareRef}
                  className="relative max-w-full cursor-ew-resize touch-none overflow-hidden rounded-[14px] select-none"
                  style={fitFrameStyle}
                  onPointerDown={onComparePointerDown}
                  onPointerMove={onComparePointerMove}
                  onPointerUp={onComparePointerUp}
                  onPointerCancel={onComparePointerUp}
                  role="slider"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(comparePosition)}
                  aria-label="Before and after comparison"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowLeft") {
                      event.preventDefault();
                      setComparePosition((current) => Math.max(0, current - 2));
                    }
                    if (event.key === "ArrowRight") {
                      event.preventDefault();
                      setComparePosition((current) => Math.min(100, current + 2));
                    }
                  }}
                >
                  <Image
                    src={result}
                    alt="After result"
                    fill
                    unoptimized
                    className="object-contain"
                    draggable={false}
                  />
                  <div
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${comparePosition}%` }}
                  >
                    <div className="relative h-full" style={{ width: compareWidth || "100%" }}>
                      <Image
                        src={preview}
                        alt="Before original"
                        fill
                        unoptimized
                        className="object-contain"
                        draggable={false}
                        onLoadingComplete={(image) =>
                          setImageSize({ width: image.naturalWidth, height: image.naturalHeight })
                        }
                      />
                    </div>
                  </div>
                  <div
                    className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.35)]"
                    style={{ left: `${comparePosition}%`, transform: "translateX(-50%)" }}
                  >
                    <span className="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-950 shadow-xl">
                      <span className="flex gap-0.5">
                        <span className="h-3 w-0.5 rounded-full bg-slate-950" />
                        <span className="h-3 w-0.5 rounded-full bg-slate-950" />
                      </span>
                    </span>
                  </div>
                  <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-slate-950/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    Before
                  </div>
                  <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-slate-950/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    After
                  </div>
                </div>
              ) : tool.input === "prompt" && tool.category !== "video" ? (
                <div className="relative max-w-full overflow-hidden rounded-[14px]" style={promptPreviewStyle}>
                  <Image
                    src={result}
                    alt={`${tool.name} result`}
                    fill
                    unoptimized
                    className="object-contain"
                    onLoadingComplete={(image) =>
                      setImageSize({ width: image.naturalWidth, height: image.naturalHeight })
                    }
                  />
                </div>
              ) : tool.category === "video" ? (
                <div className="grid min-h-[280px] place-items-center p-8 text-center">
                  <div>
                    <div className="mx-auto grid size-20 place-items-center rounded-lg bg-slate-950 text-[#dfff63] shadow-sm">
                      <Sparkles className="size-8" />
                    </div>
                    <h2 className="mt-6 text-2xl font-semibold">Video preview ready</h2>
                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                      The finished clip will play here with download controls once a real provider is connected.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid min-h-[280px] place-items-center p-8 text-center">
                  <div>
                    <div className="mx-auto grid size-20 place-items-center rounded-lg bg-white shadow-sm ring-1 ring-slate-200">
                      <FileText className="size-8 text-slate-500" />
                    </div>
                    <h2 className="mt-6 text-2xl font-semibold">Output ready</h2>
                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                      Your mock {tool.output.toLowerCase()} is ready. Real processing will plug into this same job boundary.
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-3 border-t border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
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
              <div className="mx-auto grid size-20 place-items-center rounded-lg bg-[#dfff63]">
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
          <div
            className={cn(
              "gap-5 p-5 sm:p-6",
              showSettings ? "flex flex-col" : "grid min-h-[520px] lg:grid-cols-2 lg:items-stretch",
            )}
          >
            <div className="flex flex-col rounded-[14px] border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-violet-100 text-violet-700">
                  <Sparkles className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">Describe the result</p>
                  <p className="text-xs text-slate-500">Use text alone, or add a reference image first.</p>
                </div>
              </div>

              {tool.accept && (
                <button
                  type="button"
                  className={cn(
                    "mt-5 rounded-[14px] border border-dashed border-slate-300 bg-white p-4 text-left transition hover:border-slate-500",
                    file && "border-solid border-slate-200",
                  )}
                  onClick={() => inputRef.current?.click()}
                >
                  {preview && file?.type.startsWith("image/") ? (
                    <div className="flex items-center gap-3">
                      <div className="checkerboard relative size-16 overflow-hidden rounded-md border border-slate-200">
                        <Image src={preview} alt="Reference upload" fill unoptimized className="object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">Reference image added</p>
                        <p className="text-xs text-slate-500">Click to replace it, or use Start over to clear.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-md bg-[#dfff63]">
                        <UploadCloud className="size-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold">Optional reference upload</p>
                        <p className="text-xs text-slate-500">{tool.uploadHelp}</p>
                      </div>
                    </div>
                  )}
                </button>
              )}

              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                className={cn(
                  "mt-5 w-full resize-y rounded-[14px] border border-slate-200 bg-white p-5 text-base leading-7 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-100",
                  showSettings ? "min-h-36" : "min-h-44 flex-1",
                )}
                placeholder={
                  tool.category === "video"
                    ? "A cinematic product reveal with smooth camera motion, soft studio lighting, and a premium ad feel..."
                    : "A sculptural orange chair in a quiet concrete gallery, soft morning light, editorial product photography..."
                }
                aria-label={`${tool.name} prompt`}
              />
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                <span>Provider safety filters apply</span>
                <span>{prompt.length} / 1,500</span>
              </div>
            </div>

            <div
              className={cn(
                "flex flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white",
                !showSettings && "min-h-[22rem]",
              )}
            >
              <div className="checkerboard flex flex-1 items-center justify-center p-3">
                <div className="relative max-w-full overflow-hidden rounded-[12px]" style={promptPreviewStyle}>
                  {preview && file?.type.startsWith("image/") ? (
                    <Image src={preview} alt="Reference preview" fill unoptimized className="object-contain" />
                  ) : (
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${getProofImage(tool)}')` }}
                      role="img"
                      aria-label={`${tool.name} example preview`}
                    />
                  )}
                </div>
              </div>
              <div className="border-t border-slate-200 p-4">
                <p className="text-sm font-semibold">
                  {tool.category === "video" ? "Generated video will appear here" : "Generated image will appear here"}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {showSettings
                    ? "Preview moved below your prompt so job settings can sit beside this workspace."
                    : "Start typing to open job settings on the right and keep writing with a full-width prompt."}
                </p>
              </div>
            </div>
          </div>
        ) : file ? (
          <div className="flex w-full flex-col">
            {preview && tool.input === "image" ? (
              <div
                className={cn(
                  "checkerboard relative flex w-full items-center justify-center p-4",
                  isObjectRemover && "cursor-crosshair",
                )}
              >
                <div
                  className="relative max-w-full overflow-hidden rounded-[14px]"
                  style={fitFrameStyle}
                  onPointerDown={updateMaskFromPointer}
                >
                  <Image
                    src={preview}
                    alt="Selected source preview"
                    fill
                    unoptimized
                    className="object-contain"
                    onLoadingComplete={(image) =>
                      setImageSize({ width: image.naturalWidth, height: image.naturalHeight })
                    }
                  />
                {isObjectRemover && (
                  <div className="absolute inset-0">
                    {!isBrushMode ? (
                      <div
                        className="absolute border-2 border-[#dfff63] bg-[#dfff63]/20 shadow-[0_0_0_9999px_rgba(15,23,42,0.24)]"
                        style={{
                          left: `${rectangle.x * 100}%`,
                          top: `${rectangle.y * 100}%`,
                          width: `${rectangle.width * 100}%`,
                          height: `${rectangle.height * 100}%`,
                        }}
                      />
                    ) : (
                      maskPoints.map((point, index) => (
                        <span
                          key={`${point.x}-${point.y}-${index}`}
                          className="absolute rounded-full border border-white/80 bg-rose-500/55 shadow-lg"
                          style={{
                            left: `${point.x * 100}%`,
                            top: `${point.y * 100}%`,
                            width: brushSize,
                            height: brushSize,
                            transform: "translate(-50%, -50%)",
                          }}
                        />
                      ))
                    )}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2 rounded-lg bg-slate-950/90 p-2 text-xs font-semibold text-white backdrop-blur">
                      <span className="px-2">
                        {isBrushMode
                          ? `${maskPoints.length} brush ${maskPoints.length === 1 ? "point" : "points"}`
                          : "Click to move rectangle"}
                      </span>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1.5 hover:bg-white/15"
                        onClick={(event) => {
                          event.stopPropagation();
                          setMaskPoints((current) => current.slice(0, -1));
                        }}
                      >
                        <Undo2 className="size-3.5" /> Undo
                      </button>
                      <button
                        type="button"
                        className="rounded-md bg-white/10 px-2.5 py-1.5 hover:bg-white/15"
                        onClick={(event) => {
                          event.stopPropagation();
                          setMaskPoints([]);
                          setRectangle({ x: 0.38, y: 0.28, width: 0.24, height: 0.22 });
                        }}
                      >
                        Clear mask
                      </button>
                    </div>
                  </div>
                )}
                </div>
                <div className="absolute right-4 top-4 flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-lg transition hover:bg-slate-50"
                    onClick={(event) => {
                      event.stopPropagation();
                      inputRef.current?.click();
                    }}
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-slate-800"
                    onClick={(event) => {
                      event.stopPropagation();
                      resetWorkspace();
                    }}
                  >
                    <RefreshCw className="size-3.5" /> Start over
                  </button>
                </div>
              </div>
            ) : isVideoPreview ? (
              <div className="relative grid min-h-[590px] place-items-center bg-slate-950 p-4">
                <video
                  src={preview}
                  controls
                  className="max-h-[calc(100vh-10rem)] w-full rounded-lg object-contain"
                />
                <div className="absolute right-4 top-4 flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-lg transition hover:bg-slate-50"
                    onClick={(event) => {
                      event.stopPropagation();
                      inputRef.current?.click();
                    }}
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-white/20 transition hover:bg-slate-800"
                    onClick={(event) => {
                      event.stopPropagation();
                      resetWorkspace();
                    }}
                  >
                    <RefreshCw className="size-3.5" /> Start over
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative grid min-h-[590px] place-items-center bg-slate-50 p-8 text-center">
                <div className="max-w-md">
                  <div className="mx-auto grid size-20 place-items-center rounded-lg bg-white shadow-sm ring-1 ring-slate-200">
                    <FileText className="size-8 text-slate-500" />
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold">File ready</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Your upload is ready for {tool.shortName.toLowerCase()}.
                  </p>
                </div>
                <div className="absolute right-4 top-4 flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-lg transition hover:bg-slate-50"
                    onClick={(event) => {
                      event.stopPropagation();
                      inputRef.current?.click();
                    }}
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-slate-800"
                    onClick={(event) => {
                      event.stopPropagation();
                      resetWorkspace();
                    }}
                  >
                    <RefreshCw className="size-3.5" /> Start over
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            className="grid min-h-[430px] cursor-pointer place-items-center p-5 text-center"
            onClick={() => inputRef.current?.click()}
            onDragEnter={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(event) => {
              event.preventDefault();
              setIsDragging(false);
            }}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragging(false);
              selectFile(event.dataTransfer.files[0]);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
            }}
          >
            <div
              className={cn(
                "grid w-full max-w-4xl items-center gap-8 rounded-2xl border-2 border-dashed p-6 transition md:p-8",
                uploadProofVariant === "image-only" && "md:grid-cols-[0.95fr_1.05fr]",
                isDragging
                  ? "border-slate-950 bg-[#dfff63]/25 shadow-[0_0_0_6px_rgba(223,255,99,0.35)]"
                  : "border-slate-300 bg-white/70 hover:border-slate-500 hover:bg-white",
              )}
            >
              <div className={cn("text-center", uploadProofVariant === "image-only" && "md:text-left")}>
                <div
                  className={cn(
                    "mx-auto grid size-16 place-items-center rounded-lg bg-[#dfff63]",
                    uploadProofVariant === "image-only" && "md:mx-0",
                  )}
                >
                  <UploadCloud className="size-7" />
                </div>
                <h2 className="mt-5 text-2xl font-semibold">{tool.uploadTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Drag your file inside this dotted area, or choose it from your device. {tool.uploadHelp}
                </p>
                <Button className="mt-5" variant="secondary" type="button">
                  Choose file
                </Button>
              </div>
              {uploadProofVariant === "image-only" && (
                <div className="relative hidden overflow-hidden rounded-[14px] border border-slate-200 bg-white shadow-sm md:block">
                  <div
                    className="aspect-square bg-cover bg-center"
                    style={{ backgroundImage: `url('${getProofImage(tool)}')` }}
                    role="img"
                    aria-label={`${tool.name} example output`}
                  />
                </div>
              )}
            </div>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={tool.accept}
          className="sr-only"
          onChange={(event) => selectFile(event.target.files?.[0])}
        />
      </section>

      {showSettings && (
      <aside className="w-full rounded-[14px] border border-slate-200 bg-white p-5">
        <p className="text-xs font-semibold uppercase tracking-[.15em] text-slate-400">Job settings</p>
        <h2 className="mt-2 text-xl font-semibold">{tool.shortName}</h2>
        <div className="mt-7">
          <label className="text-sm font-semibold">Model tier</label>
          <div className="mt-3 grid gap-2">
            {tool.modelTiers.map((option) => (
              <button
                key={option}
                className={cn(
                  "flex items-center justify-between rounded-lg border px-4 py-3.5 text-left text-sm font-semibold capitalize transition",
                  option === modelTier
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 hover:border-slate-400",
                )}
                onClick={() => setModelTier(option)}
              >
                {option}
                {option === modelTier && <Check className="size-4 text-[#dfff63]" />}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-7">
          <label className="text-sm font-semibold">Mode</label>
          <div className="mt-3 grid gap-2">
            {tool.modes.map((option) => (
              <button
                key={option}
                className={cn(
                  "flex items-center justify-between rounded-lg border px-4 py-3.5 text-left text-sm font-semibold transition",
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
        <div className="mt-7 space-y-4">
          <div>
            <p className="text-sm font-semibold">Configuration</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              These controls mirror the options we will request from each provider route.
            </p>
          </div>
          {effectiveConfigurations.map((configuration) => (
            <label key={configuration.id} className="block text-sm font-semibold">
              {configuration.label}
              {configuration.type === "select" ? (
                <select
                  className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium outline-none transition focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
                  value={configurationValues[configuration.id] ?? configuration.defaultValue}
                  onChange={(event) =>
                    setConfigurationValues((current) => ({
                      ...current,
                      [configuration.id]: event.target.value,
                    }))
                  }
                >
                  {configuration.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
                  value={configurationValues[configuration.id] ?? configuration.defaultValue}
                  placeholder={configuration.placeholder}
                  onChange={(event) =>
                    setConfigurationValues((current) => ({
                      ...current,
                      [configuration.id]: event.target.value,
                    }))
                  }
                />
              )}
              {configuration.help && (
                <span className="mt-1 block text-xs font-normal leading-5 text-slate-500">
                  {configuration.help}
                </span>
              )}
            </label>
          ))}
        </div>
        {isObjectRemover && (
          <div className="mt-7 space-y-4">
            <div className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">Mask controls</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {isBrushMode ? "Click the image to paint removal points." : "Click the image to place the box."}
                  </p>
                </div>
                {isBrushMode ? <Brush className="size-4 text-slate-400" /> : <Square className="size-4 text-slate-400" />}
              </div>
              {isBrushMode && (
                <label className="mt-4 block text-xs font-semibold text-slate-500">
                  Brush size
                  <input
                    className="mt-2 w-full accent-slate-950"
                    type="range"
                    min="8"
                    max="80"
                    value={brushSize}
                    onChange={(event) => setBrushSize(Number(event.target.value))}
                  />
                </label>
              )}
            </div>
            <label className="flex gap-3 rounded-lg border border-slate-200 p-4 text-sm">
              <input
                type="checkbox"
                className="mt-1 size-4 accent-slate-950"
                checked={ownershipConfirmed}
                onChange={(event) => setOwnershipConfirmed(event.target.checked)}
              />
              <span>
                <span className="flex items-center gap-2 font-semibold">
                  <ShieldCheck className="size-4 text-emerald-600" />
                  I can modify this image
                </span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">
                  Required for object, text, or distraction removal.
                </span>
              </span>
            </label>
          </div>
        )}
        <div className="mt-7 rounded-lg bg-slate-50 p-4">
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="text-slate-500">Processing estimate</span>
            <strong className="text-right">
              {estimatedTokens.toLocaleString()} tokens · {tool.credits} credits
            </strong>
          </div>
          <div className="mt-3 border-t border-slate-200 pt-3" />
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Output</span>
            <strong className="text-right">{tool.output}</strong>
          </div>
        </div>
        {status === "error" && error && (
          <div className="mt-4 flex gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-800" role="alert">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{error} <span className="block pt-1 text-xs text-red-600">Ref: PF-DEMO</span></span>
          </div>
        )}
        <Button className="mt-5 w-full" variant="lime" size="lg" onClick={runJob} disabled={waiting}>
          {waiting ? <LoaderCircle className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
          {status === "success"
            ? "Run another job"
            : tool.input === "prompt"
              ? tool.category === "video"
                ? "Generate video"
                : "Generate image"
              : tool.input === "image"
                ? "Process image"
                : `Process file · ${tool.credits} credits`}
          {!waiting && <ArrowRight className="size-4" />}
        </Button>
        <Button
          className="mt-3 w-full"
          variant="secondary"
          size="lg"
          type="button"
          onClick={resetWorkspace}
          disabled={waiting}
        >
          <RefreshCw className="size-4" /> Start over
        </Button>
        {tool.slug === "background-remover" && (
          <p className="mt-3 text-xs leading-5 text-slate-500">
            Transparent PNG is always used for cutouts, so format options stay fixed.
          </p>
        )}
        <div className="mt-5 flex gap-2.5 text-xs leading-5 text-slate-500">
          <LockKeyhole className="mt-0.5 size-4 shrink-0" />
          <p>
            {tool.tier === "limited"
              ? "Preview attempts use lower limits; HD exports reserve credits and refund automatically if the provider fails."
              : "Credits are reserved before processing and automatically refunded if the provider fails."}
          </p>
        </div>
      </aside>
      )}
    </div>
  );
}
