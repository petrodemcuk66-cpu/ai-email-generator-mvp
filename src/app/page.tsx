import Link from "next/link";
import { ArrowRight, Bot, Mail, ShieldCheck, Sparkles, Wand2, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { benefits, faqs } from "@/lib/constants";

const useCases = [
  { icon: Mail, title: "Sales emails", description: "Generate outreach messages with a clear value proposition." },
  { icon: ShieldCheck, title: "Support replies", description: "Answer customers with a calm and helpful structure." },
  { icon: Wand2, title: "Recruiting", description: "Create candidate messages that feel personal." },
  { icon: Zap, title: "Follow-ups", description: "Turn a topic into a concise next-step email." },
];

export default function HomePage() {
  return (
    <>
      <section className="container-page grid gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-24">
        <div className="animate-fadeUp space-y-8">
          <Badge className="w-fit">AI-first email workflow</Badge>
          <div className="space-y-5">
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Write high-converting emails in seconds.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              MailForge AI turns a short idea into a polished email for sales, support, hiring, outreach, and customer success. Choose the tone, length, and let the generator do the first draft.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/register">
                Start free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/dashboard">Open dashboard</Link>
            </Button>
          </div>
          <div className="grid max-w-xl grid-cols-3 gap-4 text-sm text-muted-foreground">
            <div><strong className="block text-2xl text-white">30s</strong>average draft</div>
            <div><strong className="block text-2xl text-white">6</strong>tone presets</div>
            <div><strong className="block text-2xl text-white">0$</strong>mock AI mode</div>
          </div>
        </div>

        <div className="relative animate-fadeUp">
          <div className="absolute -inset-6 rounded-[2rem] bg-primary/20 blur-3xl" />
          <Card className="relative overflow-hidden shadow-glow">
            <CardContent className="space-y-5 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Bot className="h-4 w-4 text-primary" /> AI draft preview
                </div>
                <Badge variant="secondary">Mock provider</Badge>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <p className="text-sm text-muted-foreground">Subject</p>
                <h3 className="mt-1 text-xl font-semibold">Partnership opportunity for your team</h3>
                <div className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
                  <p>Hi Alex,</p>
                  <p>I noticed your team is scaling customer operations and wanted to share a simple way to reduce manual email work without losing a personal tone.</p>
                  <p>Would you be open to a quick 15-minute call this week?</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center text-xs text-muted-foreground">
                <div className="rounded-xl bg-white/5 p-3">Professional</div>
                <div className="rounded-xl bg-white/5 p-3">Medium</div>
                <div className="rounded-xl bg-white/5 p-3">CTA ready</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="features" className="container-page py-12">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Why MailForge</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Everything needed for fast email drafting</h2>
          <p className="mt-4 text-muted-foreground">A focused MVP with a clean architecture, responsive UI, and AI provider abstraction.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="transition duration-300 hover:-translate-y-1 hover:border-primary/50">
              <CardContent className="p-6">
                <benefit.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-5 text-xl font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-page py-12">
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 md:grid-cols-4 md:p-8">
          {useCases.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-3">
                <Icon className="h-7 w-7 text-primary" />
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="faq" className="container-page py-12 md:py-20">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge>FAQ</Badge>
            <h2 className="mt-4 text-3xl font-semibold text-white">Questions before you generate</h2>
            <p className="mt-4 text-muted-foreground">The MVP is designed to be simple to review and easy to extend.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <Card key={faq.question}>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-white">{faq.question}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="overflow-hidden rounded-[2rem] border border-primary/30 bg-primary/15 p-8 text-center md:p-12">
          <Sparkles className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-5 text-3xl font-semibold text-white md:text-4xl">Ready to generate your next email?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Create an account, open the dashboard, choose a tone and length, then generate a polished email draft.</p>
          <Button asChild className="mt-7" size="lg">
            <Link href="/register">Create free account</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
