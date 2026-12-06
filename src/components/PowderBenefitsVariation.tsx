import { useEffect } from "react";
import { CalendarCheck, GlassWater, Heart, Leaf, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  { icon: Leaf, title: "Pure & Simple", text: "2,000 mg of pure D-mannose per scoop. Nothing else added." },
  { icon: Heart, title: "Made for Women", text: "Created for women who want simple, everyday urinary tract support." },
  { icon: CalendarCheck, title: "Easy Daily Routine", text: "One scoop a day, or after intimacy, whenever it fits your life." },
  { icon: GlassWater, title: "Dissolves in Water", text: "Mild natural sweetness. No big capsules to swallow." },
  { icon: MapPin, title: "Ships From Canada", text: "No customs, duties or exchange fees. Delivered in 4 to 10 business days." },
  { icon: ShieldCheck, title: "180-Day Guarantee", text: "Not happy? Get your money back, no questions asked." },
];

export default function PowderBenefitsVariation({ pouchUrl }: { pouchUrl: string }) {
  useEffect(() => {
    const fonts = document.createElement("link");
    fonts.rel = "stylesheet";
    fonts.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap";
    document.head.appendChild(fonts);
    return () => fonts.remove();
  }, []);

  return (
    <section aria-labelledby="powder-benefits-variation-title" className="powder-benefits-variation py-16 lg:py-24 text-foreground">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase text-accent">WHY WOMEN CHOOSE IT</p>
          <h2 id="powder-benefits-variation-title" className="mt-4 text-[30px] md:text-[40px] leading-tight font-semibold">Simple Daily Support,<br className="hidden sm:block" /> One Scoop at a Time</h2>
        </header>

        <div className="powder-benefits-layout mt-10 lg:mt-14">
          <div className="powder-benefits-product relative mx-auto flex items-center justify-center">
            <div aria-hidden className="powder-benefits-glow absolute rounded-full" />
            <div aria-hidden className="powder-benefits-ring absolute rounded-full" />
            <div aria-hidden className="powder-benefits-ground absolute rounded-full" />
            <img src={pouchUrl} alt="UriRose D-Mannose Powder pouch" width={1254} height={1254} loading="lazy" className="powder-benefits-pouch relative z-10 block w-full h-full object-contain" />
          </div>
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className={`powder-benefits-card powder-benefits-card-${index + 1} relative z-20 bg-card text-card-foreground border border-border rounded-[20px] p-4 lg:p-6`}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-sage text-primary"><Icon size={22} strokeWidth={1.7} aria-hidden /></span>
              <h3 className="mt-4 text-[18px] lg:text-[20px] leading-snug font-bold">{title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 lg:mt-12 text-center">
          <Button asChild className="h-auto min-h-14 rounded-full px-7 py-4 text-[16px] font-semibold"><a href="#deal" onClick={(event) => {
            const target = document.getElementById("packages");
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
          }}>Shop D-Mannose Powder</a></Button>
          <p className="mt-3 text-sm text-muted-foreground">From $49 CAD · Free shipping on 2+ pouches</p>
        </div>
      </div>
    </section>
  );
}