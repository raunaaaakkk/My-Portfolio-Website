import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { getProjectBySlug } from "../data/projects.js";

const PLACEHOLDER_URLS = ["ADD_GITHUB_REPO_URL", "ADD_LIVE_DEMO_URL", ""];

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <section className="section text-center">
        <h1 className="font-display text-3xl font-semibold">Project not found</h1>
        <p className="text-muted mt-3">
          The project you&apos;re looking for doesn&apos;t exist or may have been renamed.
        </p>
        <Link to="/#projects" className="btn-secondary mt-8 inline-flex">
          <ArrowLeft size={16} /> Back to Projects
        </Link>
      </section>
    );
  }

  const hasGithub = !PLACEHOLDER_URLS.includes(project.github);
  const hasDemo = !PLACEHOLDER_URLS.includes(project.liveDemo);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="section max-w-4xl"
    >
      <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-10">
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      <p className="eyebrow mb-3">Case Study</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">{project.title}</h1>
      <p className="text-muted mt-4 text-lg leading-relaxed">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-6">
        {project.technologies.map((tech) => (
          <span key={tech} className="text-xs font-medium px-3 py-1.5 rounded-full bg-surface2 border border-border/10 text-muted">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 mt-8">
        {hasGithub ? (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Github size={16} /> View on GitHub
          </a>
        ) : (
          <span className="text-xs text-muted italic">GitHub link not added yet</span>
        )}
        {hasDemo && (
          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <ExternalLink size={16} /> Live Demo
          </a>
        )}
      </div>

      <div className="mt-14 aspect-[16/9] rounded-2xl bg-gradient-to-br from-surface2 to-surface border border-border/10 flex items-center justify-center">
        <span className="font-display text-6xl font-bold text-border/20 select-none">
          {project.title.split(" ").map((w) => w[0]).join("")}
        </span>
      </div>

      <div className="mt-14 grid sm:grid-cols-2 gap-10">
        {project.longDescription && (
          <div className="sm:col-span-2">
            <h2 className="font-display text-lg font-semibold mb-3">Overview</h2>
            <p className="text-muted leading-relaxed">{project.longDescription}</p>
          </div>
        )}

        {project.features.length > 0 && (
          <div>
            <h2 className="font-display text-lg font-semibold mb-3">Features</h2>
            <ul className="space-y-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-muted leading-relaxed">
                  <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-8">
          {project.architecture && (
            <div>
              <h2 className="font-display text-lg font-semibold mb-3">Architecture</h2>
              <p className="text-sm text-muted leading-relaxed">{project.architecture}</p>
            </div>
          )}
          {project.challenges && (
            <div>
              <h2 className="font-display text-lg font-semibold mb-3">Challenges</h2>
              <p className="text-sm text-muted leading-relaxed">{project.challenges}</p>
            </div>
          )}
          {project.learnings && (
            <div>
              <h2 className="font-display text-lg font-semibold mb-3">Learnings</h2>
              <p className="text-sm text-muted leading-relaxed">{project.learnings}</p>
            </div>
          )}
        </div>
      </div>

      <Link to="/#projects" className="btn-secondary mt-16 inline-flex">
        <ArrowLeft size={16} /> Back to Projects
      </Link>
    </motion.article>
  );
}
