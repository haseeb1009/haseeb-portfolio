import { Map, Wallet, Building2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const projects = [
  {
    title: "Traffic UI",
    description: "Dynamic simulation displaying real-time traffic data on maps using Mapbox GL with WebSocket integration for live coordinates and heatmap visualization.",
    icon: Map,
    techStack: ["React", "Mapbox GL", "WebSockets", "SVG Animations"],
    highlights: ["Real-time data", "Heatmap visualization", "Live coordinates"],
  },
  {
    title: "Fetch.ai Wallet",
    description: "Desktop ledger application built with Electron.js for secure token management including buying, storing, sending, and swapping tokens with real-time balance tracking.",
    icon: Wallet,
    techStack: ["Electron.js", "React", "TypeScript", "Crypto APIs"],
    highlights: ["Secure transactions", "Real-time balances", "Token swapping"],
  },
  {
    title: "ETL Application",
    description: "Enterprise-grade ETL application with micro frontend architecture enabling seamless data integration. Improved performance by 30% using scalable Ag-Grid solutions.",
    icon: Building2,
    techStack: ["React", "Micro Frontends", "Ag-grid", "Redux Toolkit"],
    highlights: ["30% performance boost", "Micro frontends", "Large data handling"],
  },
];

const Projects = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const ids = useMemo(
    () => projects.map((p) => p.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")),
    [],
  );

  return (
    <section id="projects" tabIndex={-1} className="py-24 relative focus:outline-none">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Notable <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of impactful projects I've contributed to
          </p>
        </div>

        {/* Clickable project timeline (desktop) */}
        <div className="hidden md:block max-w-6xl mx-auto">
          <div className="grid grid-cols-12 gap-8">
            {/* Selector */}
            <div className="col-span-5">
              <div className="rounded-2xl border border-border bg-card/60 card-shadow overflow-hidden">
                <div className="border-b border-border px-6 py-4 text-xs text-muted-foreground">
                  <span className="text-foreground">$</span> select project
                </div>

                <div className="divide-y divide-border">
                  {projects.map((project, idx) => {
                    const active = idx === selectedIdx;
                    const Icon = project.icon;
                    return (
                      <button
                        key={project.title}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        aria-pressed={active}
                        className={`w-full text-left px-6 py-4 transition-colors ${
                          active ? "bg-secondary/60" : "hover:bg-secondary/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 rounded-md border border-border bg-background/30 p-2">
                              <Icon className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-foreground">{project.title}</div>
                              <div className="text-xs text-muted-foreground line-clamp-1">{project.description}</div>
                            </div>
                          </div>
                          <span className={`inline-block h-2 w-2 shrink-0 rounded-full ${active ? "bg-primary" : "bg-border"}`} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Detail */}
            <div className="col-span-7">
              {/* All panels stay in the DOM so crawlers can read them. */}
              {projects.map((project, idx) => (
                <div key={project.title} hidden={idx !== selectedIdx} className="rounded-2xl border border-border bg-card/60 card-shadow overflow-hidden animate-fade-in">
                  <div className="border-b border-border px-6 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-md border border-border bg-background/30 p-2">
                        <project.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{project.title}</div>
                        <div className="text-xs text-muted-foreground">{project.description}</div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-6">
                    <div className="mb-5">
                      <div className="text-xs text-muted-foreground mb-2">$ highlights</div>
                      <div className="flex flex-wrap gap-2">
                        {project.highlights.map((highlight) => (
                          <span key={highlight} className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-medium">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-muted-foreground mb-2">$ tech</div>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expand/collapse (mobile) */}
        <div className="md:hidden max-w-3xl mx-auto">
          <Accordion type="single" collapsible defaultValue={ids[0]}>
            {projects.map((project, idx) => {
              const Icon = project.icon;
              return (
                <AccordionItem key={project.title} value={ids[idx]} className="border-border">
                  <AccordionTrigger className="group px-2">
                    <div className="flex items-center gap-3 text-left">
                      <div className="rounded-md border border-border bg-background/30 p-2">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-foreground">{project.title}</span>
                        {/* Preview only: the open panel shows the full description. */}
                        <span className="text-xs text-muted-foreground line-clamp-1 group-data-[state=open]:hidden">
                          {project.description}
                        </span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-2">
                    <p className="mb-5 text-sm text-muted-foreground">{project.description}</p>
                    <div className="text-xs text-muted-foreground mb-2">$ highlights</div>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.highlights.map((h) => (
                        <span key={h} className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-medium">
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground mb-2">$ tech</div>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.techStack.map((t) => (
                        <span key={t} className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Projects;
