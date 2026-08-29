import React from "react";
import { XtremeLogo } from "@/components/XtremeLogo";

export default function Header() {
  return (
    <header className="-mb-28 flex justify-center py-6">
      <a href="#" aria-label="Xtreme home" className="z-10">
        <XtremeLogo className="h-10 cursor-pointer text-xtreme-paper md:h-12" />
      </a>
    </header>
  );
}
