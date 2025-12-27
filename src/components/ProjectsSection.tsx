import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  url: string;
  github?: string;
  tags: string[];
  preview: string;
}

const projects: Project[] = [
  {
    title: "Distributed Cache System",
    description: "A high-performance distributed caching solution built with Rust, featuring consistent hashing and automatic node discovery.",
    url: "https://github.com/yourusername/distributed-cache",
    github: "https://github.com/yourusername/distributed-cache",
    tags: ["Rust", "Distributed Systems", "Redis"],
    preview: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
  },
  {
    title: "API Gateway",
    description: "Lightweight API gateway with rate limiting, authentication, and request routing. Built for microservices architectures.",
    url: "https://github.com/yourusername/api-gateway",
    github: "https://github.com/yourusername/api-gateway",
    tags: ["Go", "Microservices", "Docker"],
    preview: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
  },
  {
    title: "Real-time Analytics Engine",
    description: "Stream processing engine for real-time data analytics with sub-millisecond latency. Handles millions of events per second.",
    url: "https://github.com/yourusername/analytics-engine",
    github: "https://github.com/yourusername/analytics-engine",
    tags: ["Java", "Kafka", "Time-series"],
    preview: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-gradient-subtle">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-foreground">Projects</h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-12 max-w-2xl">
          A selection of projects that showcase my expertise in backend development, 
          system design, and performance optimization.
        </p>

        <div className="space-y-6 sm:space-y-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group bg-card border border-border rounded-xl overflow-hidden hover-lift"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex flex-col sm:flex-row">
                {/* Preview Image */}
                <div className="sm:w-48 md:w-64 lg:w-72 h-40 sm:h-auto overflow-hidden flex-shrink-0">
                  <img
                    src={project.preview}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 p-4 sm:p-5 md:p-6">
                  <div className="flex items-start justify-between gap-3 mb-2 sm:mb-3">
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-muted hover:bg-secondary transition-colors"
                          aria-label="View on GitHub"
                        >
                          <Github className="w-4 h-4 text-muted-foreground" />
                        </a>
                      )}
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-muted hover:bg-secondary transition-colors"
                        aria-label="View project"
                      >
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </a>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* URL Display */}
                  <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-mono"
                    >
                      <span className="truncate max-w-xs">{project.url.replace("https://", "")}</span>
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
