"use client";

import { useEffect, useRef, useState } from "react";

interface IntersectionOptions extends IntersectionObserverInit {
  once?: boolean;
}

export function useIntersectionObserver<T extends HTMLElement = HTMLElement>(
  options: IntersectionOptions = {}
) {
  const { threshold = 0.1, once = true, ...observerOptions } = options;

  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.disconnect();
          }
        }
      },
      {
        threshold,
        ...observerOptions,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, once, observerOptions]);

  return { ref, isVisible };
}
