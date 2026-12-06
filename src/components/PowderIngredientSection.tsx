import ingredientPhoto from "@/assets/dmannose-pure-ingredient.png.asset.json";

export const powderFormula = {
  ingredients: ["D-Mannose"],
  milligramsPerScoop: 2000,
};

export default function PowderIngredientSection() {
  return (
    <section id="powder-ingredient" aria-labelledby="powder-ingredient-title" className="powder-benefits-options bg-surface-alt text-foreground">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-[1300px] grid-cols-2 gap-x-8 gap-y-7 px-6 py-10 md:grid-cols-4 md:px-10 md:py-12">
          {[
            { value: String(powderFormula.ingredients.length), label: "Pure ingredient" },
            { value: `${powderFormula.milligramsPerScoop.toLocaleString("en-CA")}mg`, label: "D-Mannose per scoop" },
            { value: "100", label: "Servings per pouch" },
            { value: "180 days", label: "Money-back guarantee" },
          ].map(({ value, label }) => (
            <div key={label} className="min-w-0 border-b border-primary-foreground/25 pb-4">
              <p className="powder-benefits-display text-[28px] font-medium leading-tight md:text-[32px]">{value}</p>
              <p className="mt-2 text-[15px] leading-snug md:text-[17px]">{label}</p>
            </div>
          ))}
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