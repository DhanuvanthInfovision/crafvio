import assert from "node:assert/strict";
import test from "node:test";
import { MockAiProvider } from "../lib/providers/mock";

test("mock provider returns the normalized provider contract", async () => {
  const provider = new MockAiProvider();
  const result = await provider.submit({
    jobId: "job-1",
    tool: "image-enhancer",
    mode: "Auto Improve",
    inputUrl: "mock-r2://temporary/test.png",
  });

  assert.equal(result.status, "completed");
  assert.match(result.providerJobId, /^mock_/);
  assert.equal(result.result?.mimeType, "image/jpeg");
});

test("mock provider exposes deterministic zero provider cost", async () => {
  const provider = new MockAiProvider();
  assert.equal(
    await provider.estimateCost({
      jobId: "job-2",
      tool: "background-remover",
      mode: "Preview",
      inputUrl: "mock-r2://temporary/test.png",
    }),
    0,
  );
});
