"use client";

import { useEffect, useState } from "react";

export type FallbackDecision = "scene" | "static";

type NavigatorConnection = {
  saveData?: boolean;
  effectiveType?: string;
};

type NavigatorWithConnection = Navigator & {
  connection?: NavigatorConnection;
  mozConnection?: NavigatorConnection;
  webkitConnection?: NavigatorConnection;
};

const SLOW_EFFECTIVE_TYPES = new Set(["slow-2g", "2g", "3g"]);

export function decideFromEnv(env: {
  prefersReducedMotion: boolean;
  saveData: boolean;
  effectiveType: string | null;
}): FallbackDecision {
  if (env.prefersReducedMotion) return "static";
  if (env.saveData) return "static";
  if (env.effectiveType && SLOW_EFFECTIVE_TYPES.has(env.effectiveType)) {
    return "static";
  }
  return "scene";
}

function readEnv(): {
  prefersReducedMotion: boolean;
  saveData: boolean;
  effectiveType: string | null;
} {
  if (typeof window === "undefined") {
    return { prefersReducedMotion: false, saveData: false, effectiveType: null };
  }
  const nav = navigator as NavigatorWithConnection;
  const conn =
    nav.connection ?? nav.mozConnection ?? nav.webkitConnection ?? undefined;
  return {
    prefersReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches,
    saveData: conn?.saveData === true,
    effectiveType: conn?.effectiveType ?? null,
  };
}

export function useFallbackDecision(): FallbackDecision {
  const [decision, setDecision] = useState<FallbackDecision>("static");

  useEffect(() => {
    setDecision(decideFromEnv(readEnv()));

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setDecision(decideFromEnv(readEnv()));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return decision;
}
