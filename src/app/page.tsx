import SiteChrome from "@/components/layout/site-chrome";
import Hero from "@/components/marketing/hero";
import BrandMarquee from "@/components/marketing/brand-marquee";
import BehindTheCounter from "@/components/marketing/behind-the-counter";
import Logistics from "@/components/marketing/logistics";
import CaseStudies from "@/components/marketing/case-studies";
import WhatYouGet from "@/components/marketing/what-you-get";
import Pricing from "@/components/marketing/pricing";
import Booking from "@/components/marketing/booking";

export default function HomePage() {
  return (
    <SiteChrome>
      <main>
        <Hero />
        <BrandMarquee />
        <BehindTheCounter />
        <Logistics />
        <CaseStudies />
        <WhatYouGet />
        <Pricing />
        <Booking />
      </main>
    </SiteChrome>
  );
}
