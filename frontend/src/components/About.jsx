import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading eyebrow="About" title="A builder first, a student second." />

      <div className="grid lg:grid-cols-[1fr_0.9fr] gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="space-y-5 text-muted leading-relaxed"
        >
          <p>
            I&apos;m a final-year B.Tech Computer Science (AI &amp; ML) student at
            Allenhouse Institute of Technology, but most of my learning happens
            outside the classroom — building complete products end to end.
          </p>
          <p>
            My core interest is full-stack software engineering: designing
            clean APIs, modelling data sensibly, and building interfaces that
            feel fast and considered. I work primarily with the MERN stack
            (MongoDB, Express.js, React.js, Node.js) and lean on Python and
            AI APIs when a product calls for it.
          </p>
          <p>
            I also spend real time on Data Structures &amp; Algorithms and core
            CS fundamentals — OOP, DBMS, Operating Systems and Computer
            Networks — because I care about understanding systems, not just
            assembling them.
          </p>
          <p>
            Outside of coursework, I&apos;ve built and shipped full products,
            including an AI-powered SaaS platform with real payments and a
            resume-analysis tool with an AI-driven scoring engine — both
            described in detail in the Projects section below.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-surface overflow-hidden"
        >
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/10 bg-surface2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
            <span className="ml-3 text-xs text-muted font-mono">profile.js</span>
          </div>
          <pre className="p-5 text-[13px] leading-6 font-mono overflow-x-auto">
            <code>
              <span className="text-accent">const</span>{" "}
              <span className="text-primary">raunak</span>
              {" = {\n"}
              {"  role: "}<span className="text-emerald-400">&quot;Software Engineer&quot;</span>{",\n"}
              {"  focus: "}<span className="text-emerald-400">&quot;Full-Stack Development&quot;</span>{",\n"}
              {"  learning: "}<span className="text-emerald-400">&quot;AI &amp; Machine Learning&quot;</span>{",\n"}
              {"  status: "}<span className="text-emerald-400">&quot;Final-year B.Tech, CS-AIML&quot;</span>{",\n"}
              {"  strengths: [\n"}
              {"    "}<span className="text-emerald-400">&quot;Data Structures &amp; Algorithms&quot;</span>{",\n"}
              {"    "}<span className="text-emerald-400">&quot;System design fundamentals&quot;</span>{",\n"}
              {"    "}<span className="text-emerald-400">&quot;Shipping full products end-to-end&quot;</span>{",\n"}
              {"  ],\n"}
              {"};"}
            </code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
