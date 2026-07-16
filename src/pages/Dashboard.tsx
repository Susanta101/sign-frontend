import { useEffect, useMemo, useState } from "react";
import Layout from "@/components/Layout";
import WebcamFeed from "@/components/WebcamFeed";
import PredictionCard from "@/components/PredictionCard";
import SentenceBuilder from "@/components/SentenceBuilder";
import HistoryList from "@/components/HistoryList";
import { addSentence, loadHistory, type SavedSentence } from "@/lib/history";
import { toast } from "@/hooks/use-toast";

// Demo vocabulary — realistic for a presentation prototype.
const VOCAB = [
  "HELLO", "THANK", "YOU", "PLEASE", "YES", "NO", "HELP",
  "GOOD", "MORNING", "NAME", "LOVE", "FRIEND", "WATER", "EAT",
];

const pickPrediction = () => {
  const main = VOCAB[Math.floor(Math.random() * VOCAB.length)];
  const conf = 0.72 + Math.random() * 0.27;
  const others = VOCAB.filter((v) => v !== main)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2)
    .map((sign) => ({ sign, confidence: Math.random() * 0.5 }));
  return { main, conf, others };
};

const Dashboard = () => {
  const [active, setActive] = useState(false);
  const [prediction, setPrediction] = useState<{ sign: string | null; conf: number; alts: { sign: string; confidence: number }[] }>({
    sign: null,
    conf: 0,
    alts: [],
  });
  const [sentence, setSentence] = useState("");
  const [history, setHistory] = useState<SavedSentence[]>([]);
  const [lastCommitted, setLastCommitted] = useState(0);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  // Simulated prediction loop
  useEffect(() => {
    if (!active) {
      setPrediction({ sign: null, conf: 0, alts: [] });
      return;
    }
    const id = window.setInterval(() => {
      const { main, conf, others } = pickPrediction();
      setPrediction({ sign: main, conf, alts: others });

      // Commit to sentence when confident & cooldown elapsed
      const now = Date.now();
      if (conf > 0.88 && now - lastCommitted > 1400) {
        setSentence((s) => (s ? `${s} ${main}` : main));
        setLastCommitted(now);
      }
    }, 900);
    return () => window.clearInterval(id);
  }, [active, lastCommitted]);

  const handleSpeak = () => {
    if (!sentence.trim()) return;
    if (!("speechSynthesis" in window)) {
      toast({ title: "Speech not supported", description: "Your browser doesn't support text-to-speech." });
      return;
    }
    const utter = new SpeechSynthesisUtterance(sentence);
    utter.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  const handleSave = () => {
    const trimmed = sentence.trim();
    if (!trimmed) return;
    const next = addSentence(trimmed);
    setHistory(next);
    setSentence("");
    toast({ title: "Sentence saved", description: trimmed });
  };

  const handleBackspace = () => {
    setSentence((s) => {
      const t = s.trimEnd();
      const lastSpace = t.lastIndexOf(" ");
      return lastSpace === -1 ? "" : t.slice(0, lastSpace);
    });
  };

  const recent = useMemo(() => history.slice(0, 5), [history]);

  return (
    <Layout>
      <section className="container py-8 md:py-12">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Detection Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Live webcam analysis, prediction confidence, and sentence assembly.
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              active ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
            }`}
          >
            {active ? "Model running" : "Model paused"}
          </span>
        </header>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <WebcamFeed active={active} onToggle={() => setActive((a) => !a)} />
          </div>
          <div className="lg:col-span-2">
            <PredictionCard
              sign={prediction.sign}
              confidence={prediction.conf}
              active={active}
              topAlternatives={prediction.alts}
            />
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <SentenceBuilder
              sentence={sentence}
              onBackspace={handleBackspace}
              onClear={() => setSentence("")}
              onSpeak={handleSpeak}
              onSave={handleSave}
            />
          </div>
          <div className="lg:col-span-2">
            <section className="surface-card p-6" aria-label="Recent history">
              <header className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider">Recent Sentences</h2>
                <span className="text-xs text-muted-foreground">{history.length} saved</span>
              </header>
              <HistoryList items={recent} />
            </section>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
