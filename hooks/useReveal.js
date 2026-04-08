"use client";

import { useEffect } from "react";

/**
 * Super-Robust Reveal Hook.
 * Threshold 0 ensures elements reveal as soon as they touch the viewport.
 * Immediate visibility check ensures top-of-page elements aren't hidden.
 * MutationObserver ensures dynamic React content is handled.
 */
export const useReveal = () => {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -50px 0px", // Trigger slightly before it hits the bottom
      threshold: 0, 
    };

    const intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, observerOptions);

    const revealSelectors = ".reveal, .reveal-left, .reveal-right, .reveal-scale";

    const observeElements = (root) => {
      const elements = root.querySelectorAll(revealSelectors);
      elements.forEach((el) => {
        // Force immediate reveal if already in or near viewport
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("active");
        }
        intersectionObserver.observe(el);
      });
    };

    // Use requestAnimationFrame to ensure we run after initial layout
    const timeoutId = setTimeout(() => {
      observeElements(document);
    }, 100);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if (node.matches && node.matches(revealSelectors)) {
              intersectionObserver.observe(node);
            }
            const children = node.querySelectorAll(revealSelectors);
            children.forEach(child => intersectionObserver.observe(child));
          }
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timeoutId);
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
};

export default useReveal;
