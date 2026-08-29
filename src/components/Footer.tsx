import React from "react";
import { XtremeLogo } from "./XtremeLogo";
import CircleText from "./CircleText";
import { brand } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-xtreme-ink text-xtreme-paper">
      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-4 py-14">
        <XtremeLogo className="h-12 md:h-16" />
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-xtreme-yellow">
          {brand.tagline}
        </p>
        <p className="max-w-md text-center text-xs text-xtreme-steel">
          Contains caffeine (150 mg per 250 ml). Not recommended for children,
          pregnant or breastfeeding women, or people sensitive to caffeine.
        </p>
        <p className="text-xs text-xtreme-steel">
          {brand.handle} · A concept landing page, built for a portfolio.
        </p>
        <div className="absolute right-8 top-0 size-28 origin-center -translate-y-14 md:right-24 md:size-48 md:-translate-y-28">
          <CircleText />
        </div>
      </div>
    </footer>
  );
}
