import { motion } from "framer-motion";
import { Award } from "lucide-react";
import achievements from "../data/achievements.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Achievements() {
  return (
    <section id="achievements" className="section !pt-0">
      <SectionHeading eyebrow="Achievements" title="Awards & recognition" />

      <div className="grid sm:grid-cols-2 gap-5 max-w-3xl">
        {achievements.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="card-surface p-5 flex items-start gap-4 hover:border-primary/40 transition-colors duration-300"
          >
            <Award size={20} className="text-accent shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-sm">{item.title}</h3>
              <p className="text-muted text-xs mt-1 leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
