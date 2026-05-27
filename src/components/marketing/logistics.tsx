import { SectionLabel } from "@/components/ui/section-label";

const commitments = [
  {
    title: "Shot around service, never through it",
    body: "Pre-service, post-service, or between covers. If the brief calls for the pass during a seating, the work stays invisible — otherwise, your kitchen never loses a hand to a camera.",
  },
  {
    title: "Silent kit",
    body: "Mirrorless bodies, lavalier mics, available light wherever the room allows. No continuous tungsten, no rolling trolleys, no cable runs across front-of-house.",
  },
  {
    title: "Two-person crew, briefed",
    body: "Maximum headcount on site. Both crew briefed on front-of-house protocol — which doors, which lanes, how to disappear — before arrival.",
  },
  {
    title: "Walkthrough the week before",
    body: "Talk with Flavour sits down with your GM and head chef, agrees the shot list against the service schedule, and marks the no-go zones. Nothing on the day is a surprise.",
  },
  {
    title: "Cut in ten working days",
    body: "First cut within ten working days of the shoot, with one round of revisions included. Long enough to do it properly; short enough the work still has its edge.",
  },
];

export default function Logistics() {
  return (
    <section
      id="logistics"
      className="relative border-b border-rule px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-content-wide">
        <SectionLabel num="03">On Service</SectionLabel>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-24">
          <div className="rise-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-display text-display-lg italic text-ink">
              Work around service,
              <br />
              <em className="not-italic text-accent">not through it.</em>
            </h2>

            <p className="mt-6 max-w-[380px] text-base leading-relaxed text-ink-muted">
              Every plan starts with your diary. The crew that rolls in is
              small, silent, and briefed. The footage earns its place without
              costing you a cover.
            </p>

            <p className="mt-10 border-t border-rule pt-6 font-display text-xl italic text-ink">
              No line of yours ever misses a ticket on a shoot day.
            </p>
          </div>

          <ul
            className="rise-in flex flex-col divide-y divide-[color:var(--rule)] border-y border-rule"
            style={{ animationDelay: "0.25s" }}
          >
            {commitments.map((commitment, index) => (
              <li
                key={commitment.title}
                className="grid grid-cols-[auto_1fr] gap-6 py-6"
              >
                <span className="font-display text-xl italic text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-body text-sm font-bold uppercase tracking-[0.04em] text-ink">
                    {commitment.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {commitment.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
