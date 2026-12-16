import Image from "next/image";
import { Phone } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

/**
 * Floating bar: inset from the page edges, with the hero showing around it.
 * Equal side columns keep the links in the true center of the bar.
 */
export function Header() {
  return (
    <header className="pointer-events-none sticky top-0 z-50 px-4 pt-3 sm:px-8">
      <div className="pointer-events-auto mx-auto grid h-[4.5rem] max-w-[80rem] grid-cols-[1fr_auto] items-center gap-3 rounded-full bg-[#b5c7d1] px-3 shadow-[0_6px_24px_rgba(35,43,43,0.14)] lg:grid-cols-[1fr_auto_1fr]">
        <a href="#main-content" aria-label="Back to top" className="ml-1 justify-self-start sm:ml-3">
          <Image
            src={site.logo}
            alt="Clinic logo"
            width={64}
            height={64}
            priority
            unoptimized
            className="h-[60px] w-[60px] sm:h-16 sm:w-16"
          />
        </a>
        <nav aria-label="Main" className="hidden gap-5 lg:flex">
          {copy.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-2.5 font-medium text-bt-ink underline-offset-4 hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 justify-self-end">
          {/* Number shows where there is room; icon only on phones and small laptops */}
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="btn-line !min-h-[2.75rem] w-11 !px-0 sm:w-auto sm:!px-5 lg:w-11 lg:!px-0 xl:w-auto xl:!px-5"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            <span className="hidden sm:inline lg:hidden xl:inline">{site.phone}</span>
          </a>
          <a
            href="#qualify"
            className="btn-solid !min-h-[2.75rem] !px-4 !text-sm sm:!px-5 sm:!text-base"
          >
            <span className="[@media(min-width:375px)]:hidden">{copy.ctas.qualifyShort}</span>
            <span className="hidden [@media(min-width:375px)]:inline">{copy.ctas.qualify}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
