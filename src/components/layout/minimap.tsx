"use client";

import { motion } from "motion/react";
import { SITE_SECTIONS } from "@/config/site-nav";
import { useActiveSectionId } from "@/components/layout/active-section-provider";

function navigateTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/**
 * Right-rail section navigator — Portfolio reference pattern, Tf tokens.
 */
export default function Minimap() {
  const activeSection = useActiveSectionId();

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end select-none lg:flex xl:right-8"
    >
      {SITE_SECTIONS.map((section, i) => {
        const isActive = activeSection === section.id;
        return (
          <div key={section.id} className="flex flex-col items-end">
            <button
              type="button"
              onClick={() => navigateTo(section.id)}
              className="group flex cursor-pointer items-center gap-3 py-[5px]"
              aria-label={`Navigate to ${section.label}`}
              aria-current={isActive ? "location" : undefined}
            >
              <motion.span
                className="font-mono text-[9px] uppercase tracking-[0.25em]"
                animate={{
                  opacity: isActive ? 1 : 0,
                  x: isActive ? 0 : 8,
                  color: isActive
                    ? "rgb(var(--ink))"
                    : "rgb(var(--ink-muted))",
                }}
                initial={false}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {section.label}
              </motion.span>
              <motion.div
                className="shrink-0 rounded-full"
                animate={{
                  width: isActive ? 8 : 3,
                  height: isActive ? 8 : 3,
                  backgroundColor: isActive
                    ? "rgb(var(--accent))"
                    : "rgb(var(--ink-muted))",
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </button>
            {i < SITE_SECTIONS.length - 1 && (
              <div
                className="shrink-0 bg-rule"
                style={{ width: 1, height: 18, marginRight: 3 }}
                aria-hidden
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
