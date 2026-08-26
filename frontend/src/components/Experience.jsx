import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import experience from "../data/experience.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading eyebrow="Experience" title="Where I've worked" />

      <div className="space-y-8">
        {experience.map((role, idx) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="card-surface p-7 sm:p-8 relative"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Briefcase size={18} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg font-semibold">{role.role}</h3>
                  <span className="font-mono text-xs text-muted">{role.duration}</span>
                </div>
                <p className="text-sm text-primary mt-1">
                  {role.company}
                  <span className="text-muted"> — {role.companyNote}</span>
                </p>
                <ul className="mt-5 space-y-3">
                  {role.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-muted leading-relaxed">
                      <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
