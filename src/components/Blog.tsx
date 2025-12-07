import { ArrowUpRight, BookOpen, Calendar } from "lucide-react";

const blogPosts = [
  {
    title: "How Frontend Engineers Can Make AI Accessible",
    description: "Building Intuitive Interfaces for AI-Powered Apps",
    date: "Mar 2024",
    url: "https://dev.to/haseeb1009/how-frontend-engineers-can-make-ai-accessible-building-intuitive-interfaces-for-ai-powered-apps-1dj7",
    tags: ["frontend", "webdev", "javascript", "AI"],
    reactions: 1,
  },
  {
    title: "Best Time to Refactor: Tips for Refactoring a Legacy Code Base",
    description: "Practical strategies for improving legacy codebases without breaking things",
    date: "Jun 2024",
    url: "https://dev.to/haseeb1009/best-time-to-refactor-tips-for-refactoring-a-legacy-code-base-1b51",
    tags: ["refactoring", "legacy code"],
    reactions: 4,
  },
  {
    title: "The UseEvent Hook",
    description: "Deep dive into the useEvent hook and when to use it in React applications",
    date: "Sep 2022",
    url: "https://dev.to/haseeb1009/the-useevent-hook-1c8l",
    tags: ["react", "hooks"],
    reactions: 20,
  },
  {
    title: "Avoid Ignoring react-hooks/exhaustive-deps Linting Warnings",
    description: "Why you shouldn't ignore exhaustive-deps warnings and how to fix them properly",
    date: "Aug 2022",
    url: "https://dev.to/haseeb1009/avoid-ignoring-react-hooksexhaustive-deps-linting-warnings-244f",
    tags: ["react", "hooks", "linting"],
    reactions: 17,
  },
  {
    title: "Do We Even Need if/else?",
    description: "Exploring cleaner alternatives to conditional statements in JavaScript",
    date: "Dec 2021",
    url: "https://dev.to/haseeb1009/do-we-even-need-ifelse-4722",
    tags: ["javascript", "react", "typescript"],
    reactions: 50,
  },
  {
    title: "How to Reuse Component's Props in TypeScript",
    description: "TypeScript patterns for creating reusable and type-safe React components",
    date: "Nov 2021",
    url: "https://dev.to/haseeb1009/how-to-reuse-components-props-in-typescript-51m4",
    tags: ["typescript", "react"],
    reactions: 10,
  },
];

const Blog = () => {
  return (
    <section id="blog" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full gradient-bg opacity-5 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Writing & Thoughts
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Latest <span className="gradient-text">Articles</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Sharing knowledge and experiences from my journey in software development
          </p>
        </div>

        {/* Blog posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {blogPosts.map((post, index) => (
            <a
              key={index}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:elevated-shadow flex flex-col"
            >
              {/* Meta */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <span className="px-2 py-0.5 text-xs rounded-full bg-accent/10 text-accent font-medium">
                  ❤️ {post.reactions}
                </span>
              </div>

              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                {post.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs rounded-md bg-secondary text-secondary-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Read more */}
              <div className="flex items-center gap-1 text-sm font-medium text-primary">
                Read article
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <a
            href="https://dev.to/haseeb1009"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border hover:border-primary/50 text-foreground font-medium transition-all hover:elevated-shadow"
          >
            View all articles on DEV.to
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;
