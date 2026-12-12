import { ArrowUpRight, CalendarDays, GlassWater, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import lifestyle from "@/assets/urirose-kitchen-lifestyle.png";
import pouch from "@/assets/urirose-dmannose-pouch-cutout-v2.webp";
import logo from "@/assets/uri-rose-logo.png";

export const powderGuaranteeDays = 180;
export type GuaranteeDesign = "routine" | "pillars" | "pledge";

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

const labels: Record<GuaranteeDesign, string> = {
  routine: "Option 1 · The 6-Month Routine",
  pillars: "Option 2 · Three-Pillar Guarantee",
  pledge: "Option 3 · Editorial Pledge",
};

const promise = "Try it risk-free for 180 days, love it or get your money back.";

export default function PowderGuarantee({ design }: { design: GuaranteeDesign }) {
  return <section id={`powder-guarantee-${design}`} aria-labelledby={`guarantee-title-${design}`} className={`powder-benefits-options border-y border-border px-6 py-16 md:px-10 md:py-24 ${design === "routine" ? "bg-surface-alt" : "bg-card"}`}>
    <div className="mx-auto max-w-[1100px]">
      <p className="mb-10 text-center text-sm font-semibold text-primary">{labels[design]}</p>
      {design === "routine" && <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="text-center">
          <Seal />
          <p className="mt-8 text-sm font-semibold text-primary">PEACE OF MIND PROMISE</p>
          <h2 id={`guarantee-title-${design}`} className="mt-3 text-[32px] font-semibold leading-tight md:text-[44px]">180-Day<br />Money-Back Guarantee</h2>
          <p className="mx-auto mt-5 max-w-md text-lg leading-7">{promise}</p>
          <div className="mt-7"><ChoosePackage /></div>
        </div>
        <img src={lifestyle} alt="Woman holding UriRose D-Mannose Powder in her kitchen" loading="lazy" className="aspect-[4/5] w-full rounded-lg object-cover" />
      </div>}
      {design === "pillars" && <>
        <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto flex h-[340px] w-full max-w-[360px] items-center justify-center rounded-lg bg-surface-alt">
            <img src={pouch} alt="UriRose D-Mannose Powder pouch" loading="lazy" className="h-[290px] w-[230px] object-contain" />
            <span className="absolute bottom-5 right-5 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground"><span className="text-3xl font-semibold">180</span><span className="text-xs">DAYS</span><ShieldCheck size={18} aria-hidden="true" className="mt-1" /></span>
          </div>
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-primary">YOUR PURCHASE, PROTECTED</p>
            <h2 id={`guarantee-title-${design}`} className="mt-3 text-[32px] font-semibold leading-tight md:text-[44px]">6 Full Months.<br />180-Day Money-Back Promise.</h2>
            <p className="mt-5 text-lg leading-7">{promise}</p>
            <div className="mt-7"><ChoosePackage /></div>
          </div>
        </div>
        <div className="mt-12 grid gap-8 border-t border-border pt-9 md:grid-cols-3">
          {[{ Icon: CalendarDays, title: "180 days", text: "Six full months to try UriRose." }, { Icon: GlassWater, title: "Your daily routine", text: "One scoop stirred into water." }, { Icon: ShieldCheck, title: "Money-back guarantee", text: "Love it or get your money back." }].map(({ Icon, title, text }) => <div key={title} className="flex items-start gap-4"><Icon aria-hidden="true" size={28} strokeWidth={1.5} className="shrink-0 text-primary" /><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 text-base leading-6">{text}</p></div></div>)}
        </div>
      </>}
      {design === "pledge" && <div className="border border-primary/30 bg-background p-7 md:p-14">
        <div className="grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
          <div className="text-center md:border-r md:border-primary/20 md:pr-12">
            <ShieldCheck aria-hidden="true" size={36} strokeWidth={1.2} className="mx-auto text-primary" />
            <span className="powder-benefits-display mt-3 block text-[100px] font-medium leading-none text-primary md:text-[120px]">180</span>
            <p className="mt-3 text-lg font-semibold">Days of reassurance</p>
            <p className="mt-2 text-sm">THE URIROSE PROMISE</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-primary">OUR PLEDGE TO YOU</p>
            <h2 id={`guarantee-title-${design}`} className="mt-4 text-[32px] font-medium leading-tight md:text-[44px]">Your peace of mind<br />comes first.</h2>
            <p className="mt-6 text-xl leading-8">{promise}</p>
            <p className="mt-4 text-base font-semibold">180-Day Money-Back Guarantee</p>
            <img src={logo} alt="UriRose" className="mt-7 h-10 w-auto" />
            <div className="mt-8"><ChoosePackage /></div>
          </div>
        </div>
      </div>}
    </div>
  </section>;
}