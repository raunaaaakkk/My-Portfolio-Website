import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import certifications from "../data/certifications.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Certifications() {
  return (
    <section id="certifications" className="section !pt-0">
      <SectionHeading eyebrow="Certifications" title="Training & certifications" />

      <div className="grid sm:grid-cols-2 gap-5">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="card-surface p-5 flex items-start gap-4 hover:border-primary/40 transition-colors duration-300"
          >
            <BadgeCheck size={20} className="text-primary shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-sm">{cert.title}</h3>
              {cert.issuer && <p className="text-muted text-xs mt-1">{cert.issuer}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
