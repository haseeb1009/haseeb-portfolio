// Every "where" below matches a tech stack or bullet in Experience.tsx or Projects.tsx. Keep them in sync.
const skillGroups = [
  {
    title: "Languages & frameworks",
    skills: [
      { name: "React", where: "Emumba, Aera" },
      { name: "TypeScript", where: "Aleph Alpha, Emumba" },
      { name: "Vue.js", where: "Aleph Alpha" },
    ],
  },
  {
    title: "Interface & styling",
    skills: [
      { name: "Tailwind CSS", where: "Aleph Alpha" },
      { name: "Material-UI", where: "Emumba" },
      { name: "SCSS", where: "Aera" },
    ],
  },
  {
    title: "Data & visualisation",
    skills: [
      { name: "Mapbox GL", where: "Emumba" },
      { name: "Highcharts", where: "Emumba" },
      { name: "WebSockets", where: "Traffic UI" },
      { name: "Ag-grid", where: "Aera" },
      { name: "Redux Toolkit", where: "Aera" },
    ],
  },
  {
    title: "Architecture & build",
    skills: [
      { name: "Micro frontends", where: "Aera" },
      { name: "Electron.js", where: "Emumba" },
      { name: "NX", where: "Aleph Alpha" },
      { name: "Vite", where: "Aleph Alpha" },
    ],
  },
  {
    title: "Testing",
    skills: [
      { name: "Jest", where: "Aera" },
      { name: "React Testing Library", where: "Aera" },
    ],
  },
];

const alsoWorkedWith = [
  "Next.js",
  "GraphQL",
  "Ant Design",
  "Storybook",
  "Figma",
  "Webpack",
  "End-to-end testing",
  "JavaScript",
  "HTML",
  "CSS",
  "Git",
];

const Skills = () => {
  return (
    <section id="skills" tabIndex={-1} className="focus:outline-none py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Technical Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">What I work with, and where I've used it</p>
        </div>

        <div className="max-w-6xl mx-auto rounded-2xl border border-border bg-card divide-y divide-border">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-x-8 gap-y-4 px-5 py-6 md:px-8 lg:grid-cols-[15rem_1fr]">
              <h3 className="text-base font-semibold text-primary">{group.title}</h3>
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2 sm:gap-y-5 md:grid-cols-3">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-baseline justify-between gap-4 sm:block">
                    <span className="text-base font-medium text-foreground">{skill.name}</span>{" "}
                    <span className="text-right text-sm text-muted-foreground sm:block sm:text-left">{skill.where}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="grid gap-x-8 gap-y-3 px-5 py-6 md:px-8 lg:grid-cols-[15rem_1fr]">
            <h3 className="text-base font-semibold text-muted-foreground">Also worked with</h3>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground">{alsoWorkedWith.join(", ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
