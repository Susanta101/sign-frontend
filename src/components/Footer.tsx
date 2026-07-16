import { Hand } from "lucide-react";

const Footer = () => (
  <footer className="mt-16 border-t border-border/60 bg-background">
    <div className="container flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Hand className="h-4 w-4 text-primary" aria-hidden />
        <span>
          <span className="font-medium text-foreground">SignSense</span> — Final Year Project,{" "}
          {new Date().getFullYear()}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        Built for inclusive communication using computer vision & deep learning.
      </p>
    </div>
  </footer>
);

export default Footer;
