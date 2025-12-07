import { ExternalLink, Github, Map, Wallet, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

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
  return (
    <section id="projects" className="py-24 relative">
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

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 card-shadow hover:elevated-shadow overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 gradient-bg opacity-0 group-hover:opacity-5 transition-opacity duration-500" />

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center glow">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-2xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-2.5 py-1 text-xs rounded-full bg-accent/10 text-accent font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
