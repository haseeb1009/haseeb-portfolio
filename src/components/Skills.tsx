import { Code2, Layout, Server, TestTube, GitBranch, Palette } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Core",
    icon: Layout,
    skills: ["JavaScript", "TypeScript", "React", "Vue.js", "Next.js", "HTML5", "CSS3"],
    color: "primary",
  },
  {
    title: "Styling & UI",
    icon: Palette,
    skills: ["Tailwind CSS", "SASS/SCSS", "Material-UI", "Ant Design", "Storybook", "Figma"],
    color: "accent",
  },
  {
    title: "State & Data",
    icon: Code2,
    skills: ["Redux Toolkit", "GraphQL", "WebSockets", "Ag-grid", "Highcharts", "Mapbox GL"],
    color: "primary",
  },
  {
    title: "Testing",
    icon: TestTube,
    skills: ["Jest", "React Testing Library", "Enzyme", "End-to-end Testing", "Unit Testing"],
    color: "accent",
  },
  {
    title: "Build Tools",
    icon: Server,
    skills: ["Webpack", "Vite", "NX", "ESLint", "Prettier", "Micro Frontends", "Electron.js"],
    color: "primary",
  },
  {
    title: "Version Control",
    icon: GitBranch,
    skills: ["Git", "GitHub", "GitLab", "Bitbucket", "JIRA", "Agile/Scrum"],
    color: "accent",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full gradient-bg opacity-5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent opacity-5 blur-3xl" />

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
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:elevated-shadow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl ${category.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10'}`}>
                    <Icon className={`w-5 h-5 ${category.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-secondary-foreground font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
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
