"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

/** Phones only: appears once the hero CTAs scroll away, hides while the form is on screen. */
export function MobileCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("qualify");
    const update = () => {
      const box = form?.getBoundingClientRect();
      const formOnScreen = !!box && box.top < window.innerHeight * 0.8 && box.bottom > 0;
      setVisible(window.scrollY > 520 && !formOnScreen);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-bt-line bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <a href="#qualify" className="btn-solid flex-1 !px-4">
        {copy.ctas.qualify}
      </a>
      <a href={site.phoneHref} className="btn-line !px-4" aria-label={`Call ${site.phone}`}>
        <Phone className="h-5 w-5" aria-hidden />
      </a>
    </div>
  );
}
