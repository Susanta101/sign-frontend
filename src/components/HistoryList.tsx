import { Clock } from "lucide-react";
import type { SavedSentence } from "@/lib/history";

const formatRelative = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
};

const HistoryList = ({ items, limit }: { items: SavedSentence[]; limit?: number }) => {
  const shown = typeof limit === "number" ? items.slice(0, limit) : items;

  if (shown.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
        No saved sentences yet.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-border/70">
      {shown.map((s) => (
        <li key={s.id} className="flex items-start justify-between gap-4 py-3">
          <div className="min-w-0">
            <p className="truncate font-medium">{s.text}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" aria-hidden />
              {formatRelative(s.createdAt)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default HistoryList;
