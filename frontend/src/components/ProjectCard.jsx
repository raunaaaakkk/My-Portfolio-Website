import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const PLACEHOLDER_URLS = ["ADD_GITHUB_REPO_URL", "ADD_LIVE_DEMO_URL", ""];

export function FeaturedProjectCard({ project, reverse }) {
  const hasGithub = !PLACEHOLDER_URLS.includes(project.github);
  const hasDemo = !PLACEHOLDER_URLS.includes(project.liveDemo);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className={`grid lg:grid-cols-2 gap-10 items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="group relative block aspect-[4/3] rounded-2xl overflow-hidden border border-border/10
          bg-gradient-to-br from-surface2 to-surface"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-5xl sm:text-6xl font-bold text-border/20 group-hover:text-primary/25 transition-colors duration-500 select-none">
            {project.title
              .split(" ")
              .map((w) => w[0])
              .join("")}
          </span>
        </div>
        <div
          className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500
            flex items-end p-6"
        >
          <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300
            inline-flex items-center gap-1 text-sm font-medium text-primary">
            View case study <ArrowUpRight size={16} />
          </span>
        </div>
      </Link>

      <div>
        <p className="eyebrow mb-3">Featured Project</p>
        <Link to={`/projects/${project.slug}`}>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight hover:text-primary transition-colors">
            {project.title}
          </h3>
        </Link>
        <p className="mt-4 text-muted leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2 mt-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-3 py-1.5 rounded-full bg-surface2 border border-border/10 text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-8">
          <Link to={`/projects/${project.slug}`} className="btn-primary !py-2.5">
            Case Study <ArrowUpRight size={15} />
          </Link>
          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-text transition-colors"
            >
              <Github size={16} /> View on GitHub
            </a>
          )}
          {hasDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-text transition-colors"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function CompactProjectCard({ project }) {
  const hasGithub = !PLACEHOLDER_URLS.includes(project.github);
  const hasDemo = !PLACEHOLDER_URLS.includes(project.liveDemo);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="card-surface p-6 flex flex-col h-full hover:border-primary/40 transition-colors duration-300"
    >
      <Link to={`/projects/${project.slug}`}>
        <h3 className="font-display text-lg font-semibold hover:text-primary transition-colors">
          {project.title}
        </h3>
      </Link>
      <p className="text-sm text-muted mt-3 leading-relaxed flex-1">{project.description}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {project.technologies.map((tech) => (
          <span key={tech} className="text-[11px] px-2.5 py-1 rounded-full bg-surface2 text-muted border border-border/10">
            {tech}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-5 pt-5 border-t border-border/10">
        <Link to={`/projects/${project.slug}`} className="text-sm font-medium text-primary link-underline">
          Details
        </Link>
        {hasGithub && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-text transition-colors">
            <Github size={16} />
          </a>
        )}
        {hasDemo && (
          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-text transition-colors">
            <ExternalLink size={16} />
          </a>
        )}
      </div>
    </motion.article>
  );
}
