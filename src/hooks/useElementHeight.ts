import { useEffect, useState } from "react";

// Returns a callback ref and the element's rendered height, kept up to date on resize.
export const useElementHeight = <T extends Element>() => {
  const [node, setNode] = useState<T | null>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!node) return;

    const observer = new ResizeObserver(() =>
      setHeight(node.getBoundingClientRect().height),
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);

  return [setNode, height] as const;
};
