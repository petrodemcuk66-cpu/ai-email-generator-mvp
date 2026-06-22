import type { AIEmailProvider, GenerateEmailInput, GeneratedEmail } from "@/lib/ai/types";

const toneOpeners: Record<string, string> = {
  professional: "I hope you are doing well.",
  friendly: "Hope your week is going great!",
  persuasive: "I wanted to share a practical opportunity that could make a real difference for your team.",
  casual: "Quick note for you.",
  formal: "I am writing to provide a clear proposal regarding the topic below.",
  supportive: "I wanted to reach out with a helpful suggestion and a simple next step.",
};

const toneClosers: Record<string, string> = {
  professional: "Best regards,",
  friendly: "Warmly,",
  persuasive: "Looking forward to your thoughts,",
  casual: "Thanks,",
  formal: "Sincerely,",
  supportive: "Happy to help,",
};

function buildBody({ topic, tone, length }: GenerateEmailInput) {
  const opener = toneOpeners[tone];
  const closer = toneClosers[tone];

  const core = [
    "Hi there,",
    "",
    opener,
    "",
    `I wanted to follow up about ${topic}. The main goal is to keep the message clear, useful, and easy to act on without adding unnecessary complexity.`,
  ];

  if (length !== "short") {
    core.push(
      "",
      "Based on the current context, the best next step is to align on expectations, confirm priorities, and move forward with a simple action plan. This keeps the conversation focused and helps both sides understand what should happen next.",
    );
  }

  if (length === "long") {
    core.push(
      "",
      "To make this easier, I suggest starting with a short confirmation of the desired outcome, then reviewing the key details, and finally agreeing on the timeline. This approach reduces back-and-forth and makes the message more actionable.",
    );
  }

  core.push("", "Would you be open to discussing the next step this week?", "", closer, "MailForge AI");

  return core.join("\n");
}

export const mockEmailProvider: AIEmailProvider = {
  async generate(input: GenerateEmailInput): Promise<GeneratedEmail> {
    await new Promise((resolve) => setTimeout(resolve, 700));

    const subjectBase = input.topic.length > 58 ? `${input.topic.slice(0, 58)}...` : input.topic;
    const body = buildBody(input);

    return {
      subject: `${input.tone === "persuasive" ? "Opportunity:" : "Re:"} ${subjectBase}`,
      preview: body.split("\n").find((line) => line.length > 20) || "Generated email draft",
      body,
      meta: {
        provider: "mock",
        tone: input.tone,
        length: input.length,
        generatedAt: new Date().toISOString(),
      },
    };
  },
};
