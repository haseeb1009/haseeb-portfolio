import { ArrowDown, Github, Linkedin, Mail, FileText, Code2, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useState } from "react";

const Hero = () => {
  // Starts false so the first client render matches the pre-rendered HTML.
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const commandFull = "$ whoami";
  const [commandTyped, setCommandTyped] = useState("");

  const techKeywords = useMemo(() => ["React", "Vue.js", "JavaScript", "TypeScript"], []);
  const [techIdx, setTechIdx] = useState(0);
  const [techVisible, setTechVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      setPrefersReducedMotion(true);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCommandTyped(commandFull);
      return;
    }
    let i = 0;
    const t = window.setInterval(() => {
      i += 1;
      setCommandTyped(commandFull.slice(0, i));
      if (i >= commandFull.length) window.clearInterval(t);
    }, 55);
    return () => window.clearInterval(t);
  }, [commandFull, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setTechVisible(false);
      window.setTimeout(() => {
        setTechIdx((v) => (v + 1) % techKeywords.length);
        setTechVisible(true);
      }, 160);
    }, 1600);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, techKeywords.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 pt-24 md:pt-28">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card/60 px-3 py-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
                available_for_opportunities=true
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs text-muted-foreground">
              <span className="rounded-md border border-border bg-card/60 px-3 py-2">Tip: press ⌘K</span>
            </div>
          </div>

          {/* Terminal window */}
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur card-shadow overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                <span className="h-3 w-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Terminal className="h-4 w-4" />
                <span>~/portfolio</span>
              </div>
            </div>

            <div className="p-6 md:p-10">
              <p className="text-2xl md:text-3xl font-semibold text-foreground mb-6">
                <span className="text-muted-foreground">{commandTyped}</span>
                <span className="terminal-caret" aria-hidden="true">
                  ▌
                </span>
              </p>

              <h1 className="text-sm md:text-base leading-relaxed text-primary">
                Muhammad Haseeb{" "}
                <span className="block text-muted-foreground">Senior Frontend Engineer</span>
              </h1>

              <pre className="whitespace-pre-wrap text-sm md:text-base leading-relaxed text-muted-foreground">
                Berlin, Germany{"\n"}
                {"\n"}
                7+ years building performant UIs with{" "}
                <span
                  className={`text-foreground inline-block transition-opacity duration-200 ${
                    prefersReducedMotion || techVisible ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {prefersReducedMotion ? "React" : techKeywords[techIdx]}
                </span>
                {"\n"}
                I help teams turn complex product ideas into performant, well-typed user interfaces that scale in the real world.
              </pre>

              <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    View work
                  </Button>
                  <Button
                    variant="outline"
                    className="border-border bg-background/40 hover:bg-secondary"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Contact
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://github.com/haseeb1009"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background/30 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/haseeb1009"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background/30 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href="https://dev.to/haseeb1009"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background/30 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                  >
                    <FileText className="h-4 w-4" />
                    DEV.to
                  </a>
                  <a
                    href="mailto:haseeb.940@gmail.com"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background/30 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                  <a
                    href="https://stackoverflow.com/users/5200984/muhammad-haseeb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background/30 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                  >
                    <Code2 className="h-4 w-4" />
                    SO
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="mt-10 flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs">scroll</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
