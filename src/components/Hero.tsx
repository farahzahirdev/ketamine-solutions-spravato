import Image from "next/image";
import { Check } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { BrandText } from "./BrandText";
import { CtaPair } from "./CtaPair";

/** Phones: photo sits behind the copy under a light wash, as on the IV page. Tablet: photo below the copy. Desktop: photo fills the section. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="hero relative -mt-[5.25rem] overflow-hidden bg-[#d5d8e2] pt-[5.25rem]">
      <div className="wrap relative z-10 text-center lg:text-left phonewide:text-left pb-10 pt-8 sm:pt-12 md:pb-2 lg:flex lg:min-h-[min(max(42rem,36vw),calc(100vh-5.25rem))] lg:flex-col lg:justify-center lg:py-16 phonewide:pb-5 phonewide:pt-3">
        <div className="lg:max-w-[26rem] xl:max-w-[35rem] phonewide:max-w-[48%]">
          <p className="font-medium text-bt-ink phonewide:hidden">{copy.hero.tagline}</p>
          <h1
            id="hero-heading"
            className="mt-2 text-[min(9.2vw,3.5rem)] leading-[1.08] lg:text-[2.625rem] xl:text-[3.5rem] phonewide:mt-1 phonewide:text-[1.75rem]"
          >
            <BrandText>{copy.hero.headline}</BrandText>
          </h1>
          <p className="lead mx-auto mt-4 max-w-xl text-bt-ink lg:mx-0 phonewide:mx-0 phonewide:mt-2 phonewide:text-base phonewide:leading-snug">{copy.hero.body}</p>
          <CtaPair className="mt-6 phonewide:mt-3 phonewide:justify-start" />
          <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 font-medium text-bt-ink lg:justify-start phonewide:justify-start">
            {copy.hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="hero-photo absolute inset-0 md:relative md:inset-auto md:-mt-4 md:h-96 lg:absolute lg:inset-0 lg:mt-0 lg:h-auto phonewide:absolute phonewide:inset-0 phonewide:mt-0 phonewide:h-auto">
        <Image
          src={site.images.hero}
          alt=""
          fill
          priority
          quality={92}
          sizes="(max-width: 1023px) 180vw, 100vw"
          className="object-cover object-[80%_10%] md:object-[78%_60%] lg:object-[60%_0%] phonewide:object-[60%_0%]"
        />
      </div>
    </section>
  );
}
