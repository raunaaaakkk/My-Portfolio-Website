import { Github, Linkedin, Mail } from "lucide-react";
import siteConfig from "../config/siteConfig.js";

export default function Footer() {
  return (
    <footer className="border-t border-border/10 mt-10">
      <div className="max-w-6xl mx-auto container-px py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold">{siteConfig.name}</p>
          <p className="text-muted text-sm mt-1">
            Building software, solving problems, learning continuously.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted hover:text-primary transition-colors">
            <Github size={18} />
          </a>
          <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted hover:text-primary transition-colors">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="text-muted hover:text-primary transition-colors">
            <Mail size={18} />
          </a>
        </div>
      </div>
      <div className="border-t border-border/10 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
