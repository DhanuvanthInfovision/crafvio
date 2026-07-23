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
