import { mockEmailProvider } from "./mock";
import type { GenerateEmailInput } from "@/lib/ai/types";

export async function generateEmail(input: GenerateEmailInput) {
  const provider = process.env.AI_PROVIDER || "mock";

  switch (provider) {
    case "mock":
      return mockEmailProvider.generate(input);
    default:
      // Real providers can be added here: OpenAI, Anthropic, Gemini, etc.
      return mockEmailProvider.generate(input);
  }
}
