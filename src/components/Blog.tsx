import { ArrowUpRight, BookOpen, Calendar } from "lucide-react";

const blogPosts = [
  {
    title: "Building a Scalable, Event-Driven Image Generation Notification System",
    description: "How to architect a robust and modular backend for image generation workflows",
    date: "Jul 2025",
    url: "https://medium.com/python-in-plain-english/building-a-scalable-event-driven-image-generation-notification-system-517176b46e9e",
    publication: "Python in Plain English",
  },
  {
    title: "Rollout Control in Python: Build Your Feature Flag System",
    description: "Learn how to build a flexible, user-targeted feature flag system using FastAPI and JSON storage",
    date: "Jul 2025",
    url: "https://medium.com/python-in-plain-english/rollout-control-in-python-build-your-feature-flag-system-71253f4677a6",
    publication: "Python in Plain English",
  },
  {
    title: "A Complete Tutorial on LangChain",
    description: "Building Language Model-Powered Applications with LangChain framework",
    date: "Oct 2024",
    url: "https://medium.com/python-in-plain-english/a-complete-tutorial-on-langchain-building-language-model-powered-applications-61b006e2ddd4",
    publication: "Python in Plain English",
  },
  {
    title: "From Junior to Senior: A Strategic Guide for Software Engineers",
    description: "How I Leveled Up by Focusing on Visibility, Communication, and Tackling Complex Problems",
    date: "Oct 2024",
    url: "https://medium.com/@muhammad-haseeb/from-junior-to-senior-a-strategic-guide-for-software-engineers-651e6dfc4db4",
    publication: "Personal Blog",
  },
  {
    title: "Developing an API in Under 10 Minutes Using Django Rest Framework",
    description: "A Beginner Guide to Developing an API with Django Rest Framework",
    date: "Sep 2024",
    url: "https://medium.com/python-in-plain-english/developing-an-api-in-under-10-minutes-using-django-rest-framework-7171e5be06ee",
    publication: "Python in Plain English",
  },
  {
    title: "How I Built CodeChamps.io with ChatGPT as My Coding Companion",
    description: "Building an interactive programming courses platform with AI assistance",
    date: "Sep 2024",
    url: "https://medium.com/stackademic/how-i-built-codechamps-io-with-chatgpt-as-my-coding-companion-38dae7302964",
    publication: "Stackademic",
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
                <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary font-medium">
                  {post.publication}
                </span>
              </div>

              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-accent" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
                {post.description}
              </p>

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
            href="https://medium.com/@muhammad-haseeb"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border hover:border-primary/50 text-foreground font-medium transition-all hover:elevated-shadow"
          >
            View all articles on Medium
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;
