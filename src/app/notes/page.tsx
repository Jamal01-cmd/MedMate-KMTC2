import { Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { noteCategories } from "@/lib/data";

export default function NotesPage() {
  return (
    <AppShell title="Medical Notes Library">
      <div className="mb-6 flex max-w-xl items-center gap-3 rounded-lg border bg-white px-3 dark:bg-slate-950">
        <Search className="h-5 w-5 text-muted-foreground" />
        <Input className="border-0 focus:ring-0" placeholder="Search notes by topic, course, or tag" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {noteCategories.map((note) => (
          <Card key={note.title}>
            <p className="text-sm font-semibold text-primary">{note.category}</p>
            <h2 className="mt-2 text-xl font-bold">{note.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{note.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
