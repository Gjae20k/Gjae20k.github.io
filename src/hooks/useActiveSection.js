import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in view, used for the animated
 * navbar indicator. Scroll listener is passive and cheap (reads only
 * getBoundingClientRect once per frame at most via rAF).
 */
export function useActiveSection(ids, offset = 140) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      let current = ids[0] ?? "";

      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top - offset <= 0) current = id;
      }

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      setActiveId(atBottom ? ids[ids.length - 1] : current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
    // `ids` is a stable module-level array, so joining it keeps this effect cheap.
  }, [ids.join("|"), offset]);

  return activeId;
}
