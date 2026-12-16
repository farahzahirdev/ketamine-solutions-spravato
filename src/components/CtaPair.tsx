import { Phone } from "lucide-react";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

export function CtaPair({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start ${className}`}>
      <a href="#qualify" className="btn-solid">
        {copy.ctas.qualify}
      </a>
      <a href={site.phoneHref} className="btn-line">
        <Phone className="h-4 w-4" aria-hidden />
        {copy.ctas.call} {site.phone}
      </a>
    </div>
  );
}
