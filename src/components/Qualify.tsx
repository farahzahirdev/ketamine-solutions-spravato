import Image from "next/image";
import { Clock3, MapPin, Phone } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { GhlInquiryForm } from "./GhlInquiryForm";

export function Qualify() {
  return (
    <section id="qualify" aria-labelledby="qualify-heading" className="section bg-[#cbd7de]">
      <div className="wrap grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.15fr]">
        {/* Phones: heading, form, contact details. From lg: details stay in view beside the form. */}
        <div className="contents lg:sticky lg:top-28 lg:block lg:self-start">
          <div className="order-1 text-center lg:text-left">
            <h2 id="qualify-heading">{copy.qualify.headline}</h2>
            <p className="lead mt-3 text-bt-ink">{copy.qualify.body}</p>
          </div>

          <div className="order-3 text-bt-ink lg:mt-6">
            <ul className="space-y-1">
              <li>
                <a href={site.phoneHref} className="flex justify-center gap-3 py-2 font-semibold hover:underline lg:justify-start">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center gap-3 py-2 hover:underline lg:justify-start"
                >
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                  {site.addressLines.join(", ")}
                </a>
              </li>
              <li className="flex justify-center gap-3 py-2 lg:justify-start">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                {site.hours}
              </li>
            </ul>
            <div className="relative mt-6 hidden aspect-[16/10] max-w-sm overflow-hidden rounded-brand lg:block">
              <Image
                src={site.images.exterior}
                alt="Clinic entrance at 138 Milestone Way, Greenville"
                fill
                quality={92}
                sizes="600px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="order-2">
          <div className="overflow-hidden rounded-brand bg-white p-2 sm:p-4">
            <GhlInquiryForm />
          </div>
          <p className="small mt-3 text-center text-bt-ink lg:text-left">
            {copy.qualify.consent}{" "}
            <a
              href={site.privacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
