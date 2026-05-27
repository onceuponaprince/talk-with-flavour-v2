import { SectionLabel } from "@/components/ui/section-label";
import CaseStudiesGallery from "@/components/marketing/case-studies/orchestrator";
import { tiles } from "@/components/marketing/case-studies/data/tiles";

export default function CaseStudies() {
  return (
    <section id="work" className="relative border-b border-rule">
      <div className="px-6 pt-24 md:px-12 md:pt-32">
        <div className="mx-auto max-w-content-wide">
          <SectionLabel num="04">Selected Work</SectionLabel>

          <div className="mb-16 max-w-[640px]">
            <h2
              className="rise-in font-display text-display-lg italic text-ink"
              style={{ animationDelay: "0.1s" }}
            >
              Three briefs.
              <br />
              Three rooms.
              <br />
              <em className="not-italic text-accent">One way of working.</em>
            </h2>
          </div>
        </div>
      </div>

      <CaseStudiesGallery tiles={tiles} />

      <div className="px-6 pb-24 md:px-12 md:pb-32">
        <div className="mx-auto max-w-content-wide">
          <p className="mt-16 max-w-[520px] text-sm leading-relaxed text-ink-muted">
            Three rooms that do entirely different things, shot with the same
            method. The brief reads differently every time; the approach
            doesn&apos;t.
          </p>
        </div>
      </div>
    </section>
  );
}
