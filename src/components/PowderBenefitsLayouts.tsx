import { CalendarCheck, GlassWater, Heart, Leaf, MapPin, ShieldCheck, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

type Benefit = { icon: LucideIcon; title: string; text: string };
type Layout = "split" | "bento" | "center" | "editorial-center";

const benefits: Benefit[] = [
  { icon: Leaf, title: "Pure & Simple", text: "2,000 mg of pure D-mannose per scoop. Nothing else added." },
  { icon: Heart, title: "Made for Women", text: "Created for women who want simple, everyday urinary tract support." },
  { icon: CalendarCheck, title: "Easy Daily Routine", text: "One scoop a day, or after intimacy, whenever it fits your life." },
  { icon: GlassWater, title: "Dissolves in Water", text: "Mild natural sweetness. No big capsules to swallow." },
  { icon: MapPin, title: "Ships From Canada", text: "No customs, duties or exchange fees. Delivered in 4 to 10 business days." },
  { icon: ShieldCheck, title: "180-Day Guarantee", text: "Not happy? Get your money back, no questions asked." },
];

const names: Record<Layout, string> = { split: "Option 1 · Split Editorial", bento: "Option 2 · Bento Cards", center: "Option 3 · Static Center", "editorial-center": "Option 1 · Centered Editorial" };
const pouchAlt = "UriRose D-Mannose Powder pouch";

function OptionLabel({ layout }: { layout: Layout }) {
  return <p className="mx-auto mb-8 w-fit rounded-full border border-border bg-card px-4 py-1 text-xs font-semibold uppercase text-muted-foreground">{names[layout]}</p>;
}

function Heading({ id, centered }: { id: string; centered?: boolean }) {
  return (
    <header className={centered ? "mx-auto max-w-3xl text-center" : ""}>
      <p className="text-sm font-semibold uppercase text-primary">Why women choose it</p>
      <h2 id={id} className="mt-3 text-[30px] md:text-[44px] leading-[1.1] font-medium [text-wrap:balance]">Simple Daily Support, One Scoop at a Time</h2>
    </header>
  );
}

function Shop({ centered, choosePackage }: { centered?: boolean; choosePackage?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${centered ? "mt-10 lg:mt-12 flex-col" : "mt-8"}`}>
      <Button asChild className={`h-auto min-h-14 px-8 py-4 text-[17px] font-semibold ${choosePackage ? "w-full max-w-[520px] rounded-[6px] leading-[1.85] tracking-wide" : "rounded-full"}`}>
        <a href="#deal" onClick={(event) => {
          const target = document.getElementById("packages");
          if (!target) return;
          event.preventDefault();
          target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
        }}>{choosePackage ? "CHOOSE YOUR PACKAGE" : "Shop D-Mannose Powder"}</a>
      </Button>
      <p className="text-sm text-muted-foreground">From $49 CAD · Free shipping on 2+ pouches</p>
    </div>
  );
}

function Split({ id, photoUrl }: { id: string; photoUrl: string }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <img src={photoUrl} alt="UriRose D-Mannose Powder with cranberries" loading="lazy" className="block aspect-square w-full rounded-2xl object-cover" />
      <div className="min-w-0">
        <Heading id={id} />
        <ol className="mt-8 grid gap-x-10 border-t border-border sm:grid-cols-2">
          {benefits.map(({ title, text }, index) => (
            <li key={title} className="flex gap-4 border-b border-border py-5">
              <span aria-hidden className="powder-benefits-display pt-0.5 text-sm font-semibold text-primary">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h3 className="text-[19px] leading-snug font-semibold">{title}</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Shop />
      </div>
    </div>
  );
}

function BentoCard({ benefit: { icon: Icon, title, text }, wide }: { benefit: Benefit; wide?: boolean }) {
  return (
    <article className={`rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-6 ${wide ? "col-span-2" : ""}`}>
      <Icon size={28} strokeWidth={1.5} aria-hidden className="text-primary" />
      <h3 className="mt-4 text-[18px] leading-snug font-semibold lg:text-[20px]">{title}</h3>
      <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">{text}</p>
    </article>
  );
}

function EditorialCenter({ id, photoUrl }: { id: string; photoUrl: string }) {
  return (
    <>
      <header className="text-center">
        <p className="text-sm font-semibold uppercase text-primary">Why women choose it</p>
        <h2 id={id} className="mt-3 whitespace-nowrap text-[12px] min-[375px]:text-[14px] sm:text-[24px] lg:text-[32px] xl:text-[40px] leading-tight font-medium">Simple Daily Support, One Scoop at a Time</h2>
      </header>
      <div className="mt-10 grid grid-cols-2 gap-x-6 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:grid-rows-3 lg:gap-x-8">
        <div className="col-span-2 mb-4 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:row-span-3 lg:mb-0 lg:self-center">
          <img src={photoUrl} alt="UriRose D-Mannose Powder with cranberries" loading="lazy" className="mx-auto block aspect-square w-full max-w-[480px] rounded-lg object-contain" />
        </div>
        {benefits.slice(0, 3).map(({ icon: Icon, title, text }, index) => (
          <article key={title} className={`min-w-0 border-b border-border py-5 text-left lg:col-start-1 ${index === 0 ? "lg:row-start-1" : index === 1 ? "lg:row-start-2" : "lg:row-start-3"}`}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary text-primary"><Icon size={24} strokeWidth={1.5} aria-hidden /></span>
            <h3 className="mt-2 text-[19px] leading-snug font-semibold lg:text-[21px]">{title}</h3>
            <p className="mt-2 text-left text-[16px] leading-relaxed text-foreground lg:text-[17px]">{text}</p>
          </article>
        ))}
        {benefits.slice(3).map(({ icon: Icon, title, text }, index) => (
          <article key={title} className={`min-w-0 border-b border-border py-5 text-left lg:col-start-3 ${index === 0 ? "lg:row-start-1" : index === 1 ? "lg:row-start-2" : "lg:row-start-3"}`}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary text-primary"><Icon size={24} strokeWidth={1.5} aria-hidden /></span>
            <h3 className="mt-2 text-[19px] leading-snug font-semibold lg:text-[21px]">{title}</h3>
            <p className="mt-2 text-left text-[16px] leading-relaxed text-foreground lg:text-[17px]">{text}</p>
          </article>
        ))}
      </div>
      <Shop centered choosePackage />
    </>
  );
}

function Bento({ id, pouchUrl }: { id: string; pouchUrl: string }) {
  const [pure, women, routine, dissolves, ships, guarantee] = benefits;
  return (
    <>
      <Heading id={id} centered />
      <div className="mt-10 grid grid-cols-2 gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-5">
        <article className="col-span-2 flex min-h-[280px] flex-col justify-between rounded-2xl bg-primary p-6 text-primary-foreground lg:row-span-2 lg:p-10">
          <pure.icon size={32} strokeWidth={1.5} aria-hidden />
          <div>
            <p className="powder-benefits-display text-[56px] leading-none font-medium lg:text-[84px]">2,000mg</p>
            <h3 className="mt-4 text-[22px] leading-snug font-semibold lg:text-[26px]">{pure.title}</h3>
            <p className="mt-2 max-w-md text-[17px] leading-relaxed">{pure.text}</p>
          </div>
        </article>
        <div className="col-span-2 flex items-center justify-center rounded-2xl border border-border bg-card p-6 lg:col-span-1 lg:row-span-2 lg:p-3">
          <img src={pouchUrl} alt={pouchAlt} loading="lazy" className="block h-64 w-full object-contain lg:h-[350px] lg:object-cover" />
        </div>
        <BentoCard benefit={women} />
        <BentoCard benefit={routine} />
        <BentoCard benefit={dissolves} wide />
        <BentoCard benefit={ships} />
        <BentoCard benefit={guarantee} />
      </div>
      <Shop centered />
    </>
  );
}

function CenterItem({ benefit: { icon: Icon, title, text }, side }: { benefit: Benefit; side: "left" | "right" }) {
  return (
    <li className={`flex gap-4 border-b border-border py-6 ${side === "left" ? "lg:flex-row-reverse lg:text-right lg:last:border-b-0" : "last:border-b-0"}`}>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary text-primary"><Icon size={24} strokeWidth={1.5} aria-hidden /></span>
      <div className="min-w-0">
        <h3 className="text-[19px] leading-snug font-semibold lg:text-[21px]">{title}</h3>
        <p className="mt-1 text-[16px] leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </li>
  );
}

function Center({ id, pouchUrl }: { id: string; pouchUrl: string }) {
  return (
    <>
      <Heading id={id} centered />
      <div className="mt-10 grid items-center gap-x-12 gap-y-6 lg:mt-14 lg:grid-cols-[1fr_minmax(300px,400px)_1fr]">
        <ul className="order-2 lg:order-1">{benefits.slice(0, 3).map((b) => <CenterItem key={b.title} benefit={b} side="left" />)}</ul>
        <div className="order-1 mx-auto flex aspect-square w-full max-w-[400px] items-center justify-center rounded-3xl bg-[hsl(var(--surface-alt))] p-8 lg:order-2">
          <img src={pouchUrl} alt={pouchAlt} loading="lazy" className="block h-full w-full object-contain" />
        </div>
        <ul className="order-3">{benefits.slice(3).map((b) => <CenterItem key={b.title} benefit={b} side="right" />)}</ul>
      </div>
      <Shop centered />
    </>
  );
}

export default function PowderBenefitsLayouts({ layout, pouchUrl, photoUrl }: { layout: Layout; pouchUrl: string; photoUrl: string }) {
  const id = `powder-benefits-${layout}-title`;
  return (
    <section id={layout === "editorial-center" ? "benefits" : undefined} aria-labelledby={id} className={`powder-benefits-options scroll-mt-20 py-16 text-foreground lg:py-24 ${layout === "bento" ? "bg-[hsl(var(--surface-alt))]" : "bg-card"}`}>
      <div className="mx-auto max-w-[1300px] px-6 md:px-10">
        {layout !== "editorial-center" && <OptionLabel layout={layout} />}
        {layout === "split" && <Split id={id} photoUrl={photoUrl} />}
        {layout === "editorial-center" && <EditorialCenter id={id} photoUrl={photoUrl} />}
        {layout === "bento" && <Bento id={id} pouchUrl={pouchUrl} />}
        {layout === "center" && <Center id={id} pouchUrl={pouchUrl} />}
      </div>
    </section>
  );
}
