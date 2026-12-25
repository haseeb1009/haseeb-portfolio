import { Code2, Layout, Server, TestTube, GitBranch, Palette } from "lucide-react";
import { useMemo } from "react";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useInViewOnce } from "@/hooks/use-in-view";

const skillCategories = [
  {
    title: "Frontend Core",
    icon: Layout,
    skills: [
      { name: "React", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 90 },
      { name: "Vue.js", level: 85 },
      { name: "Next.js", level: 80 },
      { name: "HTML5", level: 88 },
      { name: "CSS3", level: 86 },
    ],
    color: "primary",
  },
  {
    title: "Styling & UI",
    icon: Palette,
    skills: [
      { name: "Tailwind CSS", level: 92 },
      { name: "SASS/SCSS", level: 85 },
      { name: "Material-UI", level: 82 },
      { name: "Ant Design", level: 78 },
      { name: "Storybook", level: 80 },
      { name: "Figma", level: 72 },
    ],
    color: "accent",
  },
  {
    title: "State & Data",
    icon: Code2,
    skills: [
      { name: "Redux Toolkit", level: 86 },
      { name: "GraphQL", level: 75 },
      { name: "WebSockets", level: 78 },
      { name: "Ag-grid", level: 82 },
      { name: "Highcharts", level: 78 },
      { name: "Mapbox GL", level: 76 },
    ],
    color: "primary",
  },
  {
    title: "Testing",
    icon: TestTube,
    skills: [
      { name: "Jest", level: 82 },
      { name: "React Testing Library", level: 80 },
      { name: "Unit Testing", level: 82 },
      { name: "End-to-end Testing", level: 70 },
      { name: "Enzyme", level: 65 },
    ],
    color: "accent",
  },
  {
    title: "Build Tools",
    icon: Server,
    skills: [
      { name: "Vite", level: 86 },
      { name: "Webpack", level: 78 },
      { name: "NX", level: 72 },
      { name: "ESLint", level: 82 },
      { name: "Prettier", level: 80 },
      { name: "Micro Frontends", level: 74 },
      { name: "Electron.js", level: 70 },
    ],
    color: "primary",
  },
  {
    title: "Version Control",
    icon: GitBranch,
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 88 },
      { name: "GitLab", level: 80 },
      { name: "Bitbucket", level: 72 },
      { name: "JIRA", level: 78 },
      { name: "Agile/Scrum", level: 80 },
    ],
    color: "accent",
  },
];

const Skills = () => {
  const { ref, inView } = useInViewOnce<HTMLElement>({ threshold: 0.2 });

  const defaults = useMemo(() => {
    // Expand the first 2 categories by default (still collapsible).
    return ["cat-0", "cat-1"];
  }, []);

  return (
    <section id="skills" ref={ref} className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Technical Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building modern web applications
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            Tip: expand categories to see skill meters (they animate when this section is visible).
          </p>
        </div>

        {/* Expand/collapse with animated skill meters */}
        <div className="max-w-6xl mx-auto">
          <Accordion type="multiple" defaultValue={defaults}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCategories.map((category, index) => {
                const Icon = category.icon;
                const value = `cat-${index}`;
                const avg = Math.round(
                  category.skills.reduce((acc, s) => acc + s.level, 0) / category.skills.length,
                );

                return (
                  <AccordionItem
                    key={category.title}
                    value={value}
                    className="rounded-2xl bg-card border border-border card-shadow overflow-hidden"
                  >
                    <AccordionTrigger className="px-6 py-5 hover:no-underline">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2.5 rounded-xl ${
                            category.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${category.color === "primary" ? "text-primary" : "text-accent"}`} />
                        </div>
                        <div className="text-left">
                          <div className="text-base font-semibold text-foreground">{category.title}</div>
                          <div className="text-xs text-muted-foreground">Avg proficiency: {avg}%</div>
                        </div>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent forceMount className="px-6 pb-6">
                      <div className="space-y-4">
                        {category.skills.slice(0, 4).map((skill) => (
                          <div key={skill.name} className="space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-foreground">{skill.name}</span>
                              <span className="text-muted-foreground">{skill.level}%</span>
                            </div>
                            <Progress
                              value={inView ? skill.level : 0}
                              aria-label={`${skill.name} proficiency`}
                              className="h-2 bg-secondary/60"
                            />
                          </div>
                        ))}

                        <div className="pt-2 flex flex-wrap gap-2">
                          {category.skills.slice(4).map((skill) => (
                            <span
                              key={skill.name}
                              className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                            >
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </div>
          </Accordion>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { label: "Years Experience", value: "7+" },
            { label: "Projects Delivered", value: "15+" },
            { label: "Engineers Mentored", value: "6+" },
            { label: "Test Coverage", value: "70%" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-card border border-border">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
