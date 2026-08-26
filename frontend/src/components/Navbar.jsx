import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X, FileDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import siteConfig from "../config/siteConfig.js";
import useActiveSection from "../hooks/useActiveSection.js";
import ThemeToggle from "./ThemeToggle.jsx";

const SECTION_IDS = siteConfig.nav.map((n) => n.href.replace("#", ""));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const goToSection = (href) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    if (location.pathname !== "/") {
      navigate("/");
      // wait for Home to mount, then scroll
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bg/70 backdrop-blur-lg border-b border-border/10" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto container-px h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="font-display font-semibold text-lg tracking-tight"
        >
          {siteConfig.name}
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {siteConfig.nav.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id && location.pathname === "/";
            return (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => goToSection(item.href)}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-primary" : "text-muted hover:text-text"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted hover:text-primary transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted hover:text-primary transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <ThemeToggle />
          <a href={siteConfig.resume} download className="btn-secondary !py-2 !px-4 text-xs">
            <FileDown size={14} /> Resume
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-border/15"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-bg/95 backdrop-blur-lg border-b border-border/10"
          >
            <ul className="flex flex-col container-px py-4 gap-1">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.href)}
                    className="w-full text-left py-3 text-sm font-medium text-muted hover:text-primary transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="flex items-center gap-4 pt-3 mt-2 border-t border-border/10">
                <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary">
                  <Github size={18} />
                </a>
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary">
                  <Linkedin size={18} />
                </a>
                <a href={siteConfig.resume} download className="btn-secondary !py-2 !px-4 text-xs ml-auto">
                  <FileDown size={14} /> Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
