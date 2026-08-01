import { EDUCATION, EXPERIENCE } from "@/lib/data";
import { Container } from "@ui/Container";
import { SectionHeading } from "@ui/SectionHeading";
import { TimelineItem } from "@ui/TimelineItem";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative border-t border-border-muted">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow="git log --graph"
          title="Where I've worked and studied"
          description="Hands-on experience shipping software for real users, backed by a CS foundation."
        />

        <div className="flex flex-col">
          {EXPERIENCE.map((exp, i) => (
            <TimelineItem
              key={exp.id}
              period={exp.period}
              title={exp.role}
              subtitle={exp.org}
              isLast={i === EXPERIENCE.length - 1 && EDUCATION.length === 0}
            >
              <p className="text-sm text-text-secondary">{exp.summary}</p>
              <ul className="mt-2 flex flex-col gap-1.5">
                {exp.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-sm text-text-secondary"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-text-tertiary" />
                    {point}
                  </li>
                ))}
              </ul>
            </TimelineItem>
          ))}

          {EDUCATION.map((edu, i) => (
            <TimelineItem
              key={edu.id}
              period={edu.period}
              title={edu.degree}
              subtitle={edu.institution}
              isLast={i === EDUCATION.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
