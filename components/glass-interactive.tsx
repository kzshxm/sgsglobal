"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const GLASS_CARD_SELECTOR = [
  ".division-card",
  ".purpose-card",
  ".step-grid article",
  ".pathway-card",
  ".blueprint-card",
  ".model-card",
  ".concept-card",
  ".access-card",
  ".maturity-card",
  ".regulatory-card",
  ".institution-card",
  ".lens-card",
  ".glass-summary",
  ".viability-panel",
  ".web-pricing-card",
].join(", ");

const TILT_CARD_SELECTOR = ".company-glass, .founder-portrait-glass";

const REVEAL_SELECTOR = [
  ".purpose-card",
  ".division-card",
  ".step-grid article",
  ".pathway-card",
  ".blueprint-card",
  ".model-card",
  ".chain-step",
  ".concept-card",
  ".access-card",
  ".maturity-card",
  ".lens-card",
  ".regulatory-card",
  ".viability-panel",
  ".section-cta-bar",
  ".web-pricing-card",
].join(", ");

export function GlassInteractive() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    // 1. Pointer-tracked specular Liquid Glass sheen on cards
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const card = target.closest<HTMLElement>(GLASS_CARD_SELECTOR);
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--gx", `${x.toFixed(1)}%`);
        card.style.setProperty("--gy", `${y.toFixed(1)}%`);
      }

      const tilt = target.closest<HTMLElement>(TILT_CARD_SELECTOR);
      if (tilt) {
        const rect = tilt.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        tilt.style.setProperty("--rx", `${(-ny * 5.5).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(nx * 6.5).toFixed(2)}deg`);
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const tilt = target?.closest<HTMLElement>(TILT_CARD_SELECTOR);
      if (tilt && (!event.relatedTarget || !tilt.contains(event.relatedTarget as Node))) {
        tilt.style.setProperty("--rx", "0deg");
        tilt.style.setProperty("--ry", "0deg");
      }
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });

    // 2. Graceful scroll-triggered reveal for below-the-fold cards
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const viewportHeight = window.innerHeight || 900;

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportHeight * 0.94) {
        el.setAttribute("data-reveal", "pending");
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "shown");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );

    for (const el of elements) {
      if (el.getAttribute("data-reveal") === "pending") {
        observer.observe(el);
      }
    }

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
