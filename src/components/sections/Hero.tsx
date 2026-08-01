import { useEffect, useRef } from "react";
import { FiArrowUpRight, FiArrowDown } from "react-icons/fi";
import { gsap } from "@/lib/gsap";
import { PERSONAL } from "@/lib/data";
import { scrollToSection } from "@/lib/utils";
import { Button } from "@ui/Button";
import { StatusChip } from "@ui/StatusChip";
import { Container } from "@ui/Container";

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24"
    >
      <Container className="flex flex-col gap-8">
        <div data-hero-reveal className="opacity-0">
          <StatusChip label={PERSONAL.availability} />
        </div>

        <div
          data-hero-reveal
          className="rounded-2xl border border-border bg-surface/60 p-5 font-mono text-sm shadow-card backdrop-blur-sm opacity-0 md:p-6"
        >
          <div className="mb-4 flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            <span className="ml-3 text-xs text-text-tertiary">
              zsh — {PERSONAL.handle}
            </span>
          </div>

          <div className="space-y-1 text-text-primary">
            <p>
              <span className="text-text-tertiary">name:</span> {PERSONAL.name}
            </p>
            <p>
              <span className="text-text-tertiary">role:</span> {PERSONAL.roleLong}
            </p>
            <p>
              <span className="text-text-tertiary">location:</span> {PERSONAL.location}
            </p>
          </div>
        </div>

        <h1
          data-hero-reveal
          className="max-w-3xl text-display-xl font-medium tracking-tight opacity-0"
        >
          I build software that{" "}
          <span className="bg-gradient-to-r from-accent-hover to-signature bg-clip-text text-transparent">
            ships
          </span>
          , scales, and holds up under real use.
        </h1>

        <p
          data-hero-reveal
          className="max-w-xl text-lg text-text-secondary opacity-0"
        >
          {PERSONAL.tagline}
        </p>

        <div data-hero-reveal className="flex flex-wrap items-center gap-4 opacity-0">
          <Button
            variant="primary"
            size="lg"
            icon={<FiArrowUpRight />}
            onClick={() => scrollToSection("#work")}
          >
            See my work
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection("#contact")}
          >
            Get in touch
          </Button>
        </div>
      </Container>

      <button
        onClick={() => scrollToSection("#work")}
        aria-label="Scroll to work section"
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-tertiary transition-colors hover:text-text-secondary md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Scroll
        </span>
        <FiArrowDown className="animate-bounce" />
      </button>
    </section>
  );
}
