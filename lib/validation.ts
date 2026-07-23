import { z } from "zod";
import { toolSlugs } from "./tool-catalog";

export const uploadSignSchema = z.object({
  filename: z.string().min(1).max(180),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  size: z.number().int().positive().max(15 * 1024 * 1024),
});

export const createJobSchema = z
  .object({
    tool: z.enum(toolSlugs),
    mode: z.string().min(1).max(40),
    inputKey: z.string().min(1).max(500).optional(),
    prompt: z.string().trim().min(3).max(1500).optional(),
    aspectRatio: z
      .enum(["square", "portrait", "landscape", "vertical-social"])
      .optional(),
    idempotencyKey: z.string().min(12).max(120),
  })
  .superRefine((input, context) => {
    const isGenerator = input.tool === "ai-image-generator";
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
        message: "An uploaded image is required.",
        path: ["inputKey"],
      });
    }
  });

export const paymentOrderSchema = z.object({
  pack: z.enum(["starter", "creator"]),
  idempotencyKey: z.string().min(12).max(120),
});
