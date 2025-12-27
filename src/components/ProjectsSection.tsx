import { ExternalLink, Github } from "lucide-react";
import xtrmvPreview from "../assets/xtrmv.jpg";
import shirugamePreview from "../assets/shirugame.jpg";
import igliePreview from "../assets/iglie.jpg";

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
    title: "xtrmv",
    description: "A simple vim-like text editor built in Rust.",
    url: "https://crates.io/crates/xtrmv",
    github: "https://github.com/ferrissuhi/xtrmv",
    tags: ["Rust", "CLI", "Text Editor"],
    preview: xtrmvPreview,
  },
  {
    title: "Shirugame",
    description: "A trivia game web-app for computer science enthusiasts.",
    url: "https://shirugame.onrender.com/",
    github: "https://github.com/ferrissushi/shirugame-trivia-dev",
    tags: [
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Shadcn UI",
    ],
    preview: shirugamePreview,
  },
  {
    title: "IGLie",
    description:
      "A basic web application to send and receive anonymous messages.",
    url: "https://iglie.vercel.app/",
    github: "https://github.com/ferrissushi",
    tags: ["JavaScript", "React", "Node.js", "PostgreSQL", "Vercel"],
    preview: igliePreview,
  },
];

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-gradient-subtle"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-foreground">
          Projects
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-12 max-w-2xl">
          Here are some of the projects I've worked on. Feel free to explore
          them and check out the code on GitHub!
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
                      <span className="truncate max-w-xs">
                        {project.url.replace("https://", "")}
                      </span>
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
