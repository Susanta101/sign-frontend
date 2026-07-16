import { Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";

type Props = {
  sign: string | null;
  confidence: number; // 0..1
  active: boolean;
  topAlternatives?: { sign: string; confidence: number }[];
};

const PredictionCard = ({ sign, confidence, active, topAlternatives = [] }: Props) => {
  const pct = Math.round(confidence * 100);

  return (
    <section className="surface-card p-6" aria-label="Live prediction">
      <header className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-hero text-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </span>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">Live Prediction</h2>
        </div>
        <span
          className={`text-xs font-medium ${active ? "text-success" : "text-muted-foreground"}`}
          aria-live="polite"
        >
          {active ? "● Listening" : "○ Idle"}
        </span>
      </header>

      <div className="flex flex-col items-center justify-center rounded-xl bg-secondary/50 p-8">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Detected Sign</p>
        <p
          key={sign ?? "none"}
          className="fade-up mt-2 font-display text-6xl font-bold gradient-text"
          aria-live="polite"
        >
          {sign ?? "—"}
        </p>
      </div>

      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Confidence</span>
          <span className="font-mono font-semibold tabular-nums">{pct}%</span>
        </div>
        <Progress value={pct} aria-label={`Confidence ${pct} percent`} />
      </div>

      {topAlternatives.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Other candidates
          </p>
          <ul className="space-y-1.5">
            {topAlternatives.map((alt) => (
              <li
                key={alt.sign}
                className="flex items-center justify-between rounded-md bg-muted/60 px-3 py-1.5 text-sm"
              >
                <span className="font-medium">{alt.sign}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {Math.round(alt.confidence * 100)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

export default PredictionCard;
