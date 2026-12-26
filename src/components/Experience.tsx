import { Briefcase, Calendar, ExternalLink, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const experiences = [
  {
    company: "Aleph Alpha GmbH",
    companyUrl: "https://www.linkedin.com/company/aleph-alpha/posts/?feedView=all",
    role: "Senior Frontend Engineer",
    location: "Germany",
    period: "Jan 2025 – Present",
    description: [
      "Build responsive, high-performance frontend applications using Vue.js, TypeScript, and Tailwind CSS",
      "Collaborate with AI researchers and backend engineers to integrate frontend with AI models and APIs",
      "Optimize performance ensuring fast load times and smooth interactions",
    ],
    techStack: ["Vue.js", "TypeScript", "Tailwind CSS", "Vite", "NX", "FastAPI"],
  },
  {
    company: "Emumba Pvt Ltd",
    companyUrl: "https://www.linkedin.com/company/emumba/posts/?feedView=all",
    role: "Senior Frontend Developer",
    location: "USA (Remote)",
    period: "Aug 2018 – Dec 2024",
    description: [
      "Delivered 4 high-performing web and desktop applications using React, TypeScript and Electron",
      "Developed visualizations using Highcharts and real-time SVG animations on maps",
      "Mentored 6 junior frontend engineers, improving code quality across the team",
    ],
    techStack: ["React", "TypeScript", "Electron.js", "Material-UI", "Mapbox GL"],
  },
  {
    company: "Aera Technology",
    clientOf: "Emumba",
    companyUrl: "https://www.linkedin.com/company/aera-technology/posts/?feedView=all",
    role: "Senior Frontend Developer",
    location: "Romania",
    period: "Jan 2020 – May 2024",
    description: [
      "Integrated micro frontend architectures for modularity using best practices",
      "Led the revamp of code review process, significantly reducing review time",
      "Increased test coverage to 70% using Jest/Enzyme/RTL",
    ],
    techStack: ["React", "Redux Toolkit", "Jest", "Ag-grid", "SCSS"],
  },
  {
    company: "9D Technologies",
    companyUrl: "https://www.linkedin.com/company/9d-technologies/",
    role: "Software Engineer",
    location: "Pakistan",
    period: "Mar 2017 – Mar 2018",
    description: [
      "Designed and maintained user interfaces for web applications",
      "Enhanced development process by implementing version control using Git",
    ],
    techStack: ["HTML", "CSS", "jQuery", "Unity3D", "C#"],
  },
];

const Experience = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const ids = useMemo(
    () => experiences.map((e) => e.company.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")),
    [],
  );

  return (
    <section id="experience" tabIndex={-1} className="py-24 relative focus:outline-none">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            7+ years of building exceptional digital experiences
          </p>
        </div>

        {/* Clickable timeline (desktop) */}
        <div className="hidden md:block max-w-6xl mx-auto">
          <div className="grid grid-cols-12 gap-8">
            {/* Selector */}
            <div className="col-span-5">
              <div className="rounded-2xl border border-border bg-card/60 card-shadow overflow-hidden">
                <div className="border-b border-border px-6 py-4 text-xs text-muted-foreground">
                  <span className="text-foreground">$</span> select experience
                </div>

                <div className="divide-y divide-border">
                  {experiences.map((exp, idx) => {
                    const active = idx === selectedIdx;
                    return (
                      <button
                        key={exp.company}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        aria-pressed={active}
                        className={`w-full text-left px-6 py-4 transition-colors ${
                          active ? "bg-secondary/60" : "hover:bg-secondary/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-sm font-semibold text-foreground">{exp.company}</div>
                            <div className="text-xs text-muted-foreground">{exp.role}</div>
                            {exp.clientOf && (
                              <div className="text-xs text-muted-foreground">Client project through {exp.clientOf}</div>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground">{exp.period}</div>
                        </div>

                        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                          <span className={`inline-block h-2 w-2 rounded-full ${active ? "bg-primary" : "bg-border"}`} />
                          <span>{exp.location}</span>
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
              {experiences.map((exp, idx) => (
                <div key={exp.company} hidden={idx !== selectedIdx} className="rounded-2xl border border-border bg-card/60 card-shadow overflow-hidden animate-fade-in">
                  <div className="border-b border-border px-6 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 shrink-0">
                        <Briefcase className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{exp.role}</div>
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
                        >
                          {exp.company}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        {exp.clientOf && (
                          <div className="text-xs text-muted-foreground">Client project through {exp.clientOf}</div>
                        )}
                      </div>
                    </div>

                    <div className="text-xs text-muted-foreground flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="px-6 py-6">
                    <ul className="space-y-2 mb-5">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                          <span className="text-primary mt-0.5">-</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.techStack.map((tech) => (
                        <span key={tech} className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-medium">
                          {tech}
                        </span>
                      ))}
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
            {experiences.map((exp, idx) => (
              <AccordionItem key={exp.company} value={ids[idx]} className="border-border">
                <AccordionTrigger className="px-2">
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-semibold text-foreground">{exp.company}</span>
                    <span className="text-xs text-muted-foreground">{exp.role} • {exp.period}</span>
                    {exp.clientOf && (
                      <span className="text-xs text-muted-foreground">Client project through {exp.clientOf}</span>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-2">
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
                  >
                    {exp.company} <ExternalLink className="h-4 w-4" />
                  </a>
                  <div className="text-xs text-muted-foreground mb-4 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </div>
                  <ul className="space-y-2 mb-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="text-primary mt-0.5">-</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Experience;
