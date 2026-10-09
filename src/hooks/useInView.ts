import { useEffect, useState } from "react";

type Options = {
  threshold?: number;
  // Stop observing after the element first enters the viewport
  once?: boolean;
};

// Returns a callback ref (so it works for elements mounted after the first render)
// and whether that element is currently in the viewport.
export const useInView = <T extends Element>({
  threshold = 0,
  once = false,
}: Options = {}) => {
  const [node, setNode] = useState<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [node, threshold, once]);

  return [setNode, inView] as const;
};
