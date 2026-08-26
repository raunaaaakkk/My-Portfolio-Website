import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import siteConfig from "../config/siteConfig.js";

const BUILD_LINES = [
  { text: "$ whoami", type: "cmd" },
  { text: "raunak-singh — software engineer, full-stack developer", type: "out" },
  { text: "$ stack --list", type: "cmd" },
  { text: "react · node.js · express · mongodb · python", type: "out" },
  { text: "$ build --target=ai-website-generator", type: "cmd" },
  { text: "compiling frontend ................ done", type: "out-dim" },
  { text: "connecting stripe webhooks ........ done", type: "out-dim" },
  { text: "deploying to render ............... done", type: "out-dim" },
  { text: "✓ build succeeded", type: "success" },
];

function TypedLine({ line, onDone, active }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (!active) return undefined;
    setShown("");
    let i = 0;
    const speed = line.type === "cmd" ? 32 : 10;
    const interval = setInterval(() => {
      i += 1;
      setShown(line.text.slice(0, i));
      if (i >= line.text.length) {
        clearInterval(interval);
        setTimeout(onDone, line.type === "cmd" ? 220 : 120);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  const color =
    line.type === "cmd"
      ? "text-text"
      : line.type === "success"
      ? "text-emerald-400"
      : line.type === "out-dim"
      ? "text-muted"
      : "text-primary";

  return (
    <div className={`font-mono text-[13px] leading-6 ${color}`}>
      {shown}
      {active && <span className="inline-block w-[7px] h-[14px] bg-current ml-0.5 align-middle animate-blink" />}
    </div>
  );
}

function BuildTerminal() {
  const [visibleCount, setVisibleCount] = useState(1);

  const advance = () => {
    setVisibleCount((c) => (c < BUILD_LINES.length ? c + 1 : c));
  };

  return (
    <div className="card-surface w-full max-w-md overflow-hidden shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/10 bg-surface2">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        <span className="ml-3 text-xs text-muted font-mono">build.log</span>
      </div>
      <div className="p-5 min-h-[260px]">
        {BUILD_LINES.slice(0, visibleCount).map((line, idx) => (
          <TypedLine
            key={line.text}
            line={line}
            active={idx === visibleCount - 1}
            onDone={advance}
          />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-grid-pattern [background-size:44px_44px]
          [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_10%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -top-40 right-0 -z-10 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[140px]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto container-px grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="eyebrow mb-5">Kanpur, India — Open to opportunities</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
            Hi, I&apos;m {siteConfig.name}
          </h1>
          <p className="mt-3 font-display text-2xl sm:text-3xl text-muted font-medium">
            Software Engineer &amp; Full-Stack Developer
          </p>
          <p className="mt-6 text-muted leading-relaxed max-w-lg">
            I build modern full-stack applications and AI-powered products —
            from database to interface — with a focus on clean architecture,
            practical problem solving and dependable user experience.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View My Projects
            </a>
            <a href={siteConfig.resume} download className="btn-secondary">
              <FileDown size={16} /> Download Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted hover:text-primary transition-colors">
              <Github size={20} />
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="text-muted hover:text-primary transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <BuildTerminal />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-muted hover:text-primary transition-colors"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}
