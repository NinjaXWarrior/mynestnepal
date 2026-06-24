"use client";

import { useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import Flip from "gsap/Flip";

gsap.registerPlugin(Flip);

export const FlipRevealItem = ({ flipKey, ...props }) => {
  return <div data-flip={flipKey} {...props} />;
};

export const FlipReveal = ({ keys, hideClass = "", showClass = "", ...props }) => {
  const wrapperRef = useRef(null);
  // Keep a stable ref to the latest keys so the effect dep array never goes stale
  const keysRef = useRef(keys);
  useEffect(() => { keysRef.current = keys; }, [keys]);

  useEffect(() => {
    if (!wrapperRef.current) return;

    const currentKeys = keysRef.current;
    // Defined inside effect — not a dep, avoids spurious re-runs
    const isShow = (key) =>
      !!key && (currentKeys.includes("all") || currentKeys.includes(key));

    const items = wrapperRef.current.querySelectorAll("[data-flip]");
    const state = Flip.getState(items);

    items.forEach((item) => {
      const key = item.getAttribute("data-flip");
      if (isShow(key)) {
        item.classList.add(showClass);
        item.classList.remove(hideClass);
      } else {
        item.classList.remove(showClass);
        item.classList.add(hideClass);
      }
    });

    Flip.from(state, {
      duration: 0.35,           // was 0.6 — snappier on mobile
      scale: false,
      ease: "power1.out",
      stagger: 0.03,            // was 0.05
      absolute: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.25, ease: "power1.out" }
        ),
      onLeave: (elements) =>
        gsap.to(elements, { opacity: 0, scale: 0.85, duration: 0.2, ease: "power1.in" }),
    });
  // Only re-run when the actual key values change, not on every render
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keys, hideClass, showClass]);

  return <div {...props} ref={wrapperRef} />;
};
