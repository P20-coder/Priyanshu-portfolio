import { motion } from "framer-motion";
import { PERSONAL } from "@/lib/data";
import { Container } from "@ui/Container";
import { SectionHeading } from "@ui/SectionHeading";

const FACTS = [
  { label: "degree", value: "B.Tech, CSE — KIIT" },
  { label: "grad", value: "2026" },
  { label: "focus", value: "Full-stack + AI tooling" },
  { label: "based in", value: PERSONAL.location },
];

export function About() {
  return (
    <section id="about" className="section-padding relative border-t border-border-muted">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="README.md" title="A little more about me" />

        <div className="flex flex-col gap-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg leading-relaxed text-text-secondary"
          >
            I'm a final-year Computer Science student who likes taking software
            from a rough idea to something people can actually rely on. During
            my internship at Central Coalfields Limited, I rebuilt a manual
            record-keeping process into a role-based system that cut processing
            time by 30% — that project shaped how I think about engineering:
            start from the workflow, not the framework.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
            className="text-lg leading-relaxed text-text-secondary"
          >
            Outside of coursework, I build small AI tools — a voice translator,
            a resume analyzer — mostly because I want to understand how these
            systems actually behave, not just how to call an API. I'm currently
            looking for a full-time software engineering role where I can keep
            doing that at a larger scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
            className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface/60 p-6 sm:grid-cols-4"
          >
            {FACTS.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-tertiary">
                  {fact.label}
                </span>
                <span className="text-sm text-text-primary">{fact.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
