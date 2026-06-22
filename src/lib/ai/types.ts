export type EmailTone = "professional" | "friendly" | "persuasive" | "casual" | "formal" | "supportive";
export type EmailLength = "short" | "medium" | "long";

export type GenerateEmailInput = {
  topic: string;
  tone: EmailTone;
  length: EmailLength;
};

export type GeneratedEmail = {
  subject: string;
  preview: string;
  body: string;
  meta: {
    provider: string;
    tone: EmailTone;
    length: EmailLength;
    generatedAt: string;
  };
};

export interface AIEmailProvider {
  generate(input: GenerateEmailInput): Promise<GeneratedEmail>;
}
