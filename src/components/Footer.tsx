import Image from "next/image";
import { Phone } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { BrandText } from "./BrandText";

/** Same structure and colors as the IV Keta Therapy page footer. */
export function Footer() {
  return (
    <footer className="bg-bt-ink pb-28 text-center text-bt-lavender md:pb-8 lg:text-left">
      <div
        className="h-1 bg-[linear-gradient(90deg,transparent,#99afbd_20%,#c5d3db_50%,#99afbd_80%,transparent)]"
        aria-hidden
      />
      <div className="wrap">
        <div className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12">
          <div className="flex flex-col items-center lg:items-start">
            <Image
              src={site.logo}
              alt="Clinic logo"
              width={84}
              height={84}
              unoptimized
              className="h-[72px] w-[72px] sm:h-[84px] sm:w-[84px]"
            />
            <BrandText as="p" className="mt-4 max-w-sm">
              {copy.footer.tagline}
            </BrandText>
          </div>
          <div>
            <p className="font-heading text-xl text-white">{copy.footer.ctaText}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href="#qualify" className="btn bg-[#b5c7d1] text-bt-ink hover:bg-white">
                {copy.ctas.qualify}
              </a>
              <a
                href={site.phoneHref}
                className="btn border-[1.5px] border-white/40 text-white hover:border-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {site.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="small rounded-brand border border-white/10 bg-black/20 p-5 sm:p-6">
          <p className="font-semibold text-white">{copy.footer.crisis}</p>
          <h2 className="mt-4 !font-sans !text-base !tracking-normal !text-white">
            {copy.safety.headline}
          </h2>
          {copy.safety.paragraphs.map((p) => (
            <BrandText key={p} as="p" className="mt-2">
              {p}
            </BrandText>
          ))}
          <a
            href={site.labelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block py-2.5 font-semibold text-white underline underline-offset-2"
          >
            {copy.safety.labelLink}
          </a>
          <p>{copy.footer.disclaimer}</p>
        </div>

        <div className="small mt-8 flex flex-col items-center gap-1 border-t border-white/10 pt-5 lg:flex-row lg:justify-between">
          <p>
            © {new Date().getFullYear()} Greenville, SC. {copy.footer.rights}
          </p>
          <a href={site.website} className="py-2.5 hover:text-white hover:underline">
            Main website
          </a>
        </div>
      </div>
    </footer>
  );
}
