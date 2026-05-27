import Image from "next/image";
import { LinkButton } from "@/components/ui/button";

const BOOKING_URL =
  "mailto:hello@talkwithflavour.com?subject=Talk%20with%20Flavour%20discovery%20call";
const HERO_POSTER_SRC = "/scroll-minimap-demo/img7.jpg";

const heroStats = [
  { value: "20+", label: "Restaurants filmed" },
  { value: "18+", label: "Founder stories" },
  { value: "40k+", label: "Views · top episode" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-gradient relative min-h-screen overflow-hidden border-b border-rule"
    >
      <Image
        src={HERO_POSTER_SRC}
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />

      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-content-wide grid-rows-[1fr_auto] gap-16 px-6 pt-40 pb-20 md:px-12 md:pt-48">
        <div className="max-w-[900px]">
          <p
            className="rise-in mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-accent"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="block h-px w-6 bg-accent" />
            Founder-Led Storytelling · Hospitality
          </p>

          <h1
            className="rise-in mb-8 font-display text-hero italic text-ink"
            style={{ animationDelay: "0.18s" }}
          >
            Bringing people
            <br />
            to the table through
            <br />
            founder-led storytelling.
          </h1>

          <p
            className="rise-in mb-10 max-w-[560px] text-base leading-relaxed text-ink-muted md:text-lg"
            style={{ animationDelay: "0.28s" }}
          >
            Talk with Flavour captures the story behind your room — and gets
            people through the door.
          </p>

          <div
            className="rise-in flex flex-col items-start gap-6 sm:flex-row sm:items-center"
            style={{ animationDelay: "0.38s" }}
          >
            <LinkButton href={BOOKING_URL} intent="primary" shadow="neo">
              Book a conversation
            </LinkButton>
            <LinkButton href="#behind-the-counter" intent="muted">
              Watch Behind the Counter →
            </LinkButton>
          </div>
        </div>

        <div
          className="rise-in flex flex-wrap items-center gap-8 border-t border-rule pt-6 md:gap-12"
          style={{ animationDelay: "0.55s" }}
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display text-2xl italic text-ink md:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-[0.1em] text-ink-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
