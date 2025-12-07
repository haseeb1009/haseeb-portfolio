import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Aleph Alpha GmbH",
    role: "Frontend Engineer",
    location: "Germany",
    period: "Jan 2017 – Present",
    description: [
      "Build responsive, high-performance frontend applications using Vue.js, TypeScript, and Tailwind CSS",
      "Collaborate with AI researchers and backend engineers to integrate frontend with AI models and APIs",
      "Optimize performance ensuring fast load times and smooth interactions",
    ],
    techStack: ["Vue.js", "TypeScript", "Tailwind CSS", "Vite", "NX", "FastAPI"],
  },
  {
    company: "Emumba Pvt Ltd",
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
  return (
    <section id="experience" className="py-24 relative">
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

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full gradient-bg glow z-10" />

              {/* Content card */}
              <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"} pl-8 md:pl-0`}>
                <div className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:elevated-shadow">
                  {/* Company & Role */}
                  <div className={`flex items-start gap-3 mb-4 ${index % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
                    <div className="p-2 rounded-xl bg-primary/10 shrink-0">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                  </div>

                  {/* Meta info */}
                  <div className={`flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground ${index % 2 === 0 ? "" : "md:justify-end"}`}>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Description */}
                  <ul className={`space-y-2 mb-4 ${index % 2 === 0 ? "" : "md:text-left"}`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "" : "md:justify-end"}`}>
                    {exp.techStack.map((tech) => (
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

              {/* Empty space for alternating layout */}
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
