import ingredientPhoto from "@/assets/dmannose-pure-ingredient.png.asset.json";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

export const powderFormula = {
  ingredients: ["D-Mannose"],
  milligramsPerScoop: 2000,
};

export default function PowderIngredientSection() {
  return (
    <section id="powder-ingredient" aria-labelledby="powder-ingredient-title" className="powder-benefits-options border-t-[24px] border-card bg-card text-foreground">
      <div className="powder-research-band relative isolate overflow-hidden bg-background text-foreground">
        <img src={ingredientPhoto.url} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20" />
        <div className="mx-auto grid max-w-[1300px] items-center gap-10 px-6 py-12 md:grid-cols-[1.2fr_1fr] md:gap-14 md:px-10 md:py-16">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
          {[
            { value: String(powderFormula.ingredients.length), label: "Pure ingredient" },
            { value: `${powderFormula.milligramsPerScoop.toLocaleString("en-CA")}mg`, label: "D-Mannose per scoop" },
            { value: "100", label: "Servings per pouch" },
            { value: "180 days", label: "Money-back guarantee" },
          ].map(({ value, label }) => (
            <div key={label} className="min-w-0 border-b border-foreground/20 pb-4">
              <p className="powder-benefits-display text-[28px] font-medium leading-tight text-secondary md:text-[32px]">{value}</p>
              <p className="mt-2 text-[15px] leading-snug md:text-[17px]">{label}</p>
            </div>
          ))}
          </div>
          <div className="text-center">
            <h2 className="text-[28px] font-medium leading-tight text-secondary md:text-[30px]">Clinical Studies.</h2>
            <p className="mt-2 text-[24px] font-medium leading-tight">A closer look at D-Mannose.</p>
            <Button variant="secondary" className="mt-6 h-auto min-h-14 w-full rounded-[6px] px-5 py-4 text-[17px] font-semibold" onClick={() => document.getElementById("packages")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" })}>CHOOSE YOUR PACKAGE</Button>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm"><ShieldCheck size={16} aria-hidden />180-Day Money-Back Guarantee</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1300px] px-6 py-16 md:px-10 lg:py-20">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase text-primary">Nothing extra. Just what matters.</p>
          <h2 id="powder-ingredient-title" className="mt-3 text-[30px] font-medium leading-tight md:text-[40px] [text-wrap:balance]">One Pure Ingredient. <span className="text-primary">D-Mannose.</span></h2>
        </header>
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <img src={ingredientPhoto.url} alt="Fine white powder in a glass dish beside a measuring scoop" width={1254} height={1254} loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase text-primary">100% pure formula</p>
            <h3 className="mt-3 text-[32px] font-medium leading-tight lg:text-[44px]">{powderFormula.ingredients.join(", ")}</h3>
            <p className="mt-5 text-[18px] leading-relaxed">A naturally occurring simple sugar for bladder and urinary tract support. Each scoop delivers 2,000mg of pure D-Mannose, with nothing else added.</p>
            <div className="mt-7 border-y border-primary/25 py-5">
              <p className="text-[18px] font-semibold leading-snug">No fillers. No sweeteners. No unnecessary extras.</p>
              <p className="mt-3 text-[17px] leading-relaxed">Quick-dissolving powder with a mild, naturally sweet taste. Stir one scoop into water for a simple daily routine.</p>
            </div>
            <p className="mt-5 text-[16px] font-medium leading-relaxed text-primary">Vegan · Non-GMO · Gluten-free</p>
          </div>
        </div>
      </div>
    </section>
  );
}