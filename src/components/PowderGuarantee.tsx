import { Button } from "@/components/ui/button";
import lifestyle from "@/assets/urirose-kitchen-lifestyle.png";

export const powderGuaranteeDays = 180;

export default function PowderGuarantee() {
  return <section id="powder-guarantee" aria-labelledby="guarantee-title" className="powder-benefits-options border-y border-border bg-card px-6 py-16 md:px-10 md:py-24">
    <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-2 md:gap-12">
      <div className="min-w-0 text-left">
        <p className="text-2xl font-semibold leading-tight text-primary md:text-3xl">Get Your Limited Time Offer!</p>
        <h2 id="guarantee-title" className="mt-3 text-[32px] font-semibold leading-tight md:text-[44px]">6 Full Months.<br />180-Day Money-Back Promise.</h2>
        <p className="mt-5 text-lg leading-7">Try it risk-free for {powderGuaranteeDays} days, love it or get your money back.</p>
        <Button
          className="mt-7 h-auto min-h-14 w-full whitespace-normal rounded-[6px] px-4 py-4 text-base font-semibold leading-relaxed md:text-lg"
          onClick={() => document.getElementById("packages")?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            block: "start",
          })}
        >BUY NOW AND SAVE UP TO 60%</Button>
      </div>
      <img src={lifestyle} alt="Woman holding UriRose D-Mannose Powder in her kitchen" loading="lazy" className="block h-auto w-full rounded-lg" />
    </div>
  </section>;
}
