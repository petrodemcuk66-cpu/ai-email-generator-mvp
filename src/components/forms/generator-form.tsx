"use client";

import { FormEvent, useState } from "react";
import { Copy, Loader2, MailCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { lengthOptions, toneOptions } from "@/lib/constants";
import type { GeneratedEmail } from "@/lib/ai/types";

export function GeneratorForm() {
  const [topic, setTopic] = useState("Follow up with a potential client after a product demo");
  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState("medium");
  const [result, setResult] = useState<GeneratedEmail | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);
    setCopied(false);
    setLoading(true);

    try {
      const response = await fetch("/api/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, tone, length }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to generate email.");
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setLoading(false);
    }
  }

  async function copyResult() {
    if (!result) return;
    await navigator.clipboard.writeText(`Subject: ${result.subject}

${result.body}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <Card>
        <CardHeader>
          <CardTitle>Generation settings</CardTitle>
          <p className="text-sm text-muted-foreground">Use mock AI mode to generate a realistic draft.</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="topic">Email topic</Label>
              <Textarea
                id="topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                placeholder="Describe what this email should be about..."
                required
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <Select id="tone" value={tone} onChange={(event) => setTone(event.target.value)}>
                  {toneOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="length">Length</Label>
                <Select id="length" value={length} onChange={(event) => setLength(event.target.value)}>
                  {lengthOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </Select>
              </div>
            </div>
            {error ? <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-red-200">{error}</div> : null}
            <Button className="w-full" size="lg" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Generate
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="min-h-[460px]">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle>Generated result</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">Preview, copy, and edit the generated email.</p>
            </div>
            {result ? <Button variant="secondary" size="sm" onClick={copyResult}><Copy className="mr-2 h-4 w-4" />{copied ? "Copied" : "Copy"}</Button> : null}
          </div>
        </CardHeader>
        <CardContent>
          {!result && !loading ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-8 text-center">
              <MailCheck className="h-12 w-12 text-primary" />
              <h3 className="mt-4 text-xl font-semibold text-white">Your draft will appear here</h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">Fill in the topic, choose style options, and generate a polished email draft.</p>
            </div>
          ) : null}

          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-muted-foreground">
              <Loader2 className="mr-3 h-5 w-5 animate-spin" /> Generating email...
            </div>
          ) : null}

          {result ? (
            <div className="space-y-5 rounded-2xl border border-white/10 bg-black/20 p-5">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Subject</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{result.subject}</h3>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Body</p>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-7 text-muted-foreground">{result.body}</pre>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span className="rounded-full bg-white/10 px-3 py-1">Provider: {result.meta.provider}</span>
                <span className="rounded-full bg-white/10 px-3 py-1">Tone: {result.meta.tone}</span>
                <span className="rounded-full bg-white/10 px-3 py-1">Length: {result.meta.length}</span>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
