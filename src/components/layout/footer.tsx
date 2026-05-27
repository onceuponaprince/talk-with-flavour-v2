import { FULL_NAV_LINKS } from "@/config/site-nav";

const CONTACT_EMAIL = "hello@talkwithflavour.com";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-rule px-6 pb-10 pt-20 md:px-12 md:pt-32">
      <div className="mx-auto max-w-content-wide">
        <h2 className="font-display text-[clamp(3rem,2rem+5vw,6.5rem)] italic leading-[0.95] text-ink">
          Talk
          <em className="not-italic text-accent">with</em>
          Flavour.
        </h2>

        <p className="mt-6 max-w-[460px] font-display text-xl italic text-ink-muted">
          Founder-led storytelling for rooms worth filming.
        </p>

        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-rule pt-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-accent">
              Method
            </p>
            <p className="mt-4 max-w-[360px] text-sm leading-relaxed text-ink-muted">
              Small crew, silent kit, scheduled around service. One clean piece
              of work per shoot, cut within ten working days.
            </p>
          </div>

          <nav aria-label="Site sections">
            <p className="text-[11px] uppercase tracking-[0.15em] text-accent">
              Navigate
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {FULL_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-muted underline-offset-4 transition-colors duration-[180ms] ease-editorial hover:text-ink hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-accent">
              Contact
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 block font-display text-lg italic text-ink underline-offset-4 transition-colors duration-[180ms] ease-editorial hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-4 text-sm text-ink-muted">
              Replies within 24 hours.
            </p>
            <a
              href="#book"
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-accent underline-offset-4 hover:underline"
            >
              Or book a call directly
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-rule pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs uppercase tracking-[0.08em] text-ink-muted/70">
            &copy; {year} Talk with Flavour
          </p>
          <p className="text-xs uppercase tracking-[0.08em] text-ink-muted/70">
            London — Since 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
