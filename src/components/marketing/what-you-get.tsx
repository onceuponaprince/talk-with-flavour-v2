import { SectionLabel } from "@/components/ui/section-label";

interface Band {
  label: string;
  title: string;
  items: string[];
}

const bands: Band[] = [
  {
    label: "The content",
    title: "Founder-led, editorial, made for feeds",
    items: [
      "Founder-led content in the Behind the Counter style",
      "Kitchen and process footage, shot at working pace",
      "Short-form edits built for Reels, TikTok, Shorts",
    ],
  },
  {
    label: "The method",
    title: "Built around your service, not around the camera",
    items: [
      "Shot pre-service, post-service, or between covers",
      "Minimal disruption — small crew, silent kit",
      "Briefed the week before; no surprises on the day",
    ],
  },
  {
    label: "The delivery",
    title: "Two to eight videos a month, plus the source",
    items: [
      "Two to eight short-form videos per month",
      "Raw footage delivered for re-use",
      "One round of revisions included per edit",
    ],
  },
];

export default function WhatYouGet() {
  return (
    <section
      id="what-you-get"
      className="relative border-b border-rule px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-content-wide">
        <SectionLabel num="05">What You Get</SectionLabel>

        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-16">
          <h2
            className="rise-in font-display text-display-lg italic text-ink"
            style={{ animationDelay: "0.1s" }}
          >
            The shape
            <br />
            <em className="not-italic text-accent">of the work.</em>
          </h2>

          <p
            className="rise-in max-w-[460px] self-end text-sm leading-relaxed text-ink-muted md:text-base"
            style={{ animationDelay: "0.2s" }}
          >
            Every engagement with Talk with Flavour breaks into three parts —
            the content, the method, and what lands in your library at the end
            of the month. The same three parts whether it&apos;s one shoot or
            the full standing series.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-rule pt-16 md:grid-cols-3 md:gap-10">
          {bands.map((band, index) => (
            <article
              key={band.label}
              className="rise-in flex flex-col"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <p className="text-xs uppercase tracking-[0.12em] text-accent">
                {band.label}
              </p>

              <h3 className="mt-3 font-display text-display-md italic text-ink">
                {band.title}
              </h3>

              <ul className="mt-6 flex flex-col gap-3 border-t border-rule pt-6">
                {band.items.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[auto_1fr] gap-3 text-sm leading-relaxed text-ink"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.6em] h-px w-3 bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
