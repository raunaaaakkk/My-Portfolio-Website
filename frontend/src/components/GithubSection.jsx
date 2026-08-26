import { Github, ArrowUpRight } from "lucide-react";
import siteConfig from "../config/siteConfig.js";
import featureFlags from "../config/featureFlags.js";

// GitHub API stats are intentionally NOT wired up (ENABLE_GITHUB_API is
// false by default) to avoid ever displaying fabricated numbers. Flip that
// flag once a real API integration is added.
export default function GithubSection() {
  if (!featureFlags.ENABLE_GITHUB_SECTION) return null;

  return (
    <section id="github" className="section !pt-0">
      <div className="card-surface p-10 text-center flex flex-col items-center">
        <Github size={28} className="text-primary mb-4" />
        <h3 className="font-display text-xl font-semibold">More on GitHub</h3>
        <p className="text-muted text-sm mt-2 max-w-md">
          Browse commit history, in-progress work and other repositories not
          featured above.
        </p>
        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary mt-6"
        >
          Explore My GitHub <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
