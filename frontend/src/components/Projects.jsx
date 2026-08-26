import projects from "../data/projects.js";
import SectionHeading from "./SectionHeading.jsx";
import { FeaturedProjectCard, CompactProjectCard } from "./ProjectCard.jsx";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built"
        description="Full-stack products, built and shipped end to end — not tutorials."
      />

      <div className="space-y-24">
        {featured.map((project, idx) => (
          <FeaturedProjectCard key={project.id} project={project} reverse={idx % 2 === 1} />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-24">
          <h3 className="font-display text-xl font-semibold mb-8">More Projects</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((project) => (
              <CompactProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
