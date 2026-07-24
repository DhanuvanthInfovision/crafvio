import assert from "node:assert/strict";
import test from "node:test";
import { createJobSchema, paymentOrderSchema, uploadSignSchema } from "../lib/validation";

test("accepts a validated background-removal job", () => {
  const result = createJobSchema.parse({
    tool: "background-remover",
    mode: "HD",
    inputKey: "temporary/test.png",
    idempotencyKey: "123456789012",
  });
  assert.equal(result.tool, "background-remover");
});

test("requires a prompt for generation", () => {
  const result = createJobSchema.safeParse({
    tool: "ai-image-generator",
    mode: "Fast",
    idempotencyKey: "123456789012",
  });
  assert.equal(result.success, false);
});

test("accepts object removal as a credit-based image tool", () => {
  const result = createJobSchema.parse({
    tool: "object-remover",
    mode: "Rectangle selection",
    inputKey: "temporary/object-source.webp",
    ownershipConfirmed: true,
    mask: {
      type: "rectangle",
      rectangle: { x: 0.34, y: 0.28, width: 0.24, height: 0.22 },
    },
    idempotencyKey: "123456789012",
  });
  assert.equal(result.tool, "object-remover");
});

test("accepts everyday AI solutions across image, video, and audio categories", () => {
  for (const tool of ["background-changer", "image-to-video", "text-to-video", "video-to-video", "automatic-subtitles", "noise-remover"]) {
    const result = createJobSchema.parse({
      tool,
      mode: "Balanced",
      inputKey: tool === "text-to-video" ? undefined : `temporary/${tool}-source`,
      prompt: tool === "text-to-video" ? "A quick product reveal with clean studio lighting" : undefined,
      idempotencyKey: `123456789012-${tool}`,
    });
    assert.equal(result.tool, tool);
  }
});

test("requires authorization and a mask for object removal", () => {
  const result = createJobSchema.safeParse({
    tool: "object-remover",
    mode: "Brush mask",
    inputKey: "temporary/object-source.webp",
    idempotencyKey: "123456789012",
  });
  assert.equal(result.success, false);
});

test("rejects unsupported upload types and oversized files", () => {
  assert.equal(
    uploadSignSchema.safeParse({
      filename: "unsafe.svg",
      contentType: "image/svg+xml",
      size: 100,
    }).success,
    false,
  );
  assert.equal(
    uploadSignSchema.safeParse({
      filename: "huge.png",
      contentType: "image/png",
      size: 16 * 1024 * 1024,
    }).success,
    false,
  );
  assert.equal(
    uploadSignSchema.safeParse({
      filename: "short.mp4",
      contentType: "video/mp4",
      size: 120 * 1024 * 1024,
    }).success,
    true,
  );
  assert.equal(
    uploadSignSchema.safeParse({
      filename: "huge.pdf",
      contentType: "application/pdf",
      size: 60 * 1024 * 1024,
    }).success,
    false,
  );
});

test("allows only known credit packs", () => {
  assert.equal(
    paymentOrderSchema.safeParse({
      pack: "starter",
      idempotencyKey: "123456789012",
    }).success,
    true,
  );
  assert.equal(
    paymentOrderSchema.safeParse({
      pack: "unlimited",
      idempotencyKey: "123456789012",
    }).success,
    false,
  );
});
