import { z } from "zod";
import { getTool, toolSlugs } from "./tool-catalog";

const uploadContentTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "audio/mpeg",
  "audio/wav",
  "audio/x-wav",
  "audio/mp4",
  "audio/aac",
  "audio/webm",
  "application/pdf",
] as const;

const maxUploadSizeByType: Record<(typeof uploadContentTypes)[number], number> = {
  "image/jpeg": 15 * 1024 * 1024,
  "image/png": 15 * 1024 * 1024,
  "image/webp": 15 * 1024 * 1024,
  "video/mp4": 200 * 1024 * 1024,
  "video/webm": 200 * 1024 * 1024,
  "video/quicktime": 200 * 1024 * 1024,
  "audio/mpeg": 100 * 1024 * 1024,
  "audio/wav": 100 * 1024 * 1024,
  "audio/x-wav": 100 * 1024 * 1024,
  "audio/mp4": 100 * 1024 * 1024,
  "audio/aac": 100 * 1024 * 1024,
  "audio/webm": 100 * 1024 * 1024,
  "application/pdf": 50 * 1024 * 1024,
};

export const uploadSignSchema = z
  .object({
    filename: z.string().min(1).max(180),
    contentType: z.enum(uploadContentTypes),
    size: z.number().int().positive(),
  })
  .superRefine((input, context) => {
    const maxSize = maxUploadSizeByType[input.contentType];
    if (input.size > maxSize) {
      context.addIssue({
        code: "custom",
        message: `File is larger than the ${Math.round(maxSize / 1024 / 1024)} MB limit.`,
        path: ["size"],
      });
    }
  });

export const createJobSchema = z
  .object({
    tool: z.enum(toolSlugs),
    mode: z.string().min(1).max(40),
    modelTier: z.enum(["fast", "default", "pro"]).optional(),
    inputKey: z.string().min(1).max(500).optional(),
    prompt: z.string().trim().min(3).max(1500).optional(),
    aspectRatio: z.string().min(1).max(30).optional(),
    options: z.record(z.string(), z.string()).optional(),
    mask: z
      .object({
        type: z.enum(["rectangle", "brush"]),
        rectangle: z
          .object({
            x: z.number().min(0).max(1),
            y: z.number().min(0).max(1),
            width: z.number().positive().max(1),
            height: z.number().positive().max(1),
          })
          .optional(),
        points: z.array(z.object({ x: z.number().min(0).max(1), y: z.number().min(0).max(1) })).max(80).optional(),
        brushSize: z.number().int().min(8).max(80).optional(),
      })
      .optional(),
    ownershipConfirmed: z.boolean().optional(),
    idempotencyKey: z.string().min(12).max(120),
  })
  .superRefine((input, context) => {
    const tool = getTool(input.tool);
    const isGenerator = tool?.input === "prompt";
    const isObjectRemover = input.tool === "object-remover";
    if (isGenerator && !input.prompt) {
      context.addIssue({
        code: "custom",
        message: "A prompt is required for image generation.",
        path: ["prompt"],
      });
    }
    if (!isGenerator && !input.inputKey) {
      context.addIssue({
        code: "custom",
        message: "An uploaded file is required.",
        path: ["inputKey"],
      });
    }
    if (isObjectRemover) {
      if (!input.ownershipConfirmed) {
        context.addIssue({
          code: "custom",
          message: "Confirm you are authorized to modify this image.",
          path: ["ownershipConfirmed"],
        });
      }
      if (!input.mask) {
        context.addIssue({
          code: "custom",
          message: "Select the object or distraction to remove.",
          path: ["mask"],
        });
      }
      if (input.mask?.type === "rectangle" && !input.mask.rectangle) {
        context.addIssue({
          code: "custom",
          message: "Rectangle selection metadata is required.",
          path: ["mask", "rectangle"],
        });
      }
      if (input.mask?.type === "brush" && !input.mask.points?.length) {
        context.addIssue({
          code: "custom",
          message: "Brush at least one mask point before processing.",
          path: ["mask", "points"],
        });
      }
    }
  });

export const paymentOrderSchema = z.object({
  pack: z.enum(["starter", "creator"]),
  idempotencyKey: z.string().min(12).max(120),
});
