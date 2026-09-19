import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";

/**
 * Initializes Lenis smooth scrolling and syncs it to GSAP's ticker so
 * ScrollTrigger-driven animations stay perfectly in step with scroll.
 * Currently disabled — using native/manual scrolling instead.
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Smooth scroll disabled — using native/manual scrolling.
    return;

    // eslint-disable-next-line no-unreachable
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 0.55,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.4,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
    }
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}



// import { useEffect, useRef } from "react";
// import Lenis from "lenis";
// import gsap from "gsap";

// /**
//  * Initializes Lenis smooth scrolling and syncs it to GSAP's ticker so
//  * ScrollTrigger-driven animations stay perfectly in step with scroll.
//  * Respects prefers-reduced-motion by skipping smoothing entirely.
//  */
// export function useLenis() {
//   const lenisRef = useRef<Lenis | null>(null);

//   useEffect(() => {
//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     if (prefersReducedMotion) return;

//     const lenis = new Lenis({
//       duration: 0.55,
//       easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
//       smoothWheel: true,
//       wheelMultiplier: 1.4,
//       touchMultiplier: 1.6,
//     });

//     lenisRef.current = lenis;

//     function raf(time: number) {
//       lenis.raf(time);
//     }
//     gsap.ticker.add(raf);
//     gsap.ticker.lagSmoothing(0);

//     return () => {
//       gsap.ticker.remove(raf);
//       lenis.destroy();
//       lenisRef.current = null;
//     };
//   }, []);

//   return lenisRef;
// }