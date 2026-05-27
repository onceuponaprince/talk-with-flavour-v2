"use client";

import { useEffect, useState } from "react";

type ActiveSectionEntry = {
  isIntersecting: boolean;
  boundingClientRect: Pick<DOMRectReadOnly, "top">;
  target: Element;
};

export function pickActiveSection(entries: ActiveSectionEntry[]): string | null {
  const activeEntry = entries
    .filter((entry) => entry.isIntersecting)
    .sort(
      (a, b) =>
        Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top),
    )[0];

  return activeEntry?.target.id ?? null;
}

export function useActiveSection(sectionIds: string[]): string | null {
  const [active, setActive] = useState<string | null>(sectionIds[0] ?? null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const nextActive = pickActiveSection(entries);
        if (nextActive) setActive(nextActive);
      },
      {
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0,
      },
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- stable when SECTION_IDS constant
  }, [sectionIds.join(",")]);

  return active;
}
