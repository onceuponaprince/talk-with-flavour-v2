import { SectionLabel } from "@/components/ui/section-label";
import { LinkButton } from "@/components/ui/button";

interface Pillar {
  tag: string;
  title: string;
  body: string;
}

const pillars: Pillar[] = [
  {
    tag: "Founder interviews",
    title: "The voice that built the room",
    body: "Sit-down conversations with the people who opened the doors. Not promotional — editorial. Why this cuisine, why this room, why this neighbourhood. The story your guests feel but never hear.",
  },
  {
    tag: "Kitchen & process",
    title: "The craft, shot at working pace",
    body: "Prep, pass, plating — captured without choreography. No fake steam, no food stylist. The room's own tempo, edited to read as the method it actually is.",
  },
  {
    tag: "Social-first edits",
    title: "Cut for the feeds that move covers",
    body: "Every episode reshaped for Reels, TikTok, Shorts. Vertical-native, sound-designed, captioned for silent-scroll. The series runs long-form; the cut-downs do the reach.",
  },
];

export default function BehindTheCounter() {
  return (
    <section
      id="behind-the-counter"
      className="relative border-b border-rule px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-content-wide">
        <SectionLabel num="02">The Series</SectionLabel>

        <div className="mb-20 grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <h2
              className="rise-in font-display text-display-lg italic text-ink"
              style={{ animationDelay: "0.1s" }}
            >
              Behind
              <br />
              <em className="not-italic text-accent">the Counter.</em>
            </h2>

            <p
              className="rise-in mt-8 max-w-[460px] text-base leading-relaxed text-ink-muted md:text-lg"
              style={{ animationDelay: "0.2s" }}
            >
              A founder-led content series capturing the people, process, and
              story behind hospitality brands. One episode per room. Every room
              worth the time.
            </p>
          </div>

          <div
            className="rise-in flex flex-col gap-6 self-end"
            style={{ animationDelay: "0.3s" }}
          >
            <p className="max-w-[420px] text-sm leading-relaxed text-ink-muted">
              The series is the shape of the platform. Every shoot Talk with
              Flavour runs belongs in it — which is why the work doesn&apos;t
              read as advertising. It reads as the record.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <LinkButton href="#work" intent="muted">
                Watch recent episodes →
              </LinkButton>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-rule pt-16 md:grid-cols-3 md:gap-8">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="rise-in flex flex-col"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <span className="font-display text-xl italic text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="mt-5 text-xs uppercase tracking-[0.12em] text-accent">
                {pillar.tag}
              </p>

              <h3 className="mt-3 font-display text-display-md italic text-ink">
                {pillar.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
