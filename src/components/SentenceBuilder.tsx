import { Delete, Eraser, Save, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  sentence: string;
  onBackspace: () => void;
  onClear: () => void;
  onSpeak: () => void;
  onSave: () => void;
};

const SentenceBuilder = ({ sentence, onBackspace, onClear, onSpeak, onSave }: Props) => {
  const empty = sentence.trim().length === 0;
  return (
    <section className="surface-card p-6" aria-label="Sentence builder">
      <header className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider">Sentence Builder</h2>
        <span className="font-mono text-xs text-muted-foreground">{sentence.length} chars</span>
      </header>

      <div
        className="min-h-[120px] rounded-xl border border-dashed border-border bg-secondary/40 p-5 font-display text-2xl leading-relaxed tracking-wide"
        aria-live="polite"
      >
        {empty ? (
          <span className="text-muted-foreground">Detected signs will appear here as a sentence…</span>
        ) : (
          <span>{sentence}</span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="outline" onClick={onBackspace} disabled={empty} className="gap-2">
          <Delete className="h-4 w-4" />
          Backspace
        </Button>
        <Button variant="outline" onClick={onClear} disabled={empty} className="gap-2">
          <Eraser className="h-4 w-4" />
          Clear
        </Button>
        <Button onClick={onSpeak} disabled={empty} className="gap-2">
          <Volume2 className="h-4 w-4" />
          Speak
        </Button>
        <Button variant="secondary" onClick={onSave} disabled={empty} className="gap-2">
          <Save className="h-4 w-4" />
          Save
        </Button>
      </div>
    </section>
  );
};

export default SentenceBuilder;
