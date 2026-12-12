import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const powderGuaranteeDays = 180;

function ChoosePackage() {
  return <Button className="h-auto min-h-14 whitespace-normal px-6 py-4 text-base font-semibold" onClick={() => {
    document.getElementById("packages")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }}>Choose Your Risk-Free Package <ArrowUpRight aria-hidden="true" /></Button>;
}

function Seal() {
  return <div className="mx-auto flex h-44 w-44 shrink-0 flex-col items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground ring-1 ring-primary ring-offset-4 ring-offset-surface-alt">
    <ShieldCheck size={26} strokeWidth={1.4} aria-hidden="true" />
    <span className="powder-benefits-display mt-1 text-[56px] font-semibold leading-none">{powderGuaranteeDays}</span>
    <span className="mt-1 text-sm font-semibold">DAYS</span>
    <span className="mt-2 text-[11px] font-medium">MONEY-BACK GUARANTEE</span>
  </div>;
}

const promise = "Try it risk-free for 180 days, love it or get your money back.";

export default function PowderGuarantee() {
  return <section id="powder-guarantee" aria-labelledby="guarantee-title" className="powder-benefits-options border-y border-border bg-surface-alt px-6 py-16 md:px-10 md:py-24">
    <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
      <div className="text-center"><Seal /></div>
      <div className="text-center md:text-left">
        <p className="text-sm font-semibold text-primary">YOUR PURCHASE, PROTECTED</p>
        <h2 id="guarantee-title" className="mt-3 text-[32px] font-semibold leading-tight md:text-[44px]">6 Full Months.<br />180-Day Money-Back Promise.</h2>
        <p className="mt-5 text-lg leading-7">{promise}</p>
        <div className="mt-7"><ChoosePackage /></div>
      </div>
    </div>
  </section>;
}
