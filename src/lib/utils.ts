type ClassValue = string | number | null | boolean | undefined | ClassValue[];

/**
 * Lightweight class-name concatenator (clsx-style) so we don't
 * need an extra dependency just for conditional Tailwind classes.
 */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];

  const walk = (value: ClassValue) => {
    if (!value && value !== 0) return;
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    out.push(String(value));
  };

  inputs.forEach(walk);
  return out.join(" ");
}

/** Smooth-scrolls to an in-page section by id, accounting for the fixed navbar. */
export function scrollToSection(id: string, offset = 88): void {
  const el = document.querySelector(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

/** Formats a resume-ready email subject/body pair for mailto fallback links. */
export function buildMailtoHref(to: string, subject: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}`;
}
