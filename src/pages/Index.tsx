import { Link } from "react-router-dom";
import { ArrowRight, Brain, Camera, MessageSquareText, Sparkles, Volume2, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Camera,
    title: "Real-Time Detection",
    desc: "Webcam-based hand gesture recognition powered by a CNN + MediaPipe landmark pipeline.",
  },
  {
    icon: Brain,
    title: "Deep Learning Model",
    desc: "Trained on a curated sign-language dataset, achieving high accuracy across the A–Z alphabet.",
  },
  {
    icon: MessageSquareText,
    title: "Sentence Builder",
    desc: "Stitches stable predictions into readable sentences with backspace, clear, and edit controls.",
  },
  {
    icon: Volume2,
    title: "Text-to-Speech",
    desc: "Speaks constructed sentences aloud using the browser's built-in synthesis — no cloud needed.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-First",
    desc: "Video never leaves your device. All inference runs locally in the browser.",
  },
  {
    icon: Sparkles,
    title: "Accessible UI",
    desc: "Keyboard-friendly, high contrast, dark/light mode and ARIA-labeled controls throughout.",
  },
];

const Index = () => (
  <Layout>
    {/* HERO */}
    <section className="relative overflow-hidden hero-glow">
      <div className="container relative z-10 grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
        <div className="fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-secondary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Final Year Project · 2026
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Real-Time <span className="gradient-text">Sign Language</span> Detection & Interpretation
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            SignSense translates hand gestures into spoken sentences in real time — bridging the gap between
            the Deaf community and the hearing world using computer vision and deep learning.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-2 shadow-glow">
              <Link to="/dashboard">
                Start Detection <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#features">Learn more</a>
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            {[
              { k: "26+", v: "Signs" },
              { k: "30 FPS", v: "Inference" },
              { k: "96%", v: "Accuracy" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-2xl font-bold">{s.k}</dt>
                <dd className="text-xs uppercase tracking-wider text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual mock */}
        <div className="relative fade-up">
          <div className="surface-card relative overflow-hidden p-2 shadow-glow">
            <div className="aspect-[4/3] w-full rounded-xl bg-[radial-gradient(circle_at_30%_30%,hsl(var(--primary)/0.35),transparent_55%),radial-gradient(circle_at_70%_70%,hsl(var(--accent)/0.35),transparent_55%)]">
              <div className="flex h-full w-full flex-col justify-between p-6">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive pulse-dot" />
                  <span className="font-mono text-xs text-foreground/80">LIVE · Detecting</span>
                </div>
                <div className="rounded-2xl bg-background/85 p-5 backdrop-blur">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Detected Sign</p>
                  <p className="mt-1 font-display text-5xl font-bold gradient-text">HELLO</p>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-[94%] rounded-full bg-gradient-hero" />
                  </div>
                  <p className="mt-1 text-right font-mono text-xs text-muted-foreground">94% confidence</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 -z-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
        </div>
      </div>
    </section>

    {/* FEATURES */}
    <section id="features" className="container py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">What it does</h2>
        <p className="mt-3 text-muted-foreground">
          A focused toolkit — only the essentials needed to demonstrate a complete end-to-end sign language
          interpretation pipeline.
        </p>
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <li key={f.title} className="surface-card p-6 transition-transform hover:-translate-y-1">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-hero text-primary-foreground shadow-glow">
              <f.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
          </li>
        ))}
      </ul>
    </section>

    {/* CTA */}
    <section className="container pb-20">
      <div className="surface-card flex flex-col items-center gap-4 bg-gradient-hero p-10 text-center text-primary-foreground">
        <h3 className="font-display text-2xl font-bold md:text-3xl">Ready to try it?</h3>
        <p className="max-w-xl text-primary-foreground/85">
          Open the detection dashboard, allow webcam access, and start signing. Build sentences, hear them
          aloud, and save them for later.
        </p>
        <Button asChild size="lg" variant="secondary" className="gap-2">
          <Link to="/dashboard">
            Launch Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  </Layout>
);

export default Index;
