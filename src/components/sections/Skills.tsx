import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";
import { Container } from "@ui/Container";
import { SectionHeading } from "@ui/SectionHeading";
import { Badge } from "@ui/Badge";

export function Skills() {
  return (
    <section id="skills" className="section-padding relative border-t border-border-muted">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="package.json"
          title="What I build with"
          description="The languages, frameworks, and tools I reach for most — grouped by where they sit in the stack."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.42,
                ease: [0.16, 1, 0.3, 1],
                delay: (index % 3) * 0.08,
              }}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface/60 p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-tertiary">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item} tone="accent">
                    {item}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
