"use client";

import { FormEvent, useState } from "react";
import { ClipboardCheck, Loader2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function PastPapersPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyze(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    const response = await fetch("/api/past-paper", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });
    const data = (await response.json()) as { explanation?: string; error?: string };
    setAnswer(data.explanation ?? data.error ?? "");
    setLoading(false);
  }

  return (
    <AppShell title="Past Paper Analyzer">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center gap-3">
            <ClipboardCheck className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold">Paste a question</h2>
          </div>
          <form onSubmit={analyze} className="space-y-4">
            <Textarea value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Example: Describe the management of severe malaria in an adult..." required />
            <Button type="submit" disabled={loading || !question.trim()}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Analyze paper
            </Button>
          </form>
        </Card>
        <Card>
          <h2 className="text-xl font-bold">Explanation</h2>
          <div className="mt-4 whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm leading-7 text-muted-foreground">
            {answer || "Your marking-scheme style explanation will appear here."}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
