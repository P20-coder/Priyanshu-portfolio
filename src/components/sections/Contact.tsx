import { motion } from "framer-motion";
import { FiCheckCircle, FiAlertCircle, FiArrowUpRight } from "react-icons/fi";
import { PERSONAL, SOCIAL_LINKS } from "@/lib/data";
import { useContactForm } from "@/hooks/useContactForm";
import { Container } from "@ui/Container";
import { SectionHeading } from "@ui/SectionHeading";
import { FormField } from "@ui/FormField";
import { Input } from "@ui/Input";
import { Textarea } from "@ui/Textarea";
import { Button } from "@ui/Button";

export function Contact() {
  const { values, errors, status, errorMessage, handleChange, handleSubmit } =
    useContactForm();

  const isSubmitting = status === "submitting";

  return (
    <section id="contact" className="section-padding relative border-t border-border-muted">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="POST /contact"
            title="Let's build something"
            description="Have a role in mind, or just want to talk shop? My inbox is open."
          />

          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${PERSONAL.email}`}
              className="inline-flex w-fit items-center gap-2 font-mono text-sm text-text-primary transition-colors hover:text-accent-hover"
            >
              {PERSONAL.email}
              <FiArrowUpRight size={14} />
            </a>

            <div className="flex gap-3 pt-2">
              {SOCIAL_LINKS.filter((s) => s.icon !== "mail").map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border-strong px-4 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-accent-dim hover:text-accent-hover"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5 rounded-2xl border border-border bg-surface/60 p-6 md:p-8"
        >
          <FormField label="Name" htmlFor="name" error={errors.name}>
            <Input
              id="name"
              name="name"
              placeholder="Jane Doe"
              value={values.name}
              hasError={Boolean(errors.name)}
              onChange={(e) => handleChange("name", e.target.value)}
              disabled={isSubmitting}
            />
          </FormField>

          <FormField label="Email" htmlFor="email" error={errors.email}>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="jane@company.com"
              value={values.email}
              hasError={Boolean(errors.email)}
              onChange={(e) => handleChange("email", e.target.value)}
              disabled={isSubmitting}
            />
          </FormField>

          <FormField label="Message" htmlFor="message" error={errors.message}>
            <Textarea
              id="message"
              name="message"
              rows={5}
              placeholder="What are you working on?"
              value={values.message}
              hasError={Boolean(errors.message)}
              onChange={(e) => handleChange("message", e.target.value)}
              disabled={isSubmitting}
            />
          </FormField>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            className="mt-2 w-full"
          >
            {isSubmitting ? "Sending…" : "Send message"}
          </Button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-status-online">
              <FiCheckCircle /> Message sent — I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-red-400">
              <FiAlertCircle /> {errorMessage}
            </p>
          )}
        </motion.form>
      </Container>
    </section>
  );
}
