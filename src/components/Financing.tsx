import { WalletCards } from "lucide-react";
import { copy } from "@/content/copy";
import { CtaPair } from "./CtaPair";

export function Financing() {
  return (
    <section id="financing" aria-labelledby="financing-heading" className="section bg-bt-sand">
      <div className="wrap text-center">
        <span className="inline-flex rounded-brand bg-white p-3 text-bt-accent-ink">
          <WalletCards className="h-6 w-6" aria-hidden />
        </span>
        <h2 id="financing-heading" className="mt-4">
          {copy.financing.headline}
        </h2>
        <p className="lead mx-auto mt-3 max-w-2xl">{copy.financing.body}</p>
        <CtaPair className="mt-6 lg:!justify-center" />
      </div>
    </section>
  );
}
