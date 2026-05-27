"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useActiveSectionId } from "@/components/layout/active-section-provider";
import { FULL_NAV_LINKS } from "@/config/site-nav";

export default function MobileNav() {
  const activeId = useActiveSectionId();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
        className="flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors duration-[180ms] ease-editorial hover:text-accent min-[860px]:hidden"
      >
        <span className="relative block h-3 w-4" aria-hidden>
          <span
            className="absolute left-0 right-0 h-[1.5px] origin-center bg-current transition-all duration-[280ms] ease-editorial"
            style={{
              top: open ? "5.25px" : "1.5px",
              transform: open ? "rotate(45deg)" : "rotate(0deg)",
            }}
          />
          <span
            className="absolute left-0 right-0 h-[1.5px] origin-center bg-current transition-all duration-[280ms] ease-editorial"
            style={{
              top: open ? "5.25px" : "9.75px",
              transform: open ? "rotate(-45deg)" : "rotate(0deg)",
            }}
          />
        </span>
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="mobile-nav-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 z-40 bg-surface/95 backdrop-blur-2xl min-[860px]:hidden"
                onClick={() => setOpen(false)}
              >
                <nav
                  aria-label="Mobile"
                  className="flex min-h-screen flex-col justify-center px-8 py-24"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ul className="flex flex-col gap-7">
                    {FULL_NAV_LINKS.map((link, i) => {
                      const isActive = activeId && link.href === `#${activeId}`;
                      return (
                        <motion.li
                          key={link.href}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.08 + i * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <a
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "block font-display text-4xl italic transition-colors duration-[180ms] ease-editorial",
                              isActive
                                ? "text-accent"
                                : "text-ink hover:text-accent",
                            )}
                          >
                            {link.label}
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
