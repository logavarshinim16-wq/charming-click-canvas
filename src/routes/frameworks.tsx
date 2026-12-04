import { createFileRoute } from "@tanstack/react-router";
import { useState, type ChangeEvent } from "react";
import { Library, Upload, FileText } from "lucide-react";
import { toast } from "sonner";
import { Glass, PageHeader, ProvisionQuote, StatusBadge } from "@/components/lexforge/ui";
import { NOT_FOUND, provisions } from "@/lib/lexforge-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/frameworks")({
  head: () => pageHead("Legal Frameworks", "Upload legal documents, extract statutory sections and identify obligations with source references."),
  component: Frameworks,
});

interface Extracted { file: string; section: string; text: string; obligation: boolean }

// Splits uploaded text on "Article N" / "Section N" / "§ N" headings and keeps the original wording.
function extractSections(file: string, raw: string): Extracted[] {
  const parts = raw.split(/\n(?=\s*(?:Article|Section|§)\s*\d+)/i);
  return parts
    .map((p) => p.trim())
    .filter((p) => /^(Article|Section|§)\s*\d+/i.test(p))
    .map((p) => {
      const head = p.match(/^((?:Article|Section|§)\s*[\w().]+)/i)?.[1] ?? "Unnumbered";
      return { file, section: head, text: p, obligation: /\b(shall|must|is required to)\b/i.test(p) };
    });
}

function Frameworks() {
  const [items, setItems] = useState<Extracted[]>([]);
  const [pending, setPending] = useState<string[]>([]);

  const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    for (const f of files) {
      if (f.name.toLowerCase().endsWith(".txt")) {
        const found = extractSections(f.name, await f.text());
        setItems((prev) => [...prev, ...found]);
        toast.success(`${f.name}: ${found.length} section(s) extracted`);
      } else {
        setPending((p) => [...p, f.name]);
        toast.message(`${f.name}: PDF extraction needs the document backend`);
      }
    }
    e.target.value = "";
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Legal Framework Analyzer" subtitle="Corpus of statutory text — every quotation preserves the original wording" icon={<Library className="h-5 w-5" />} />
      <Glass>
        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-primary/40 p-8 text-center transition-colors hover:bg-primary/5">
          <Upload className="h-8 w-8 text-primary" />
          <span className="font-medium">Upload PDF or TXT legal documents</span>
          <span className="text-xs text-muted-foreground">TXT files are parsed in your browser into Article / Section headings. Nothing is sent anywhere.</span>
          <input type="file" accept=".pdf,.txt" multiple className="sr-only" onChange={onUpload} />
        </label>
      </Glass>

      {(items.length > 0 || pending.length > 0) && (
        <Glass>
          <h2 className="mb-3 font-semibold">Extracted from uploads</h2>
          <div className="space-y-3">
            {pending.map((n) => (
              <div key={n} className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm">
                <FileText className="h-4 w-4 shrink-0" /><span className="min-w-0 flex-1 truncate">{n}</span><StatusBadge status="Unverified" />
                <span className="hidden text-xs text-warning sm:inline">{NOT_FOUND}</span>
              </div>
            ))}
            {items.map((it, i) => (
              <div key={i} className="rounded-lg border border-border bg-background/40 p-4">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-primary">{it.section}</span>
                  <span className="text-muted-foreground">from {it.file}</span>
                  {it.obligation && <span className="rounded-full bg-primary/15 px-2 py-0.5 text-primary">Obligation language detected</span>}
                  <span className="ml-auto"><StatusBadge status="Review Required" /></span>
                </div>
                <pre className="whitespace-pre-wrap font-serif text-sm">{it.text}</pre>
              </div>
            ))}
          </div>
        </Glass>
      )}

      <div>
        <h2 className="mb-3 font-semibold">Demo corpus</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {provisions.map((p) => (
            <div key={p.id} className="space-y-1">
              <p className="text-sm font-medium">{p.topic}</p>
              <ProvisionQuote p={p} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
