import { Clock, Layers3, LockKeyhole, MessageSquareText, Rocket, Settings2 } from "lucide-react";

export const benefits = [
  {
    title: "Fast first drafts",
    description: "Turn a small topic into a structured email draft that is ready to edit and send.",
    icon: Clock,
  },
  {
    title: "Tone control",
    description: "Switch between professional, friendly, persuasive, casual, formal, and supportive writing.",
    icon: MessageSquareText,
  },
  {
    title: "Replaceable AI layer",
    description: "The MVP uses mock AI, but the provider architecture can be replaced by OpenAI, Anthropic, or Gemini.",
    icon: Layers3,
  },
  {
    title: "Protected dashboard",
    description: "Demo authentication demonstrates registration, login, logout, profile, and guarded app pages.",
    icon: LockKeyhole,
  },
  {
    title: "Premium flow",
    description: "Pricing and upgrade UI is included, ready for future Stripe integration.",
    icon: Rocket,
  },
  {
    title: "Clean TypeScript",
    description: "Separated modules, typed props, reusable UI components, and clear error states.",
    icon: Settings2,
  },
];

export const faqs = [
  {
    question: "Does this MVP use paid AI APIs?",
    answer: "No. It uses mock AI by default, so it can be deployed and reviewed without API keys or paid usage.",
  },
  {
    question: "Can mock AI be replaced with a real model?",
    answer: "Yes. The generation logic is separated into a provider layer, so OpenAI, Anthropic, Gemini, or another provider can be connected later.",
  },
  {
    question: "Is authentication production-ready?",
    answer: "No. Authentication is a demo localStorage flow for the MVP. In production it should be replaced with Supabase, Auth.js, Firebase, or a backend session system.",
  },
  {
    question: "Is the app responsive?",
    answer: "Yes. Pages are designed for desktop, tablet, and mobile screens using Tailwind responsive classes.",
  },
];

export const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    features: ["Mock AI generation", "Basic tones", "Dashboard access", "Profile page"],
  },
  {
    name: "Pro",
    price: "$19",
    highlight: true,
    features: ["Unlimited drafts", "Premium tones", "Generation history", "Priority support"],
  },
  {
    name: "Team",
    price: "$49",
    features: ["Team workspace", "Shared templates", "Admin controls", "Billing-ready architecture"],
  },
];

export const toneOptions = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "persuasive", label: "Persuasive" },
  { value: "casual", label: "Casual" },
  { value: "formal", label: "Formal" },
  { value: "supportive", label: "Supportive" },
];

export const lengthOptions = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "long", label: "Long" },
];
