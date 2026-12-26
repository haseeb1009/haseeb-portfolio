import { ArrowDown, Github, Linkedin, Mail, FileText, Code2, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const COMMAND = "$ whoami";
const TECH_KEYWORDS = ["React", "Vue.js", "JavaScript", "TypeScript"];

const profileLinks = [
  { label: "GitHub", href: "https://github.com/haseeb1009", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/haseeb1009", icon: Linkedin },
  { label: "DEV.to", href: "https://dev.to/haseeb1009", icon: FileText },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/5200984/muhammad-haseeb", icon: Code2 },
  { label: "Email", href: "mailto:haseeb.940@gmail.com", icon: Mail },
];

const Hero = () => {
  // Starts empty so the first client render matches the pre-rendered HTML.
  const [commandTyped, setCommandTyped] = useState("");
  const [techIdx, setTechIdx] = useState(0);
  const [techVisible, setTechVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      setCommandTyped(COMMAND);
      return;
    }
    let i = 0;
    const t = window.setInterval(() => {
      i += 1;
      setCommandTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) window.clearInterval(t);
    }, 55);
    return () => window.clearInterval(t);
  }, []);

  // Rotate the technology word: fade out, swap, fade in.
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    let swap: number | undefined;
    const interval = window.setInterval(() => {
      setTechVisible(false);
      swap = window.setTimeout(() => {
        setTechIdx((v) => (v + 1) % TECH_KEYWORDS.length);
        setTechVisible(true);
      }, 160);
    }, 1600);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swap);
    };
  }, []);

  return (
    <section className="relative min-h-svh flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 pt-24 pb-8">
        <div className="max-w-5xl mx-auto">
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

            <div className="px-6 py-8 md:px-12 md:py-14">
              <p className="text-base md:text-lg text-muted-foreground">
                {commandTyped}
                <span className="terminal-caret" aria-hidden="true">
                  ▌
                </span>
              </p>

              <h1 className="mt-3 md:mt-4">
                {/* The name stacks on phones and runs on one line from 640px. */}
                <span className="block text-[clamp(2.5rem,14vw,3.75rem)] md:text-[4rem] lg:text-[5rem] font-bold leading-none tracking-[-0.04em] text-primary">
                  Muhammad Haseeb
                </span>{" "}
                <span className="mt-4 md:mt-5 block text-xl md:text-[1.75rem] font-medium leading-snug text-foreground">
                  Senior Frontend Engineer
                </span>
              </h1>
              <p className="mt-1 text-base md:text-lg text-muted-foreground">Berlin, Germany</p>

              <p className="mt-6 md:mt-8 max-w-[62ch] text-pretty text-base leading-relaxed text-muted-foreground">
                7+ years building performant UIs with{" "}
                {/* Screen readers get the whole list; the rotating word is visual only. */}
                <span className="sr-only">React, Vue.js, JavaScript and TypeScript.</span>
                <span
                  aria-hidden="true"
                  className={`inline-block text-foreground transition-opacity duration-200 ${
                    techVisible ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {TECH_KEYWORDS[techIdx]}
                </span>
                <span className="block">
                  I help teams turn complex product ideas into performant, well-typed user interfaces that scale in the
                  real world.
                </span>
              </p>

              <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="px-6 bg-primary text-primary-foreground hover:bg-primary/90">
                  <a href="#projects">View work</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="px-6 border-border bg-background/40 hover:bg-secondary hover:text-foreground">
                  <a href="#contact">Contact</a>
                </Button>
              </div>
            </div>

            <ul className="flex flex-wrap gap-x-6 border-t border-border px-6 py-1.5 md:px-12">
              {profileLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#experience"
            className="mx-auto mt-6 flex min-h-11 w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Experience
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
