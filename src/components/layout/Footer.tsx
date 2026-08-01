import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { NAV_LINKS, PERSONAL, SOCIAL_LINKS } from "@/lib/data";
import { Container } from "@ui/Container";

const ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  leetcode: SiLeetcode,
  mail: FiMail,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm text-signature">
            <span className="text-text-secondary">$</span> echo "thanks for reading"
          </p>
          <p className="max-w-sm text-sm text-text-secondary">
            {PERSONAL.name} — {PERSONAL.roleLong}. Built with React, TypeScript,
            and more coffee than is probably advisable.
          </p>
        </div>

        <div className="flex gap-12">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-tertiary">
              Sitemap
            </p>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-tertiary">
              Connect
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = ICONS[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.icon === "mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-text-secondary transition-colors hover:border-accent-dim hover:text-accent-hover"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </Container>

      <Container className="flex flex-col-reverse items-center justify-between gap-4 border-t border-border-muted py-6 md:flex-row">
        <p className="font-mono text-xs text-text-tertiary">
          © {year} {PERSONAL.name}. All rights reserved.
        </p>
        <p className="font-mono text-xs text-text-tertiary">
          status: <span className="text-status-online">online</span>
        </p>
      </Container>
    </footer>
  );
}
