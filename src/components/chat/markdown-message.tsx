"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownMessage({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
        ul: ({ children }) => <ul className="mb-3 list-disc space-y-1 pl-5">{children}</ul>,
        ol: ({ children }) => <ol className="mb-3 list-decimal space-y-1 pl-5">{children}</ol>,
        li: ({ children }) => <li className="pl-1">{children}</li>,
        strong: ({ children }) => <strong className="font-bold text-foreground">{children}</strong>,
        h1: ({ children }) => <h1 className="mb-3 text-2xl font-black">{children}</h1>,
        h2: ({ children }) => <h2 className="mb-3 text-xl font-black">{children}</h2>,
        h3: ({ children }) => <h3 className="mb-2 text-lg font-bold">{children}</h3>,
        blockquote: ({ children }) => <blockquote className="mb-3 border-l-4 border-primary/40 pl-4 text-muted-foreground">{children}</blockquote>,
        table: ({ children }) => (
          <div className="mb-3 overflow-x-auto rounded-md border">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">{children}</table>
          </div>
        ),
        th: ({ children }) => <th className="border-b bg-muted px-3 py-2 font-bold">{children}</th>,
        td: ({ children }) => <td className="border-b px-3 py-2 align-top">{children}</td>,
        code: ({ children, className }) => {
          const isBlock = className?.startsWith("language-");
          if (!isBlock) {
            return <code className="rounded bg-muted px-1.5 py-0.5 text-[0.9em] font-semibold text-primary">{children}</code>;
          }

          return (
            <code className="block overflow-x-auto rounded-md bg-slate-950 p-4 text-sm leading-6 text-slate-100">
              {children}
            </code>
          );
        },
        pre: ({ children }) => <pre className="mb-3 overflow-x-auto">{children}</pre>
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
