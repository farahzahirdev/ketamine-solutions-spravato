import Image from "next/image";
import { Check } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

export function Fit() {
  return (
    <section aria-labelledby="fit-heading" className="section">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <h2 id="fit-heading">{copy.fit.headline}</h2>
          <p className="lead mt-3">{copy.fit.body}</p>
          <ul className="mx-auto mt-5 w-fit space-y-3 text-left lg:mx-0">
            {copy.fit.points.map((point) => (
              <li key={point} className="flex gap-3 text-bt-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#b4c7cd]">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <p className="small mt-6">{copy.fit.note}</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-brand lg:aspect-square">
          <Image
            src={site.images.treatmentRoom}
            alt="Treatment room with recliners at the Greenville clinic"
            fill
            quality={92}
            sizes="(max-width: 1023px) 100vw, 640px"
            className="object-cover object-[50%_55%]"
          />
        </div>
      </div>
    </section>
  );
}
