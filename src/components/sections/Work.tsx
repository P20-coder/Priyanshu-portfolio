import { PROJECTS } from "@/lib/data";
import { Container } from "@ui/Container";
import { SectionHeading } from "@ui/SectionHeading";
import { ProjectCard } from "@ui/ProjectCard";

export function Work() {
  return (
    <section id="work" className="section-padding relative">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="git log --oneline"
          title="Things I've shipped"
          description="A handful of projects spanning AI tooling, full-stack apps, and data analysis — each one solving a real, specific problem."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
