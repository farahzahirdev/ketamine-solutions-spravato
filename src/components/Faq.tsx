"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { copy } from "@/content/copy";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section">
      <div className="wrap grid gap-5 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
        <h2 id="faq-heading" className="text-center lg:text-left">{copy.faq.headline}</h2>
        <div className="divide-y divide-bt-line border-y border-bt-line">
          {copy.faq.items.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q}>
                <h3 className="!font-sans !tracking-normal">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 lead py-4 text-left font-semibold"
                  >
                    {item.q}
                    <Plus
                      className={`faq-plus h-5 w-5 shrink-0 transition-transform duration-[450ms] ease-brand ${open ? "rotate-45" : ""}`}
                      aria-hidden
                    />
                  </button>
                </h3>
                <div id={`faq-${i}`} className={`expand ${open ? "is-open" : ""}`}>
                  <div>
                    <p className="pb-5 pr-9">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
