import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import logo from "@/assets/uri-rose-logo.png";
import heroPhoto from "@/assets/urirose-powder-cranberries-main.png";
import cranberryPhoto from "@/assets/timeline-cranberry-powder-editorial.jpg";
import ingredientPhoto from "@/assets/dmannose-pure-ingredient.png";
import threePouches from "@/assets/urirose-3-pouches.png";
import twoPouches from "@/assets/urirose-2-pouches.png";
import lifestyle from "@/assets/urirose-kitchen-lifestyle.png";

type Photo = { src: string; alt: string; contain?: boolean };

export const listicleItems: { mistake: string; thing: string; body: string[]; photo?: Photo }[] = [
  {
    mistake: "Thinking Cranberry Juice Is Enough",
    thing: "Cranberry Juice Alone Isn't Enough",
    body: [
      "Cranberry juice is the first thing most of us reach for. It's a comforting habit, but it isn't the same thing as D-mannose.",
      "Most UTIs start with E. coli, which use tiny hooks to cling to the bladder wall. D-mannose latches onto those hooks, so the bacteria get rinsed out when you pee instead of settling in.",
    ],
    photo: { src: cranberryPhoto, alt: "Cranberries beside a small bowl of white powder" },
  },
  {
    mistake: "Buying The Cheapest D-Mannose Capsule And Calling It \"Close Enough\"",
    thing: "The Cheapest D-Mannose Capsule Isn't \"Close Enough\"",
    body: [
      "A low price on the front of the bottle doesn't tell you how much D-mannose is inside. Turn it over and look at the amount per serving before you decide.",
      "UriRose is a quick-dissolve powder with 2,000mg of pure D-Mannose per scoop. One scoop, stirred into a glass of water.",
    ],
  },
  {
    mistake: "Buying D-Mannose Without Checking What Else Is In It",
    thing: "Check What Else Is In Your D-Mannose",
    body: [
      "The ingredient list matters as much as the name on the front. If it's longer than you expected, it's worth asking why.",
      "UriRose D-Mannose Powder has one ingredient: D-Mannose. No fillers, sweeteners, gluten, dairy or artificial additives.",
    ],
    photo: { src: ingredientPhoto, alt: "Pure D-Mannose powder" },
  },
  {
    mistake: "Deciding \"I Already Tried D-Mannose And It Did Nothing\"",
    thing: "\"I Already Tried It\" Isn't The Whole Story",
    body: [
      "Recurring UTIs follow a pattern, and breaking a pattern takes time. A few days here and there isn't a routine.",
      "UTIs often return because bacteria hide in the bladder lining or travel back from the gut. Taking it daily helps stop each new wave from taking hold.",
    ],
  },
  {
    mistake: "Thinking The 6 Month Supply Is Too Much",
    thing: "The 6 Month Supply Isn't Too Much",
    body: [
      "It can look like a lot at first glance. There's a reason behind it.",
      "The bladder lining renews slowly, over many months. That's why the research used a daily 6-month routine, and the 6 Month Supply is built to match it.",
    ],
    photo: { src: threePouches, alt: "Three UriRose D-Mannose Powder pouches", contain: true },
  },
  {
    mistake: "Worrying You'll Lose Your Money If You Don't Like It",
    thing: "You Won't Lose Your Money If You Don't Like It",
    body: [
      "Trying something new shouldn't feel like a gamble.",
      "Try it risk-free for 180 days, love it or get your money back. Contact us within 180 days of purchase for a full refund, no questions asked.",
    ],
    photo: { src: lifestyle, alt: "Woman holding UriRose D-Mannose Powder in her kitchen" },
  },
  {
    mistake: "Trying To Get D-Mannose From Fruit",
    thing: "You Can't Count On Fruit For Your D-Mannose",
    body: [
      "D-mannose is a natural sugar, and fruit is a lovely part of any day. But there's no easy way to know how much D-mannose you're getting from a bowl of fruit.",
      "A measured scoop takes out the guesswork: 2,000mg of pure D-Mannose, the same amount every day.",
    ],
  },
];

const shopPath = "/pdp-v3#packages";

function ShopLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <Link to={shopPath} className={`inline-flex items-center justify-center gap-3 rounded-[6px] bg-primary px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.06em] text-primary-foreground transition-opacity hover:opacity-90 ${className}`}>
      {children} <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
    </Link>
  );
}

function Rating({ className = "" }: { className?: string }) {
  return (
    <p role="group" aria-label="Rated 4.8 out of 5 · 100,000+ Happy Customers" className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${className}`}>
      <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map(star => <Star key={star} size={18} className="text-primary" fill="currentColor" strokeWidth={0} />)}</span>
      <span><strong>4.8/5</strong> · 100,000+ Happy Customers</span>
    </p>
  );
}

function OfferBlock() {
  return (
    <section aria-labelledby="listicle-offer-title" className="grid items-center gap-8 rounded-2xl border border-border bg-surface-alt p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:p-10">
      <img src={threePouches} alt="Three UriRose D-Mannose Powder pouches" loading="lazy" className="mx-auto block h-auto w-full max-w-[340px]" />
      <div className="min-w-0">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">UriRose D-Mannose Powder</p>
        <h2 id="listicle-offer-title" className="mt-3 font-display text-[34px] font-semibold leading-[1.08] md:text-[44px]">6 Full Months.<br />180-Day Money-Back Promise.</h2>
        <p className="mt-4 text-lg leading-7">Try it risk-free for 180 days, love it or get your money back.</p>
        <ShopLink className="mt-6 w-full">Choose your package</ShopLink>
        <Rating className="mt-5" />
      </div>
    </section>
  );
}

function MidCallout() {
  return (
    <aside aria-label="UriRose D-Mannose Powder" className="grid items-center gap-5 rounded-2xl border border-border bg-surface-alt p-6 sm:grid-cols-[150px_minmax(0,1fr)] md:p-8">
      <img src={twoPouches} alt="Two UriRose D-Mannose Powder pouches" loading="lazy" className="mx-auto block h-auto w-[150px]" />
      <div className="min-w-0">
        <h2 className="font-display text-[28px] font-semibold leading-tight">One pure ingredient. One scoop a day.</h2>
        <p className="mt-2 flex items-center gap-2 text-base"><ShieldCheck size={18} className="shrink-0 text-primary" aria-hidden="true" /> 180-Day Money-Back Guarantee</p>
        <ShopLink className="mt-5 w-full sm:w-auto">See the packages</ShopLink>
      </div>
    </aside>
  );
}

function MistakesVersion() {
  return (
    <div className="bg-card pb-28">
      <article className="mx-auto max-w-[760px] px-5 pt-10 md:px-10 md:pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Women's bladder health · Sponsored content</p>
        <h1 className="mt-4 font-display text-[40px] font-semibold leading-[1.05] md:text-[60px]">7 Mistakes Women Make Before Trying D-Mannose</h1>
        <p className="mt-5 text-[19px] leading-8 md:text-[21px]">If UTIs keep coming back, you've probably already tried a few things. Before you try one more, here are the seven mistakes we hear about most.</p>
        <Rating className="mt-5" />
        <img src={heroPhoto} alt="UriRose D-Mannose Powder with cranberries" className="mt-8 block h-auto w-full rounded-2xl border border-border" />

        {listicleItems.map(({ mistake, body, photo }, index) => (
          <div key={mistake}>
            <section className="mt-12 border-t border-border pt-10 md:mt-14 md:pt-12">
              <p className="inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground">Mistake #{index + 1}</p>
              <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.1] md:text-[42px]">{mistake}</h2>
              {body.map(paragraph => <p key={paragraph} className="mt-5 text-[18px] leading-8">{paragraph}</p>)}
              {photo && <img src={photo.src} alt={photo.alt} loading="lazy" className={`mt-7 block aspect-[16/10] w-full rounded-2xl border border-border ${photo.contain ? "bg-surface-alt object-contain p-6" : "object-cover object-top"}`} />}
            </section>
            {index === 3 && <div className="mt-12"><MidCallout /></div>}
          </div>
        ))}

        <div className="mt-14"><OfferBlock /></div>
      </article>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card px-4 py-3 shadow-nav">
        <div className="mx-auto flex max-w-[760px] items-center justify-between gap-4">
          <p className="hidden min-w-0 items-center gap-2 text-sm font-semibold sm:flex"><ShieldCheck size={18} className="shrink-0 text-primary" aria-hidden="true" /> 180-Day Money-Back Guarantee</p>
          <ShopLink className="w-full py-3 sm:w-auto">See the packages</ShopLink>
        </div>
      </div>
    </div>
  );
}

function ThingsVersion() {
  return (
    <div>
      <header className="border-b border-border bg-surface-alt">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-12 md:px-10 md:py-20">
          <div className="min-w-0 text-center md:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Read this first</p>
            <h1 className="mt-4 font-display text-[40px] font-semibold leading-[1.05] md:text-[58px]">7 Things To Know Before Trying <span className="whitespace-nowrap italic text-primary">D-Mannose</span></h1>
            <p className="mx-auto mt-5 max-w-[520px] text-[18px] leading-8 md:mx-0">If UTIs keep coming back, you've probably already tried a few things. Here's what we'd want a friend to know first.</p>
            <Rating className="mt-5 justify-center md:justify-start" />
            <ShopLink className="mt-7 w-full sm:w-auto">Choose your package</ShopLink>
          </div>
          <img src={heroPhoto} alt="UriRose D-Mannose Powder with cranberries" className="mx-auto block aspect-square w-full max-w-[460px] rounded-[28px] border border-border object-cover" />
        </div>
      </header>

      <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-10 md:py-20">
        <ol className="space-y-6 md:space-y-8">
          {listicleItems.map(({ thing, body, photo }, index) => (
            <li key={thing}>
              <article className={`grid overflow-hidden rounded-[24px] border border-border bg-card shadow-soft ${photo ? "md:grid-cols-2" : ""}`}>
                {photo && <img src={photo.src} alt={photo.alt} loading="lazy" className={`block aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[340px] ${photo.contain ? "bg-surface-alt object-contain p-8" : "object-cover object-top"} ${index % 4 === 2 ? "md:order-2" : ""}`} />}
                <div className={`min-w-0 p-6 md:p-10 ${photo ? "self-center" : "md:grid md:grid-cols-[120px_minmax(0,1fr)] md:gap-8"}`}>
                  <p aria-hidden="true" className="font-display text-[56px] font-medium italic leading-none text-primary md:text-[76px]">{String(index + 1).padStart(2, "0")}</p>
                  <div className="min-w-0">
                    <h2 className={`mt-4 font-display text-[30px] font-semibold leading-[1.12] md:text-[38px] ${photo ? "md:mt-5" : "md:mt-0"}`}>{thing}</h2>
                    {body.map(paragraph => <p key={paragraph} className="mt-4 text-[17px] leading-7 md:text-[18px] md:leading-8">{paragraph}</p>)}
                  </div>
                </div>
              </article>
              {index === 3 && <div className="mt-6 md:mt-8"><MidCallout /></div>}
            </li>
          ))}
        </ol>
        <div className="mt-10 md:mt-14"><OfferBlock /></div>
      </div>
    </div>
  );
}

export default function PowderListicle() {
  const [params, setParams] = useSearchParams();
  const things = params.get("style") === "things";
  const setStyle = (style: string) => setParams(previous => {
    previous.set("style", style);
    return previous;
  });
  const tab = (active: boolean) => `rounded-md px-4 py-2 text-sm ${active ? "bg-card font-semibold shadow-sm" : "text-muted-foreground"}`;

  return (
    <main className="powder-listicle min-h-screen bg-background font-body text-foreground">
      <div className="border-b border-border bg-secondary px-5 py-3 md:px-10">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Design preview · Draft wording</p>
          <div className="flex gap-1 rounded-lg border border-border bg-secondary p-1" aria-label="Page style">
            <button onClick={() => setStyle("mistakes")} aria-pressed={!things} className={tab(!things)}>Option A · 7 Mistakes</button>
            <button onClick={() => setStyle("things")} aria-pressed={things} className={tab(things)}>Option B · 7 Things To Know</button>
          </div>
        </div>
      </div>
      <div className="border-b border-border bg-card px-5 py-4">
        <Link to="/pdp-v3" className="mx-auto block w-fit"><img src={logo} alt="UriRose" className="h-9 w-[136px] object-contain" /></Link>
      </div>
      {things ? <ThingsVersion /> : <MistakesVersion />}
      <footer className="border-t border-border bg-background px-5 py-8 pb-28 text-center text-xs text-muted-foreground">
        <img src={logo} alt="" className="mx-auto h-7 w-[110px] object-contain" />
        <p className="mt-3">Sponsored content from UriRose.</p>
      </footer>
    </main>
  );
}
