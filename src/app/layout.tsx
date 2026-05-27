import type { Metadata } from "next";
import { instrumentSerif } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Talk with Flavour — Cinematic video for restaurants",
    template: "%s · Talk with Flavour",
  },
  description:
    "Cinematic video production for restaurants and hospitality operators who take themselves seriously. Work that brings people to the table.",
  metadataBase: new URL("https://talkwithflavour.com"),
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Talk with Flavour",
    description:
      "Cinematic video production for restaurants and hospitality operators.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("tf-theme");
    var prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    var isLight = stored === "light" || (!stored && prefersLight);
    if (isLight) document.documentElement.classList.add("light");
  } catch (e) {}
})();
`.trim();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(instrumentSerif.variable)}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700,800,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-ink font-body antialiased">{children}</body>
    </html>
  );
}
