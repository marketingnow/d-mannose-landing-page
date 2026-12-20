import { Check, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import pouchPhoto from "@/assets/urirose-dmannose-pouch-cutout-v2.webp";

export default function ComparisonAlternate({ features, pouchUrl = pouchPhoto, overlapPouch = false, imageAlt = "UriRose D-Mannose pouch", canadian = false }: { features: string[]; pouchUrl?: string; overlapPouch?: boolean; imageAlt?: string; canadian?: boolean }) {
  return (
    <section id="compare" aria-labelledby="compare-alternate-title" className="pdp-v4-comparison-alternate scroll-mt-20 bg-background text-primary pt-8 pb-16 md:pt-10 md:pb-20">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-10 items-center">
        <div className="text-center">
          <h2 id="compare-alternate-title" className="text-[34px] sm:text-[44px] lg:text-[46px] leading-[1.08] font-bold uppercase tracking-normal">
            Why choose<br />D-Mannose<br />for daily {canadian ? "defence" : "defense"}
          </h2>
          <Button asChild variant="secondary" className={`mt-8 h-auto min-h-14 w-full max-w-[360px] whitespace-normal ${canadian ? "rounded-[12px]" : "rounded-full"} border-[3px] border-foreground px-5 py-3 text-[20px] font-bold shadow-[var(--shadow-comparison-cta)]`}>
            <a href="#packages">TRY US RISK FREE</a>
          </Button>
          <p className="mt-5 flex items-center justify-center gap-2 text-[15px] font-semibold">
            <ShieldCheck className="h-5 w-5 shrink-0" />180-Day Money-Back Guarantee
          </p>
        </div>
        <div role="table" aria-label="Alternate D-Mannose comparison" className="relative mt-28 grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.85fr)] rounded-lg border-[3px] border-foreground bg-card text-card-foreground">
          <div role="row" className="contents">
            <div role="columnheader" className="px-3 sm:px-4 py-6 flex items-center text-[16px] sm:text-[20px] font-bold uppercase">Feature</div>
            <div role="columnheader" className="relative z-10 flex flex-col items-center justify-center gap-2 bg-primary text-primary-foreground border-x-[3px] border-foreground px-2 py-4 before:absolute before:-top-6 before:-left-[3px] before:-right-[3px] before:h-6 before:rounded-t-lg before:border-[3px] before:border-b-0 before:border-foreground before:bg-primary">
              <img src={pouchUrl} alt={imageAlt} width={overlapPouch ? 120 : canadian ? 96 : 80} height={overlapPouch ? 144 : canadian ? 112 : 96} loading="lazy" className={`absolute z-10 left-1/2 -translate-x-1/2 object-contain ${overlapPouch ? "top-[-24px] -translate-y-1/2 h-36 w-[120px] max-w-[90%]" : canadian ? "bottom-full mb-1 h-28 w-24" : "bottom-full mb-1 h-24 w-20"}`} />
              <span className={`text-[14px] sm:text-[18px] leading-tight font-bold text-center ${overlapPouch ? "mt-10" : ""}`}>D-MANNOSE</span>
            </div>
            <div role="columnheader" className="flex items-center justify-center px-2 py-6 text-[16px] sm:text-[20px] font-bold uppercase text-center">Others</div>
          </div>
          {features.map((feature, index) => (
            <div role="row" className="contents" key={feature}>
              <div role="rowheader" className="border-t border-border px-3 sm:px-4 py-3 text-[16px] sm:text-[18px] font-semibold leading-snug text-primary flex items-center">{feature}</div>
              <div role="cell" className={`relative z-10 flex items-center justify-center gap-2 bg-primary text-primary-foreground border-t border-t-border border-x-[3px] border-x-foreground px-2 py-3 ${index === features.length - 1 ? "after:absolute after:-bottom-6 after:-left-[3px] after:-right-[3px] after:h-6 after:rounded-b-lg after:border-[3px] after:border-t-0 after:border-foreground after:bg-primary" : ""}`}>
                <Check aria-hidden="true" className="h-5 w-5 shrink-0" strokeWidth={3} /><span className="text-[16px] sm:text-[18px]">Yes</span>
              </div>
              <div role="cell" className="border-t border-border flex items-center justify-center gap-2 px-2 py-3">
                <X aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" strokeWidth={3} /><span className="text-[16px] sm:text-[18px]">No</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}