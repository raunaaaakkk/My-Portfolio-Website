import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import education from "../data/education.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading eyebrow="Education" title="Academic background" />

      <div className="relative pl-8 border-l border-border/15 space-y-10">
        {education.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="relative"
          >
            <span className="absolute -left-[38px] top-1 w-6 h-6 rounded-full bg-surface border border-primary/50 flex items-center justify-center">
              <GraduationCap size={12} className="text-primary" />
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-display font-semibold text-base">{item.degree}</h3>
              <span className="font-mono text-xs text-muted">{item.duration}</span>
            </div>
            <p className="text-primary text-sm mt-1">{item.field}</p>
            <p className="text-muted text-sm mt-1">{item.institution}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
