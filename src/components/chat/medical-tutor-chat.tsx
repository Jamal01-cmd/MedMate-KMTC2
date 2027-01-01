"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Bot, Menu, MessageSquarePlus, MoreHorizontal, PanelLeftClose, Save, Search, Send, Trash2, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MarkdownMessage } from "@/components/chat/markdown-message";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type Conversation = {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
};

const storageKey = "medmate-kmtc-conversations";

const starterMessage: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hello. I am your **MedMate KMTC AI tutor**. Ask a medical question, paste a past paper item, or practise a viva/OSCE station.\n\nTry: `Explain acute asthma management in exam mode.`"
};

const quickPrompts = [
  "Explain this in KMTC exam style",
  "Create a viva checklist",
  "Make an OSCE station",
  "Show the drug calculation steps"
];

function createConversation(): Conversation {
  return {
    id: crypto.randomUUID(),
    title: "New medical tutoring chat",
    updatedAt: new Date().toISOString(),
    messages: [starterMessage]
  };
}

function titleFromMessage(message: string) {
  return message.trim().replace(/\s+/g, " ").slice(0, 48) || "Medical tutoring chat";
}

export function MedicalTutorChat() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState("");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadConversations() {
      const remote = await fetch("/api/conversations").catch(() => null);
      if (remote?.ok) {
        const data = (await remote.json()) as {
          conversations: Array<{ id: string; title: string; updated_at: string; messages: ChatMessage[] }>;
        };
        if (!cancelled && data.conversations.length > 0) {
          const synced = data.conversations.map((conversation) => ({
            id: conversation.id,
            title: conversation.title,
            updatedAt: conversation.updated_at,
            messages: conversation.messages.length > 0 ? conversation.messages : [starterMessage]
          }));
          setConversations(synced);
          setActiveId(synced[0].id);
          return;
        }
      }

      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as Conversation[];
          if (!cancelled && Array.isArray(parsed) && parsed.length > 0) {
            setConversations(parsed);
            setActiveId(parsed[0].id);
            return;
          }
        } catch {
          window.localStorage.removeItem(storageKey);
        }
      }

      if (!cancelled) {
        const initial = createConversation();
        setConversations([initial]);
        setActiveId(initial.id);
      }
    }

    void loadConversations();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (conversations.length > 0) {
      window.localStorage.setItem(storageKey, JSON.stringify(conversations));
    }
  }, [conversations]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [conversations, activeId, loading]);

  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeId) ?? conversations[0],
    [activeId, conversations]
  );

  const filteredConversations = conversations.filter((conversation) =>
    conversation.title.toLowerCase().includes(query.toLowerCase())
  );

  function updateActiveConversation(updater: (conversation: Conversation) => Conversation) {
    setConversations((current) =>
      current.map((conversation) => (conversation.id === activeConversation?.id ? updater(conversation) : conversation))
    );
  }

  function newChat() {
    const conversation = createConversation();
    setConversations((current) => [conversation, ...current]);
    setActiveId(conversation.id);
    setSidebarOpen(false);
  }

  function deleteConversation(id: string) {
    const next = conversations.filter((conversation) => conversation.id !== id);
    if (next.length === 0) {
      const replacement = createConversation();
      setConversations([replacement]);
      setActiveId(replacement.id);
      return;
    }

    setConversations(next);
    if (activeId === id) {
      setActiveId(next[0].id);
    }
  }

  async function submitMessage(event?: FormEvent) {
    event?.preventDefault();
    if (!input.trim() || loading || !activeConversation) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim()
    };
    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: ""
    };
    const nextMessages = [...activeConversation.messages, userMessage, assistantMessage];

    updateActiveConversation((conversation) => ({
      ...conversation,
      title: conversation.messages.length <= 1 ? titleFromMessage(userMessage.content) : conversation.title,
      updatedAt: new Date().toISOString(),
      messages: nextMessages
    }));
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stream: true,
          messages: [...activeConversation.messages, userMessage]
            .filter((message) => message.id !== "welcome")
            .map(({ role, content }) => ({ role, content }))
        })
      });

      if (!response.body) {
        throw new Error("No response stream.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantText += decoder.decode(value, { stream: true });

        updateActiveConversation((conversation) => ({
          ...conversation,
          updatedAt: new Date().toISOString(),
          messages: conversation.messages.map((message) =>
            message.id === assistantMessage.id ? { ...message, content: assistantText } : message
          )
        }));
      }

      await persistConversation({
        ...activeConversation,
        title: activeConversation.messages.length <= 1 ? titleFromMessage(userMessage.content) : activeConversation.title,
        updatedAt: new Date().toISOString(),
        messages: [...activeConversation.messages, userMessage, { ...assistantMessage, content: assistantText }]
      });
    } catch {
      updateActiveConversation((conversation) => ({
        ...conversation,
        messages: conversation.messages.map((message) =>
          message.id === assistantMessage.id
            ? { ...message, content: "I could not connect to the AI tutor. Please try again." }
            : message
        )
      }));
    } finally {
      setLoading(false);
    }
  }

  function saveConversation() {
    if (!activeConversation) return;
    window.localStorage.setItem(storageKey, JSON.stringify(conversations));
    void persistConversation(activeConversation);
  }

  async function persistConversation(conversation: Conversation) {
    await fetch("/api/conversations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: conversation.id,
        title: conversation.title,
        messages: conversation.messages.filter((message) => message.id !== "welcome")
      })
    }).catch(() => null);
  }

  if (!activeConversation) {
    return <div className="p-6 text-sm text-muted-foreground">Loading tutor workspace...</div>;
  }

  return (
    <div className="relative -m-4 h-[calc(100vh-4rem)] overflow-hidden bg-background sm:-m-8 lg:flex">
      <aside
        className={cn(
          "absolute inset-y-0 left-0 z-30 flex w-80 flex-col border-r bg-white/92 backdrop-blur-xl transition-transform dark:bg-slate-950/92 lg:relative lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b p-4">
          <div>
            <p className="text-sm font-bold">Conversations</p>
            <p className="text-xs text-muted-foreground">Saved on this device</p>
          </div>
          <Button variant="ghost" className="h-9 w-9 px-0 lg:hidden" onClick={() => setSidebarOpen(false)}>
            <PanelLeftClose className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3 p-4">
          <Button className="w-full" onClick={newChat}>
            <MessageSquarePlus className="h-4 w-4" />
            New chat
          </Button>
          <div className="flex items-center gap-2 rounded-md border bg-background px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              className="h-10 w-full bg-transparent text-sm outline-none"
              placeholder="Search history"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 space-y-2 overflow-y-auto px-3 pb-4">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              className={cn(
                "group flex w-full items-start gap-2 rounded-md p-2 transition hover:bg-muted",
                conversation.id === activeConversation.id && "bg-muted"
              )}
            >
              <button
                onClick={(event) => {
                  event.preventDefault();
                  setActiveId(conversation.id);
                  setSidebarOpen(false);
                }}
                className="flex min-w-0 flex-1 items-start gap-2 rounded p-1 text-left"
              >
                <MoreHorizontal className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{conversation.title}</span>
                  <span className="text-xs text-muted-foreground">{new Date(conversation.updatedAt).toLocaleDateString()}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => deleteConversation(conversation.id)}
                className="mt-1 rounded p-1 text-muted-foreground opacity-100 hover:bg-background hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100"
                aria-label={`Delete ${conversation.title}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </aside>

      {sidebarOpen && <button className="absolute inset-0 z-20 bg-slate-950/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <section className="flex h-full min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b bg-background/86 px-4 backdrop-blur-xl">
          <div className="flex min-w-0 items-center gap-3">
            <Button variant="ghost" className="h-10 w-10 px-0 lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <div className="min-w-0">
              <h1 className="truncate text-base font-black sm:text-lg">{activeConversation.title}</h1>
              <p className="text-xs text-muted-foreground">Streaming AI medical tutor with markdown support</p>
            </div>
          </div>
          <Button variant="secondary" className="h-10 px-3" onClick={saveConversation}>
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save</span>
          </Button>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-4xl space-y-6">
            {activeConversation.messages.map((message) => (
              <div key={message.id} className={cn("flex gap-3", message.role === "user" && "justify-end")}>
                {message.role === "assistant" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[min(760px,88vw)] rounded-lg px-4 py-3 text-sm leading-7 shadow-sm",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "border bg-white/84 text-foreground dark:bg-slate-950/76"
                  )}
                >
                  {message.content ? (
                    message.role === "assistant" ? (
                      <MarkdownMessage content={message.content} />
                    ) : (
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    )
                  ) : (
                    <div className="flex items-center gap-1 py-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
                    </div>
                  )}
                  {loading && message.id === activeConversation.messages.at(-1)?.id && message.content && (
                    <span className="ml-1 inline-block h-4 w-2 animate-pulse rounded-sm bg-primary align-middle" />
                  )}
                </div>
                {message.role === "user" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <UserRound className="h-5 w-5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t bg-background/92 p-4 backdrop-blur-xl">
          <div className="mx-auto max-w-4xl">
            <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  className="shrink-0 rounded-full border bg-white/80 px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground dark:bg-slate-950/70"
                  onClick={() => setInput(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
            <form onSubmit={submitMessage} className="flex gap-3">
              <Textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void submitMessage();
                  }
                }}
                placeholder="Ask about pneumonia, malaria, OSCE stations, dosage calculations..."
                className="max-h-40 min-h-14 resize-none"
              />
              <Button type="submit" className="h-auto px-4" disabled={loading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              MedMate supports medical education and exam prep. Confirm clinical decisions with approved protocols.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
