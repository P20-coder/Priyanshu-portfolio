import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import type { Project } from "@/types";
import { Badge } from "@ui/Badge";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.06 }}
      className="group relative flex h-full flex-col gap-5 rounded-2xl border border-border bg-surface/60 p-6 transition-colors duration-300 hover:border-accent-dim/60 hover:bg-surface-raised md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs text-text-tertiary">
            {String(index + 1).padStart(2, "0")} /{" "}
            <span
              className={
                project.status === "shipped"
                  ? "text-status-online"
                  : "text-signature"
              }
            >
              {project.status === "shipped" ? "shipped" : "in progress"}
            </span>
          </span>
          <h3 className="font-display text-xl font-medium text-text-primary">
            {project.title}
          </h3>
        </div>
        <Badge tone="signature">{project.tag}</Badge>
      </div>

      <p className="text-sm leading-relaxed text-text-secondary">
        {project.description}
      </p>

      <div className="flex flex-col gap-1.5 border-l-2 border-border-strong pl-4">
        <p className="text-xs text-text-tertiary">
          <span className="text-text-secondary">Problem —</span> {project.problem}
        </p>
        <p className="text-xs text-text-tertiary">
          <span className="text-text-secondary">Impact —</span> {project.impact}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <Badge key={tech} tone="neutral">
            {tech}
          </Badge>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-4 pt-2">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-accent-hover"
        >
          <FiGithub size={14} /> Source
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-accent-hover"
          >
            <FiArrowUpRight size={14} /> Live
          </a>
        )}
      </div>
    </motion.article>
  );
}
