import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  active: boolean;
  onToggle: () => void;
};

const WebcamFeed = ({ active, onToggle }: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "live" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const start = async () => {
      setStatus("loading");
      setError(null);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setStatus("live");
      } catch (e: any) {
        setError(e?.message ?? "Unable to access camera.");
        setStatus("error");
      }
    };

    const stop = () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;
      setStatus("idle");
    };

    if (active) start();
    else stop();

    return () => {
      cancelled = true;
      stop();
    };
  }, [active]);

  return (
    <section className="surface-card overflow-hidden" aria-label="Webcam feed">
      <div className="flex items-center justify-between border-b border-border/60 px-5 py-3">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              status === "live" ? "bg-destructive pulse-dot" : "bg-muted-foreground/40"
            }`}
            aria-hidden
          />
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">
            {status === "live" ? "Live Feed" : "Camera Idle"}
          </h2>
        </div>
        <Button size="sm" variant={active ? "outline" : "default"} onClick={onToggle} className="gap-2">
          {active ? <CameraOff className="h-4 w-4" /> : <Camera className="h-4 w-4" />}
          {active ? "Stop" : "Start Detection"}
        </Button>
      </div>

      <div className="relative aspect-video w-full bg-[radial-gradient(circle_at_30%_30%,hsl(var(--primary)/0.15),transparent_60%)]">
        <video
          ref={videoRef}
          className="h-full w-full -scale-x-100 object-cover"
          playsInline
          muted
          aria-label="Webcam preview"
        />

        {status !== "live" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted/40 text-center">
            {status === "loading" && <Loader2 className="h-8 w-8 animate-spin text-primary" />}
            {status === "idle" && (
              <>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <Camera className="h-7 w-7" />
                </div>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Click <span className="font-medium text-foreground">Start Detection</span> to enable your
                  camera and begin recognizing signs in real time.
                </p>
              </>
            )}
            {status === "error" && (
              <p className="max-w-xs text-sm text-destructive">{error ?? "Camera unavailable."}</p>
            )}
          </div>
        )}

        {status === "live" && (
          <>
            {/* Detection overlay frame */}
            <div className="pointer-events-none absolute inset-6 rounded-2xl border-2 border-dashed border-primary/60" />
            <div className="pointer-events-none absolute left-6 top-6 rounded-md bg-background/80 px-2 py-1 text-xs font-medium backdrop-blur">
              Hand Region
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 rounded-md bg-background/80 px-2 py-1 font-mono text-xs">
              30 FPS · 640×480
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default WebcamFeed;
