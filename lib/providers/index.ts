import "server-only";
import type { AiProvider } from "./types";
import { FalAiProvider } from "./fal";
import { MockAiProvider } from "./mock";

export function getAiProvider(): AiProvider {
  return process.env.FAL_KEY ? new FalAiProvider() : new MockAiProvider();
}
