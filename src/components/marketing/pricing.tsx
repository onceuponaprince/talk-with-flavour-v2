import { SectionLabel } from "@/components/ui/section-label";

interface Package {
  name: string;
  cadence: string;
  price: string;
  differentiator: string;
  body: string;
}

const packages: Package[] = [
  {
    name: "The Reel",
    cadence: "One shoot · one-off",
    price: "From £350",
    differentiator: "One hero film · three social cut-downs",
    body: "The standalone shape. A launch, a menu change, a first collaboration — one clean piece of work with enough cut-downs to keep feeds fed for a month.",
  },
  {
    name: "The Series",
    cadence: "Three shoots · one quarter",
    price: "From £600",
    differentiator: "Three hero reels · nine cut-downs",
    body: "The room in different moods. A seasonal menu, a new chef, a residency — three chapters of the same story, edited to compound across the quarter.",
  },
  {
    name: "The Standing Crew",
    cadence: "Monthly · open brief",
    price: "From £1,000 / mo",
    differentiator: "Monthly shoot · rolling cut-downs · first-call priority",
    body: "For rooms that want the camera on their side all year. Talk with Flavour turns up for what matters — a new dish, a press visit, a one-night residency — and the edit meets the moment without a re-brief.",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative border-b border-rule px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-content-wide">
        <SectionLabel num="06">Pricing</SectionLabel>

        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <h2
            className="rise-in font-display text-display-lg italic text-ink"
            style={{ animationDelay: "0.1s" }}
          >
            Three shapes of
            <br />
            <em className="not-italic text-accent">the same relationship.</em>
          </h2>

          <p
            className="rise-in max-w-[440px] self-end text-sm leading-relaxed text-ink-muted"
            style={{ animationDelay: "0.2s" }}
          >
            A room either earns one clean piece of work, or it earns the rhythm
            that comes from showing up. The packages below map to both. Figures
            are &ldquo;from&rdquo; — final quotes land at the walkthrough, shaped
            around your brief and room.
          </p>
        </div>

        <div
          className="rise-in border-t border-rule"
          style={{ animationDelay: "0.32s" }}
        >
          {packages.map((pkg) => (
            <article
              key={pkg.name}
              className="group grid grid-cols-1 gap-6 border-b border-rule py-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.6fr)_minmax(0,0.8fr)] md:gap-10"
            >
              <div>
                <h3 className="font-display text-display-md italic text-ink">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.12em] text-accent">
                  {pkg.cadence}
                </p>
              </div>

              <div>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {pkg.body}
                </p>
                <p className="mt-5 border-t border-rule pt-5 text-sm text-ink">
                  {pkg.differentiator}
                </p>
              </div>

              <div className="md:text-right">
                <p className="font-display text-2xl italic text-ink md:text-3xl">
                  {pkg.price}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-ink-muted/70">
                  Confirmed at walkthrough
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 max-w-[560px] text-sm leading-relaxed text-ink-muted">
          The Reel is a first step. Most rooms graduate to The Series by the
          second quarter — not because of a sell-up, but because one shoot a
          season is the cadence that actually moves the dial.
        </p>
      </div>
    </section>
  );
}
