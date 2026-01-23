import { ArrowUpRight, BookOpen, Calendar } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { fetchDevtoArticles } from "@/lib/devto";
import { Skeleton } from "@/components/ui/skeleton";

const DEVTO_USERNAME = import.meta.env.VITE_DEVTO_USERNAME ?? "haseeb1009";

const Blog = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["devto-articles", DEVTO_USERNAME],
    queryFn: () => fetchDevtoArticles({ username: DEVTO_USERNAME, perPage: 6 }),
    staleTime: 1000 * 60 * 60 * 6, // 6 hours
    refetchOnWindowFocus: false,
    retry: 1,
  });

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
          {isLoading &&
            Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-border flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-5 w-12 rounded-full" />
                </div>
                <Skeleton className="h-10 w-10 rounded-xl mb-4" />
                <Skeleton className="h-5 w-4/5 mb-2" />
                <Skeleton className="h-4 w-full mb-1" />
                <Skeleton className="h-4 w-5/6 mb-4" />
                <div className="flex gap-1.5 mb-4">
                  <Skeleton className="h-5 w-14 rounded-md" />
                  <Skeleton className="h-5 w-16 rounded-md" />
                  <Skeleton className="h-5 w-12 rounded-md" />
                </div>
                <Skeleton className="h-5 w-28" />
              </div>
            ))}

          {isError && (
            <div className="col-span-full text-center text-muted-foreground">
              Couldn&apos;t load articles right now.{" "}
              <a
                href={`https://dev.to/${DEVTO_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                View on DEV.to
              </a>
              .
            </div>
          )}

          {!isLoading &&
            !isError &&
            (data?.length ? (
              data.map((post) => {
                const dateRaw = post.published_at ?? post.created_at;
                const dateLabel = dateRaw ? format(new Date(dateRaw), "MMM yyyy") : "";

                return (
                  <a
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 card-shadow hover:elevated-shadow flex flex-col"
                  >
                    {/* Meta */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" />
                        {dateLabel}
                      </span>
                      <span className="px-2 py-0.5 text-xs rounded-full bg-accent/10 text-accent font-medium">
                        ❤️ {post.positive_reactions_count}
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
                      {post.tag_list.slice(0, 3).map((tag) => (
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
                );
              })
            ) : (
              <div className="col-span-full text-center text-muted-foreground">
                No articles found.
              </div>
            ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <a
            href={`https://dev.to/${DEVTO_USERNAME}`}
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
