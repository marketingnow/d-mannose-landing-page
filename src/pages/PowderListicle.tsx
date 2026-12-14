import { useSearchParams } from "react-router-dom";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import heroPhoto from "@/assets/urirose-pouch-kitchen-water.png";
import cranberryPhoto from "@/assets/timeline-cranberry-powder-editorial.jpg";
import juicePhoto from "@/assets/cranberry-juice-glass.png";
import ingredientPhoto from "@/assets/dmannose-pure-ingredient.png";
import twoPouches from "@/assets/urirose-2-pouches.png";

export const shopUrl = "https://ca.healthlabsnutra.com/product/d-mannose-powder/";

type Picture = { src: string; alt: string; contain?: boolean };
type Photo = Picture | { pair: [Picture, Picture] } | "placeholder";
type Block = string | { list: string[] } | { box: { title: string; blocks: Block[] } };

export const listicleTitle = "7 Things To Know Before Trying D-Mannose Powder";
export const listicleUpdated = "Updated: December 14, 2026 · 9 min read";
const introClosing = "D-mannose has been used for years. But the cranberry juice in your fridge isn't it. So before you buy another bottle of juice or capsules, here are the 7 things you need to know.";

export const listicleItems: { title: string; body: Block[]; photo?: Photo }[] = [
  {
    title: "Thinking Cranberry Juice Is Enough",
    body: [
      "This is the mistake almost everyone makes first.",
      "They feel the burn coming on and reach for cranberry juice. But cranberry juice and D-mannose are not the same thing.",
      "Most cranberry juice has about 22 g of sugar per 100 ml. And because it's acidic, a lot of people say it makes the burning worse, not better.",
      "D-mannose is a simple natural sugar. Your body sends it to your bladder and passes it out in your urine.",
      "You don't need a chemistry degree to spot the difference. Flip the pouch over and look for one thing: 100% D-mannose.",
    ],
    photo: { pair: [{ src: juicePhoto, alt: "A glass of cranberry juice with cranberries" }, { src: cranberryPhoto, alt: "Cranberries beside a small bowl of white powder" }] },
  },
  {
    title: "Buying The Cheapest D-Mannose Capsule And Calling It \"Close Enough\"",
    body: [
      "This is the most expensive mistake.",
      "You can find cheap D-mannose capsules anywhere. Drugstores. Discount shelves.",
      "But look at what you're actually buying. Most capsules have 500 mg. To get 2,000 mg, the amount used in the research, you'd need to take 4 capsules a day.",
      "Personally I'm super picky about what I put in my body.",
      "So my honest advice is simple. Don't compare this to the cheapest capsule on a shelf. Compare it to the mistake of buying another bottle you won't trust, won't finish, and won't reorder.",
      "That is the real cost.",
      {
        box: {
          title: "My Own Research Made This Obvious",
          blocks: [
            "At first, I thought choosing a D-mannose supplement would be simple. It was not.",
            "Many looked almost identical. But what was inside was completely different.",
            "So before you buy any D-mannose, check the basics first:",
            { list: ["100% D-mannose on the label", "The real mg per serving", "No fillers or added sugar", "Taste", "How realistic it felt for daily use"] },
          ],
        },
      },
    ],
  },
  {
    title: "Buying D-Mannose Without Checking What Else Is In It",
    body: [
      "Here's the simple version. Most bladder infections are caused by E. coli bacteria that stick to your bladder wall. D-mannose goes into your urine. The bacteria stick to it instead, and you pee them out.",
      "That's why the D-mannose is the only thing that should be in the pouch.",
      "Our powder is 100% pure D-mannose. No fillers. No added sugar. 2,000 mg per serving, 100 servings per pouch.",
    ],
    photo: { src: ingredientPhoto, alt: "Pure D-Mannose powder" },
  },
  {
    title: "Deciding \"I Already Tried D-Mannose And It Did Nothing\"",
    body: [
      "I hear this constantly. And it's usually true. It didn't do anything.",
      "But look at what was actually tried.",
      "It was one 500 mg capsule with fillers, not one 2,000 mg serving of pure powder. It was taken only after symptoms started. And it was given a few days.",
      "Most people take it at bedtime after peeing, plus around sex.",
      "Trying the wrong amount for a few days isn't a fair test. It's just an expensive guess.",
    ],
  },
  {
    title: "Thinking The 6 Month Supply Is Too Much",
    body: [
      "Let's be clear.",
      "You don't have to buy 6 months. You can start with the 3 Month Supply.",
      "But if you already know you want to take it every day, the 6 Month Supply is the easier way to do it.",
      "Six months is how long the women in the research took it, one serving every day.",
      "It also comes with free shipping and 2 free gifts, and it works out to about 50 cents per serving.",
      "And you won't run out halfway and have to stop.",
    ],
    photo: { src: twoPouches, alt: "Two D-Mannose Powder pouches", contain: true },
  },
  {
    title: "Worrying You'll Lose Your Money If You Don't Like It",
    body: [
      "As you can see, you will not lose your money. Every order is protected by the 180-day money-back guarantee.",
      "You don't have to make this complicated. Try it for 180 days.",
      "I can share how I personally measured whether this was worth keeping:",
      { list: ["[Result 1]", "[Result 2]", "[Result 3]"] },
      "Nothing dramatic overnight. But it was enough for me to keep going.",
    ],
    photo: "placeholder",
  },
  {
    title: "Trying To Get D-Mannose From Fruit",
    body: [
      "Obviously, I would not be me if I did not try this myself. Bad idea.",
      "Apples, oranges and peaches have only trace amounts of D-mannose. Researchers say food is not a real source of it.",
      "One serving of powder gives you the full 2,000 mg in a glass of water.",
    ],
  },
];

export const checklistRules = [
  { label: "Rule #1:", text: "Check the real dose. 2,000 mg per serving, not 500 mg per capsule." },
  { label: "Rule #2:", text: "Check it's pure. 100% D-mannose, no fillers, no added sugar." },
  { label: "Rule #3:", text: "Check it's tested. GMP certified and third-party tested." },
];

export const comparisonRows = [
  ["D-mannose per serving", "500 mg", "2,000 mg"],
  ["Fillers", "Check label", "None"],
  ["Added sugar", "Juice: about 22 g per 100 ml", "None"],
  ["Third-party tested", "Varies", "Yes"],
  ["Money-back guarantee", "Varies", "180 days"],
  ["Ships from Canada", "Varies", "Yes, discreet packaging"],
];

const forMeParagraphs = [
  "If you're reading this far, you probably already know the answer.",
  "It's for the person who gets a UTI after sex, again. Who's been on antibiotics over and over. Who noticed more infections after menopause. Who drank the cranberry juice and it didn't help.",
  "It is not a quick fix. It's one serving in water at bedtime, every day, and a routine you actually keep.",
  "If you've tried D-mannose before and written it off, this is the version you didn't try.",
  "And if the current batch is still showing in stock, that's the part worth checking before you close this page.",
];

const radius = "rounded-[12px]";

function ShopLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={shopUrl} className={`inline-flex items-center justify-center gap-3 ${radius} bg-primary px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.06em] text-primary-foreground transition-opacity hover:opacity-90 ${className}`}>
      {children} <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
    </a>
  );
}

function Intro({ className }: { className: string }) {
  return (
    <>
      <p className={className}>Since the video went live, I keep getting the same private messages. So I'll answer the most common questions below. But before you read anything else, check if the current batch is still available at the Official Health Labs Nutra Shop.</p>
      <ShopLink className="mt-6 w-full py-5 text-base md:text-lg">Choose your package</ShopLink>
      <p className="mt-6 text-sm font-semibold">{listicleUpdated}</p>
      <p className={className}>{introClosing}</p>
    </>
  );
}

function Blocks({ blocks, className, corrected = false }: { blocks: Block[]; className: string; corrected?: boolean }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (typeof block === "string") return <div key={index}>
          <p className={className}>{block}</p>
          {corrected && block.endsWith("Drugstores. Discount shelves.") && <ImageSlot label="Capsule bottles image placeholder" overlay={["⚠ 500 mg per capsule"]} caption="3 bottles. 500 mg each. You'd need 4 a day." />}
          {corrected && block.endsWith("It was not.") && <ImageSlot label="Supplement label image placeholder" caption="The front sells you. The back tells you. Most people never turn it over." />}
          {corrected && block.endsWith("And it was given a few days.") && <ImageSlot label="Single capsule image placeholder" caption="One 500 mg capsule was never a dose." />}
          {corrected && block.endsWith("But it was enough for me to keep going.") && <ShopLink className="mt-6 w-full">Start Your 180-Day Test</ShopLink>}
          {corrected && block.endsWith("Bad idea.") && <ImageSlot label="Fruit and serving image placeholder" overlay={["A bowl of fruit: trace amounts", "One serving: 2,000 mg"]} caption="A whole bowl of fruit. Still only trace amounts." />}
        </div>;
        if ("list" in block) return (
          <div key={index}><ul className={`${className} space-y-2`}>
            {block.list.map(item => <li key={item} className="flex gap-3"><Check size={20} strokeWidth={2.4} className="mt-1.5 shrink-0 text-primary" aria-hidden="true" /><span>{item}</span></li>)}
          </ul>{corrected && block.list.includes("Taste") && <ShopLink className="mt-6 w-full">Visit The Official Health Labs Nutra Shop</ShopLink>}</div>
        );
        return (
          <div key={index} className={`mt-7 ${radius} border border-border bg-surface-alt p-6 md:p-8`}>
            <h3 className="font-inter text-[22px] font-semibold leading-tight">{block.box.title}</h3>
            <Blocks blocks={block.box.blocks} className={className} corrected={corrected} />
          </div>
        );
      })}
    </>
  );
}

function ItemPhoto({ photo, className, pairClassName }: { photo: Photo; className: string; pairClassName: string }) {
  if (typeof photo === "object" && "pair" in photo) return (
    <div className={`grid grid-cols-2 gap-3 md:gap-4 ${pairClassName}`}>
      {photo.pair.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" className={`block aspect-[4/5] w-full ${radius} border border-border object-cover`} />)}
    </div>
  );
  if (photo === "placeholder") return <div role="img" aria-label="Image placeholder" className={`bg-surface-alt ${className}`} />;
  return <img src={photo.src} alt={photo.alt} loading="lazy" className={`${photo.contain ? "bg-surface-alt object-contain p-6" : "object-cover object-top"} ${className}`} />;
}

const sectionHeading = "font-inter text-[28px] font-semibold leading-[1.15]";

function ImageSlot({ label, caption, overlay = [], pair = false }: { label: string; caption?: string; overlay?: string[]; pair?: boolean }) {
  return (
    <figure className="mt-7">
      <div className={pair ? "grid grid-cols-2 gap-2 bg-card" : ""}>
        {(pair ? ["Left", "Right"] : [""]).map(side => (
          <div key={side} role="img" aria-label={`${side ? `${side} ` : ""}${label}`} className={`relative w-full ${pair ? "aspect-[4/5]" : "aspect-[16/10]"} ${radius} border border-border bg-surface-alt`}>
            {overlay.length > 0 && <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
              {overlay.map(text => <span key={text} className={`${radius} bg-card px-3 py-2 text-xs font-semibold text-foreground sm:text-sm`}>{text}</span>)}
            </div>}
          </div>
        ))}
      </div>
      {caption && <figcaption className="mt-3 text-center text-[16px] leading-6 text-foreground">{caption}</figcaption>}
    </figure>
  );
}

function BladderDiagram() {
  const panels = ["Bacteria stick to the bladder wall", "D-mannose: bacteria stick to it and get washed out"];
  return <figure className="mt-7">
    <div className="grid grid-cols-2 gap-2">
      {panels.map((text, index) => <div key={text} className={`${radius} border border-border bg-surface-alt p-3 sm:p-5`}>
        <svg viewBox="0 0 240 160" className="w-full text-primary" aria-hidden="true">
          <path d="M25 25 V85 Q25 140 120 140 Q215 140 215 85 V25" fill="none" stroke="currentColor" strokeWidth="8" />
          {[65, 120, 175].map((x, i) => <g key={x}>
            <rect x={x - 12} y={index ? 48 + i * 8 : 100 - Math.abs(i - 1) * 12} width="24" height="12" rx="6" fill="currentColor" transform={`rotate(${i * 25}, ${x}, 100)`} />
            {index === 1 && <><circle cx={x} cy={80 + i * 8} r="12" fill="none" stroke="currentColor" strokeWidth="3" /><path d={`M${x} ${100 + i * 6} v18 m-5 -5 l5 5 l5 -5`} fill="none" stroke="currentColor" strokeWidth="2" /></>}
          </g>)}
        </svg>
        <p className="text-center text-[18px] font-semibold leading-6">{text}</p>
      </div>)}
    </div>
    <figcaption className="mt-3 text-center text-[16px] leading-6">Illustration only.</figcaption>
  </figure>;
}

function CaptionedPouches({ className, caption }: { className: string; caption?: string }) {
  return <figure><img src={twoPouches} alt="Two D-Mannose Powder pouches" loading="lazy" className={className} />
    {caption && <figcaption className="mt-3 text-center text-[16px] leading-6">{caption}</figcaption>}
  </figure>;
}

function Checklist() {
  return (
    <section aria-labelledby="listicle-checklist-title">
      <h2 id="listicle-checklist-title" className={sectionHeading}>Final D-Mannose Checklist</h2>
      <ul className="mt-6 space-y-3">
        {checklistRules.map(({ label, text }) => (
          <li key={label} className={`flex gap-3 ${radius} border border-border bg-surface-alt p-5 text-[18px] leading-8`}>
            <Check size={22} strokeWidth={2.4} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
            <span><strong>{label}</strong> {text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Comparison() {
  return (
    <section aria-label="Comparison">
      <div className={`overflow-hidden ${radius} border border-border bg-card`}>
        <table className="w-full table-fixed border-collapse text-left text-[14px] leading-6 md:text-[18px] md:leading-8">
          <thead>
            <tr className="font-inter">
              <th scope="col" className="p-3 font-semibold md:p-5">What to check</th>
              <th scope="col" className="border-l border-border p-3 font-semibold md:p-5">Most capsules</th>
              <th scope="col" className="border-l border-border bg-primary p-3 font-semibold text-primary-foreground md:p-5">Ours</th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map(([check, capsules, ours]) => (
              <tr key={check} className="border-t border-border">
                <th scope="row" className="p-3 align-top font-semibold md:p-5">{check}</th>
                <td className="border-l border-border p-3 align-top md:p-5">{capsules}</td>
                <td className="border-l border-border bg-surface-alt p-3 align-top font-semibold md:p-5">{ours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ForMe({ corrected = false }: { corrected?: boolean }) {
  return (
    <section aria-labelledby="listicle-for-me-title">
      <h2 id="listicle-for-me-title" className={sectionHeading}>Is It For Someone Like Me?</h2>
      {corrected && <ImageSlot label="Reader lifestyle image placeholder" />}
      {forMeParagraphs.map(paragraph => <p key={paragraph} className="mt-5 text-[18px] leading-8">{paragraph}</p>)}
      {corrected && <ShopLink className="mt-6 w-full">Check Stock</ShopLink>}
    </section>
  );
}

function OfferBlock({ corrected = false }: { corrected?: boolean }) {
  return (
    <section aria-labelledby="listicle-offer-title" className={`grid items-center gap-8 ${radius} border border-border bg-surface-alt p-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:p-10`}>
      {corrected ? <CaptionedPouches className="mx-auto block h-auto w-full max-w-[340px]" /> : <img src={twoPouches} alt="Two D-Mannose Powder pouches" loading="lazy" className="mx-auto block h-auto w-full max-w-[340px]" />}
      <div className="min-w-0">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">D-Mannose Powder</p>
        <h2 id="listicle-offer-title" className="mt-3 font-inter text-[28px] font-semibold leading-[1.15]">6 Full Months.<br />180-Day Money-Back Promise.</h2>
        <p className="mt-4 text-lg leading-7">Try it risk-free for 180 days, love it or get your money back.</p>
        <ShopLink className="mt-6 w-full">Choose your package</ShopLink>
      </div>
    </section>
  );
}

function MidCallout({ corrected = false }: { corrected?: boolean }) {
  return (
    <aside aria-label="D-Mannose Powder" className={`grid items-center gap-5 ${radius} border border-border bg-surface-alt p-6 sm:grid-cols-[150px_minmax(0,1fr)] md:p-8`}>
      {corrected ? <CaptionedPouches className="mx-auto block h-auto w-[150px]" /> : <img src={twoPouches} alt="Two D-Mannose Powder pouches" loading="lazy" className="mx-auto block h-auto w-[150px]" />}
      <div className="min-w-0">
        <h2 className="font-inter text-[28px] font-semibold leading-tight">One pure ingredient. One serving a day.</h2>
        <p className="mt-2 flex items-center gap-2 text-[18px]"><ShieldCheck size={18} className="shrink-0 text-primary" aria-hidden="true" /> 180-Day Money-Back Guarantee</p>
        <ShopLink className="mt-5 w-full sm:w-auto">See the packages</ShopLink>
      </div>
    </aside>
  );
}

function MistakesVersion({ corrected = false }: { corrected?: boolean }) {
  const divided = "mt-12 border-t border-border pt-10 md:mt-14 md:pt-12";
  return (
    <div className="bg-card pb-28">
      <article className="mx-auto max-w-[760px] px-5 pt-10 md:px-10 md:pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em]">Bladder health · Sponsored content</p>
        <h1 className="mt-4 font-inter text-[36px] font-semibold leading-[1.1]">{listicleTitle}</h1>
        <Intro className="mt-5 text-[18px] leading-8" />
        {corrected ? <ImageSlot label="Hero image placeholder" pair /> : <img src={heroPhoto} alt="D-Mannose Powder pouch beside a glass of water and cranberries" className={`mt-8 block h-auto w-full ${radius} border border-border`} />}

        {listicleItems.map(({ title, body, photo }, index) => (
          <div key={title}>
            <section className={divided}>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">Mistake #{index + 1}</p>
              <h2 className={`mt-4 ${sectionHeading}`}>{title}</h2>
              <Blocks blocks={body} className="mt-5 text-[18px] leading-8" corrected={corrected} />
              {corrected ? <>
                {index === 0 && <ImageSlot label="Cranberry juice and D-mannose image placeholder" pair caption="Left: cranberry juice, about 22 g of sugar per 100 ml. Right: pure D-mannose powder." />}
                {index === 2 && <BladderDiagram />}
                {index === 4 && <div className="mt-7"><CaptionedPouches className={`block aspect-[16/10] w-full ${radius} border border-border bg-surface-alt object-contain p-6`} caption="Two pouches. Six months. One serving a day." /></div>}
                {index === 5 && <ImageSlot label="Image placeholder" />}
              </> : photo && <ItemPhoto photo={photo} pairClassName="mt-7" className={`mt-7 block aspect-[16/10] w-full ${radius} border border-border`} />}
            </section>
            {index === 3 && <div className="mt-12"><MidCallout corrected={corrected} /></div>}
          </div>
        ))}

        <div className={divided}><Checklist /></div>
        <div className="mt-10"><Comparison /></div>
        <div className={divided}><ForMe corrected={corrected} /></div>
        <div className="mt-14"><OfferBlock corrected={corrected} /></div>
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
  const card = `${radius} border border-border bg-card p-6 shadow-soft md:p-10`;
  return (
    <div>
      <header className="border-b border-border bg-surface-alt">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-12 md:px-10 md:py-20">
          <div className="min-w-0 text-center md:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Read this first</p>
            <h1 className="mt-4 font-inter text-[36px] font-semibold leading-[1.1]">7 Things To Know Before Trying <span className="italic text-primary"><span className="whitespace-nowrap">D-Mannose</span> Powder</span></h1>
            <Intro className="mx-auto mt-5 max-w-[520px] text-[18px] leading-8 md:mx-0" />
          </div>
          <img src={heroPhoto} alt="D-Mannose Powder pouch beside a glass of water and cranberries" className={`mx-auto block h-auto w-full ${radius} border border-border`} />
        </div>
      </header>

      <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-10 md:py-20">
        <ol className="space-y-6 md:space-y-8">
          {listicleItems.map(({ title, body, photo }, index) => {
            const pair = typeof photo === "object" && "pair" in photo;
            const side = photo && !pair;
            return (
            <li key={title}>
              <article className={`grid overflow-hidden ${radius} border border-border bg-card shadow-soft ${side ? "md:grid-cols-2" : ""}`}>
                {side && <ItemPhoto photo={photo} pairClassName="" className={`block aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[340px] ${index % 4 === 2 ? "md:order-2" : ""}`} />}
                <div className={`min-w-0 p-6 md:p-10 ${side ? "self-center" : "md:grid md:grid-cols-[120px_minmax(0,1fr)] md:gap-8"}`}>
                  <p aria-hidden="true" className="font-display text-[56px] font-medium italic leading-none text-primary md:text-[76px]">{String(index + 1).padStart(2, "0")}</p>
                  <div className="min-w-0">
                    <h2 className={`mt-4 font-inter text-[28px] font-semibold leading-[1.15] ${side ? "md:mt-5" : "md:mt-0"}`}>{title}</h2>
                    <Blocks blocks={body} className="mt-4 text-[18px] leading-8" />
                    {pair && <ItemPhoto photo={photo} pairClassName="mt-7" className="" />}
                  </div>
                </div>
              </article>
              {index === 3 && <div className="mt-6 md:mt-8"><MidCallout /></div>}
            </li>
            );
          })}
        </ol>
        <div className="mt-6 space-y-6 md:mt-8 md:space-y-8">
          <div className={card}><Checklist /></div>
          <Comparison />
          <div className={card}><ForMe /></div>
        </div>
        <div className="mt-10 md:mt-14"><OfferBlock /></div>
      </div>
    </div>
  );
}

export default function PowderListicle() {
  const [params, setParams] = useSearchParams();
  const things = params.get("style") === "things";
  const corrected = params.get("style") === "mistakes-corrected";
  const setStyle = (style: string) => setParams(previous => {
    previous.set("style", style);
    return previous;
  });
  const tab = (active: boolean) => `${radius} px-4 py-2 text-sm ${active ? "bg-card font-semibold shadow-sm" : ""}`;

  return (
    <main className="powder-listicle min-h-screen bg-background font-body text-foreground">
      {corrected && <a href={shopUrl} className="block bg-primary px-5 py-4 text-center text-[18px] font-semibold text-primary-foreground underline underline-offset-4">See Today's Price At The Official Health Labs Nutra Shop</a>}
      <div className="border-b border-border bg-secondary px-5 py-3 md:px-10">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.14em]">Design preview</p>
          <div className={`flex flex-wrap gap-1 ${radius} border border-border bg-secondary p-1`} aria-label="Page style">
            <button onClick={() => setStyle("mistakes")} aria-pressed={!things && !corrected} className={tab(!things && !corrected)}>Option A · 7 Mistakes</button>
            <button onClick={() => setStyle("things")} aria-pressed={things} className={tab(things)}>Option B · 7 Things To Know</button>
            <button onClick={() => setStyle("mistakes-corrected")} aria-pressed={corrected} className={tab(corrected)}>Option C · 7 Mistakes Updated</button>
          </div>
        </div>
      </div>
      {things ? <ThingsVersion /> : <MistakesVersion corrected={corrected} />}
      <footer className="border-t border-border bg-background px-5 py-8 pb-28 text-center text-xs">
        <p>{corrected ? "This article is sponsored content. Individual results vary. Images are illustrative." : "Sponsored content."}</p>
      </footer>
    </main>
  );
}
