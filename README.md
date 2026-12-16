# MailForge AI

An AI email generator MVP. You type a short idea, pick a tone and a length, and get a first draft of an email for sales, support, hiring, outreach or follow-ups.

Live demo: https://ai-email-generator-mvp.vercel.app

Built with Next.js, TypeScript and Tailwind CSS.

## Screenshots

<img width="649" alt="MailForge AI screenshot 1" src="https://github.com/user-attachments/assets/32a3dfdb-210f-4c03-9ba5-dee994a8235c" />

<img width="1034" alt="MailForge AI screenshot 2" src="https://github.com/user-attachments/assets/38548c2d-ce22-4d79-a83a-cb0d3f9cc81f" />

<img width="1040" alt="MailForge AI screenshot 3" src="https://github.com/user-attachments/assets/b3d96945-d737-424c-af35-81039368b8b9" />

<img width="1083" alt="MailForge AI screenshot 4" src="https://github.com/user-attachments/assets/12ec23f7-aa6e-4b06-9873-d79642f631c4" />

<img width="1144" alt="MailForge AI screenshot 5" src="https://github.com/user-attachments/assets/33c09ac6-af01-491e-a484-7e5d3bf43799" />

## What's in it

- Email generation with six tone presets: professional, friendly, persuasive, casual, formal and supportive
- Length control for the draft
- Registration, login, logout, a profile page and a protected dashboard
- A pricing page and upgrade flow, ready for a Stripe integration later
- Responsive layout for desktop, tablet and mobile

## About the AI part

The app uses a **mock AI provider** by default, so it runs and deploys without API keys or any paid usage. The generation logic is separated into its own provider layer, which means OpenAI, Anthropic or Gemini can be plugged in by writing one adapter, without touching the UI.

I did it this way on purpose. The goal of the MVP was the product flow and a clean structure, not a wrapper around one specific API.

## Limitations

This is a test project, and it says so:

- Authentication is a demo flow stored in `localStorage`. It shows how registration, login and guarded pages work, but it is not production-ready. For a real product it should be replaced with something like Supabase, Auth.js or Firebase.
- The generated drafts come from the mock provider, not a real model.
- There is no payment processing yet, only the pricing UI.

## Running it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/petrodemcuk66-cpu/ai-email-generator-mvp.git
cd ai-email-generator-mvp
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Project layout

- `src/` the application: pages, components and the AI provider layer
- `.github/workflows/` CI configuration
- `Dockerfile` for running the app in a container

## Plugging in a real model

1. Add your provider key to `.env.local`.
2. Write an adapter that implements the same interface as the mock provider.
3. Switch the provider in the generation module.

## Author

Petro Demchuk, web developer from Ukraine. [GitHub](https://github.com/petrodemcuk66-cpu) / [LinkedIn](https://www.linkedin.com/in/petrodemchuk)
