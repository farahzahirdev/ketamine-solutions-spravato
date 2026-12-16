import { Star } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="section bg-bt-ink">
      <div className="wrap text-center lg:text-left">
        <h2 id="reviews-heading" className="!text-white">
          {copy.reviews.headline}
        </h2>
        <ul className="swipe mt-6 lg:mt-8">
          {copy.reviews.items.map((quote) => (
            <li key={quote}>
              <div className="flex justify-center gap-1 lg:justify-start" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#b4c7cd] text-[#b4c7cd]" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-3 text-white">“{quote}”</blockquote>
            </li>
          ))}
        </ul>
        <a
          href={site.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block py-2 font-semibold text-[#b4c7cd] underline underline-offset-4 hover:text-white"
        >
          {copy.reviews.cta}
        </a>
      </div>
    </section>
  );
}
