import { SectionLabel } from "@/components/ui/section-label";
import { LinkButton } from "@/components/ui/button";

const CONTACT_EMAIL = "hello@talkwithflavour.com";
const BOOKING_URL = `mailto:${CONTACT_EMAIL}?subject=Talk%20with%20Flavour%20discovery%20call`;

const expectations = [
  "Thirty minutes, video or phone — whichever's easier.",
  "The call walks through your room's positioning and the body of work you already have.",
  "You leave with a written brief recap — useful whether the work continues or not.",
];

export default function Booking() {
  return (
    <section
      id="book"
      className="relative border-b border-rule px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-content-wide">
        <SectionLabel num="07">Book A Conversation</SectionLabel>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16">
          <div className="rise-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-display text-display-lg italic text-ink">
              Tell me about
              <br />
              <em className="not-italic text-accent">your room.</em>
            </h2>

            <p className="mt-6 max-w-[460px] text-base leading-relaxed text-ink-muted">
              Thirty minutes on the rhythm of your service, the body of work
              already on hand, and the shape of the piece that would earn its
              place in the room. If Talk with Flavour is the right fit for the
              room, both sides will know by the end of the call.
            </p>

            <ul className="mt-10 flex flex-col gap-4 border-t border-rule pt-8">
              {expectations.map((line) => (
                <li
                  key={line}
                  className="grid grid-cols-[auto_1fr] gap-3 text-sm text-ink"
                >
                  <span
                    aria-hidden
                    className="mt-[0.6em] h-px w-3 bg-accent"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <p className="mt-10 font-display text-xl italic text-ink">
              No pitch deck, no pricing PDF. Just the conversation.
            </p>
          </div>

          <div
            className="rise-in flex min-h-[420px] flex-col justify-between border border-rule bg-surface-raised/35 p-8 md:p-10"
            style={{ animationDelay: "0.22s" }}
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-accent">
                Start here
              </p>
              <h3 className="mt-4 font-display text-display-md italic text-ink">
                Send the shape of the room.
              </h3>
              <p className="mt-5 max-w-[420px] text-sm leading-relaxed text-ink-muted">
                The embedded calendar is disabled until the published booking
                link is confirmed. Email the room, preferred dates, and the
                story you already know is there.
              </p>
            </div>

            <div className="mt-10 flex flex-col items-start gap-4">
              <LinkButton href={BOOKING_URL} intent="primary" shadow="neo">
                Email to book
              </LinkButton>
              <p className="text-xs uppercase tracking-[0.1em] text-ink-muted/70">
                {CONTACT_EMAIL}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
