export type SiteSection = {
  id: string;
  label: string;
  number: string;
};

/** Right-rail minimap + scroll-spy (includes hero). */
export const SITE_SECTIONS: SiteSection[] = [
  { id: "hero", label: "Home", number: "01" },
  { id: "behind-the-counter", label: "Series", number: "02" },
  { id: "logistics", label: "On service", number: "03" },
  { id: "work", label: "Work", number: "04" },
  { id: "what-you-get", label: "Deliverables", number: "05" },
  { id: "pricing", label: "Pricing", number: "06" },
  { id: "book", label: "Book", number: "07" },
];

export const SECTION_IDS = SITE_SECTIONS.map((s) => s.id);

/** Compact links in the header pill (desktop). */
export const HEADER_NAV_LINKS = [
  { label: "Series", href: "#behind-the-counter", sectionId: "behind-the-counter" },
  { label: "On service", href: "#logistics", sectionId: "logistics" },
  { label: "Work", href: "#work", sectionId: "work" },
  { label: "Pricing", href: "#pricing", sectionId: "pricing" },
] as const;

/** Full list for mobile overlay + footer. */
export const FULL_NAV_LINKS = [
  { label: "Behind the Counter", href: "#behind-the-counter" },
  { label: "On service", href: "#logistics" },
  { label: "Selected work", href: "#work" },
  { label: "What you get", href: "#what-you-get" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book a conversation", href: "#book" },
] as const;
