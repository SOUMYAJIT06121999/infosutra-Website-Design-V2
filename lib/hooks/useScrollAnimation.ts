"use client";

import { useEffect, useRef, useState } from "react";

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

interface UseScrollAnimationReturn {
  isVisible: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
}

/**
 * Custom hook for scroll-triggered animations using Intersection Observer
 *
 * @param options - Configuration options for the Intersection Observer
 * @param options.threshold - Percentage of element visibility to trigger (0-1), default: 0.1
 * @param options.rootMargin - Margin around the root element, default: "0px"
 * @param options.triggerOnce - Whether to trigger only once, default: true
 *
 * @returns Object containing visibility state and ref to attach to element
 *
 * @example
 * ```tsx
 * const { isVisible, ref } = useScrollAnimation({ threshold: 0.1 });
 *
 * return (
 *   <div ref={ref} className={isVisible ? 'animate-fade-in-up' : 'opacity-0'}>
 *     Content that animates on scroll
 *   </div>
 * );
 * ```
 */
export function useScrollAnimation(
  options: UseScrollAnimationOptions = {}
): UseScrollAnimationReturn {
  const { threshold = 0.1, rootMargin = "0px", triggerOnce = true } = options;

  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          // Disconnect observer if triggerOnce is true
          if (triggerOnce && ref.current) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          // Allow re-triggering if triggerOnce is false
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { isVisible, ref };
}
