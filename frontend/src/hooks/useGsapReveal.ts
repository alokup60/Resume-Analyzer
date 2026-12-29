import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies tasteful GSAP entrance and scroll-reveal animations inside a container ref.
 * Automatically respects `prefers-reduced-motion: reduce` and cleans up on unmount.
 */
export function useGsapReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>("section", root);
      sections.forEach((section, index) => {
        if (index === 0) {
          gsap.from(section, {
            opacity: 0,
            y: 18,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "transform",
          });
          return;
        }

        gsap.from(section, {
          opacity: 0,
          y: 28,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, [containerRef]);
}
