import { useState } from "react";
import { Link } from "react-router-dom";
import cranberryImg from "@/assets/dmannose-cranberry.png.asset.json";
import logo from "@/assets/logo.png";
import lifestylePhoto from "@/assets/women-holding-bottle.png.asset.json";
import paymentIcons from "@/assets/payment-icons.webp.asset.json";
import pouchPhoto from "@/assets/urirose-dmannose-pouch-cutout-v2.webp.asset.json";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ComparisonAlternate from "@/components/ComparisonAlternate";

const C = { coral: "#A33440", coralHover: "#8C2B36", deep: "#7A2730", off: "#FAF8F6", blush: "#FBF0EE", text: "#3E3833", muted: "#6E655E", dark: "#1C1C1C", line: "#E8E4E0" };
const serif = "'Clash Grotesk', 'Satoshi', sans-serif";

function Wave({ from, to }: { from: string; to: string; flip?: boolean }) {
  return (
    <div aria-hidden style={{ background: to, borderTop: `1px solid ${C.coral}33`, marginTop: -1 }} />
  );
}
const BOTTLE = "https://healthlabsnutra.com/d-mannose-26/offer-caps-1.png";

const images = [
  { src: BOTTLE, label: "Bottle front" },
  { src: "", label: "Supplement Facts" },
  { src: "", label: "Capsule size" },
  { src: "", label: "Quality seals" },
  { src: "", label: "Lifestyle" },
];

const packages = [
  { name: "Buy 1", sub: "60 Day Supply", total: 29.99, compare: 39.99, save: "", tag: "", freeShip: false },
  { name: "Buy 3", sub: "180 Day Supply", total: 69.99, compare: 89.97, save: "Save 22%", tag: "Most Popular", freeShip: true },
  { name: "Buy 6", sub: "360 Day Supply", total: 119.99, compare: 179.94, save: "Save 33%", tag: "Best Value", freeShip: true },
];

const bullets = [
  "Supports a clean, healthy urinary tract",
  "Helps flush unwanted bacteria naturally",
  "1,000mg pure D-Mannose, no fillers",
  "Gentle on your gut, no antibiotics",
];

const specs = [
  { q: "Supplement Facts & Ingredients", a: "Each serving (2 capsules) provides 2,000mg pure D-Mannose. Vegetable cellulose capsule. No fillers, sweeteners, gluten, dairy or artificial additives. Vegan and non-GMO." },
  { q: "How to Take", a: "Daily support: 2 capsules daily with a full glass of water. Acute support: up to 2 capsules 2–3 times daily for a few days. Consult your healthcare provider if pregnant, nursing or on medication." },
  { q: "Purity & Testing", a: "Third-party lab tested for purity, potency and heavy metals. Manufactured in a GMP-compliant facility in Canada." },
  { q: "Shipping & 180-Day Guarantee", a: "Orders ship within 24 hours. Try it for a full 180 days — if you're not satisfied, return it for a full refund, even if the bottle is empty." },
];


const benefitsL = [
  { i: "🌿", t: "Pure & Natural", d: "Plant-sourced D-Mannose with nothing added." },
  { i: "💧", t: "Flushes Bacteria", d: "Binds E. coli so it rinses out naturally." },
  { i: "🛡️", t: "Bladder Defense", d: "Helps protect the urinary tract wall." },
];
const benefitsR = [
  { i: "🌸", t: "Gut-Friendly", d: "No antibiotics, no gut disruption." },
  { i: "⚡", t: "Fast Support", d: "Many women feel supported in 24-48 hrs." },
  { i: "🔬", t: "Lab Tested", d: "Third-party tested for purity and potency." },
];

const reviews = [
  { n: "Rachel K.", t: "Three months in and not a single UTI. I used to get them every few weeks. This has changed my life." },
  { n: "Sarah M.", t: "Easy to swallow, no taste, and it finally broke my cycle of antibiotics. I recommend it to all my friends." },
  { n: "Jennifer L.", t: "I keep a bottle at home and one in my travel bag. Total peace of mind wherever I go." },
];

const compare = ["Pure D-Mannose, No Fillers", "Gentle on Gut Flora", "Safe for Daily Use", "Third-Party Lab Tested", "180-Day Guarantee"];

const faqs = [
  { q: "How often should I take it?", a: "For daily support, take 2 capsules once a day with water. For acute support, up to 2 capsules 2-3 times daily for a few days." },
  { q: "How soon will I notice a difference?", a: "Many women feel supported within 24-48 hours; consistent daily use gives the best long-term results." },
  { q: "Is it safe to take every day?", a: "D-Mannose is a naturally occurring sugar that is well tolerated for daily use. Ask your doctor if you have a medical condition." },
  { q: "What's in each capsule?", a: "Pure D-Mannose in a vegetable cellulose capsule, no fillers, sweeteners, gluten, dairy or artificial additives." },
  { q: "How does the 180-day guarantee work?", a: "Contact us within 180 days of purchase for a full refund, no questions asked, even if the bottle is empty." },
];

const Stars = () => <span style={{ color: C.coral, letterSpacing: 2 }}>★★★★★</span>;
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-center" style={{ fontFamily: serif, fontSize: "clamp(30px,4.5vw,44px)", color: C.dark, lineHeight: 1.1, fontWeight: 500, letterSpacing: "-0.01em" }}>{children}</h2>
);

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div style={{ borderTop: `1px solid ${C.line}` }}>
      {items.map((it, i) => (
        <div key={it.q} style={{ borderBottom: `1px solid ${C.line}` }}>
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex justify-between items-center py-4 text-left" style={{ color: C.dark, fontWeight: 500, fontSize: 15 }}>
            {it.q}<span style={{ color: C.coral, fontSize: 20 }}>{open === i ? "−" : "+"}</span>
          </button>
          <div style={{ maxHeight: open === i ? 300 : 0, overflow: "hidden", transition: "max-height .35s ease" }}>
            <p className="pb-4" style={{ color: C.text, fontSize: 14, lineHeight: 1.7 }}>{it.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function CoralBtn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button className={`py-4 px-8 font-semibold transition-colors ${className}`} style={{ background: C.coral, color: "#fff", borderRadius: 6 }}
      onMouseEnter={(e) => (e.currentTarget.style.background = C.coralHover)} onMouseLeave={(e) => (e.currentTarget.style.background = C.coral)}>
      {children}
    </button>
  );
}

function Benefit({ b, align }: { b: { i: string; t: string; d: string }; align: "left" | "right" }) {
  return (
    <div className="bg-white rounded-xl p-6 text-left" style={{ border: `1px solid ${C.line}` }} data-align={align}>
      <div style={{ color: C.dark, fontWeight: 600, fontSize: 20, letterSpacing: "-0.01em" }}>{b.t}</div>
      <p className="text-[17px] leading-7 mt-2">{b.d}</p>
    </div>
  );
}

export default function PdpV4() {
  const [img, setImg] = useState(0);
  const [pkg, setPkg] = useState(1);
  const [faq, setFaq] = useState<number | null>(null);
  const p = packages[pkg];

  return (
    <div style={{ background: C.off, color: C.text, fontFamily: "'Satoshi', 'Plus Jakarta Sans', sans-serif", fontSize: 17, fontWeight: 400 }}>
      <header className="sticky top-0 z-40 backdrop-blur" style={{ background: "rgba(250,248,246,.9)", borderBottom: `1px solid ${C.line}` }}>
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
          <Link to="/"><img src={logo} alt="HealthLabs Nutra" className="h-12 w-auto" /></Link>
          <nav className="hidden md:flex gap-8 text-sm" style={{ color: C.dark }}>
            <a href="#details">Details</a><a href="#benefits">Benefits</a><a href="#compare">Compare</a><a href="#reviews">Reviews</a><a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      {/* 3 Buy box */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-10 py-10 md:py-14 grid md:grid-cols-2 gap-10 md:gap-14 items-start">
        <div className="md:sticky md:top-24 md:self-start">
          <div>
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden flex items-center justify-center" style={{ background: C.blush }}>
            {images[img].src ? <img src={images[img].src} alt={images[img].label} className="w-full h-full object-contain" />
              : <span style={{ color: C.coral, fontSize: 14 }}>IMAGE: {images[img].label}</span>}
            {(["‹", "›"] as const).map((a, k) => (
              <button key={a} aria-label={k ? "Next image" : "Previous image"} onClick={() => setImg((img + (k ? 1 : images.length - 1)) % images.length)}
                className={`absolute top-1/2 -translate-y-1/2 ${k ? "right-3" : "left-3"} w-10 h-10 rounded-full text-2xl flex items-center justify-center`}
                style={{ background: "#fff", color: C.dark, border: `1px solid ${C.line}` }}>{a}</button>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-2 mt-3">
            {images.map((im, i) => (
              <button key={i} onClick={() => setImg(i)} className="aspect-square rounded-lg overflow-hidden flex items-center justify-center text-xs p-1"
                style={{ background: C.blush, border: `2px solid ${i === img ? C.coral : "transparent"}`, color: C.coral }}>
                {im.src ? <img src={im.src} alt={im.label} className="w-full h-full object-contain" /> : im.label}
              </button>
            ))}
          </div>
          </div>
          <div className="mt-5 rounded-xl p-5" style={{ background: C.blush, border: `1px solid ${C.line}` }}>
            <div className="flex justify-between items-center text-[17px]">
              <span style={{ color: C.dark, fontWeight: 600 }}>Michelle T. <span style={{ color: "#2E8B2E", fontWeight: 400 }}>✓ Verified</span></span><Stars />
            </div>
            <p className="italic mt-2 text-[17px] leading-7">"After years of recurring UTIs and rounds of antibiotics, this is the only thing that's kept me feeling normal. I won't go without it."</p>
          </div>
        </div>

        <div className="min-w-0">
          <a href="#reviews" className="inline-flex items-center gap-3 rounded-full px-4 py-1.5" style={{ background: C.blush }}>
            <Stars /><span className="text-sm" style={{ color: C.dark, fontWeight: 600 }}>4.9/5 · 2,847 Reviews</span>
          </a>
          <h1 className="mt-4 pb-3 whitespace-nowrap text-[17px] min-[375px]:text-[19px] sm:text-[28px] md:text-[19px] lg:text-[26px] xl:text-[32px]" style={{ fontFamily: serif, color: C.dark, lineHeight: 1.1, fontWeight: 500, letterSpacing: "-0.01em", borderBottom: `1px solid ${C.line}` }}>Extra Strength D-Mannose 1,000mg</h1>
          <p className="mt-4 text-[17px] leading-7"><strong style={{ color: C.dark }}>Pure Bladder & Urinary Tract Support</strong> with 1,000mg of pure D-Mannose per capsule.</p>
          <p className="mt-3 text-[17px] italic">Just 2 daily capsules for clean, everyday urinary tract defense.</p>
          <ul className="mt-4 space-y-3 text-[17px]">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5">
                <span aria-hidden className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] flex-shrink-0" style={{ background: C.coral, color: "#fff" }}>✓</span>{b}
              </li>
            ))}
          </ul>
          <div className="mt-6 py-5 flex items-baseline gap-3" style={{ borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
            <span style={{ fontFamily: serif, fontSize: 22, color: C.coral, fontWeight: 600 }}>${p.total.toFixed(2)}</span>
            <span className="line-through text-sm" style={{ color: C.muted }}>${p.compare.toFixed(2)}</span>
          </div>
          <div id="packages" className="mt-5 flex flex-col gap-3 scroll-mt-24">
            {packages.map((x, i) => {
              const bottles = Number(x.name.replace(/\D/g, "")) || 1;
              const perBottle = x.total / bottles;
              const on = i === pkg;
              return (
                <button key={x.name} onClick={() => setPkg(i)}
                  className={`relative w-full text-left rounded-xl px-5 py-4 flex items-center gap-4 transition-colors ${x.tag ? "mt-2" : ""}`}
                  style={{ background: on ? C.blush : "#fff", border: `1px solid ${on ? C.coral : C.line}` }}>
                  {x.tag && <span className="absolute -top-3 right-4 whitespace-nowrap text-sm font-semibold px-4 py-0.5 rounded-full"
                    style={x.tag === "Most Popular" ? { background: C.coral, color: "#fff", border: `1px solid ${C.coral}` } : { background: C.blush, color: C.coral, border: `1px solid ${C.coral}` }}>{x.tag}</span>}
                  <span className="w-14 h-14 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden" style={{ background: "#fff" }}>
                    <img src={BOTTLE} alt="" className="w-full h-full object-contain" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block" style={{ color: C.dark, fontWeight: 600, fontSize: 18 }}>{x.name}</span>
                    <span className="block text-[15px] mt-0.5">${perBottle.toFixed(2)} / bottle{x.freeShip ? " + Free Shipping" : " + shipping"}</span>
                  </span>
                  <span className="text-right flex-shrink-0 leading-tight">
                    <span className="block" style={{ fontFamily: serif, fontWeight: 600, fontSize: 20, color: C.coral }}>${x.total.toFixed(2)}</span>
                    {x.save && <span className="block text-xs font-semibold mt-1" style={{ color: C.muted }}>{x.save}</span>}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-5 rounded-lg py-2.5 px-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[15px]" style={{ background: "#F3EFEA" }}>
            <span className="inline-flex items-center gap-2" style={{ color: C.coral, fontWeight: 700 }}>
              <span aria-hidden className="w-2 h-2 rounded-full" style={{ background: C.coral }} />Only 7 left in stock
            </span>
            <span style={{ color: C.dark, fontWeight: 600 }}>Ships within 2 days</span>
          </div>
          <CoralBtn className="w-full mt-3 tracking-wide">ADD TO CART | ${p.total.toFixed(2)}</CoralBtn>
          <p className="text-center text-sm mt-2">Try it risk-free for 180 days, love it or get your money back</p>
          <img
            src={paymentIcons.url}
            alt="Accepted payments: American Express, Apple Pay, Diners Club, Discover, Mastercard, Maestro, Shop Pay and Visa"
            className="mt-4 mx-auto block w-full max-w-[520px] h-auto"
            width={1026}
            height={72}
          />
          <div id="details" className="mt-6 space-y-3">
            {specs.map((it, i) => (
              <div key={it.q} className="rounded-lg bg-white" style={{ border: `1px solid ${C.line}` }}>
                <button onClick={() => setFaq(faq === 100 + i ? null : 100 + i)} className="w-full flex justify-between items-center px-5 py-4 text-left" style={{ color: C.dark, fontWeight: 600, fontSize: 17 }}>
                  {it.q}<span style={{ fontSize: 20 }}>{faq === 100 + i ? "−" : "+"}</span>
                </button>
                {faq === 100 + i && <p className="px-5 pb-4 text-[15px] leading-7">{it.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Press */}
      <div style={{ background: C.coral, width: "100%", padding: "24px 40px", minHeight: 72 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", flexWrap: "nowrap", justifyContent: "space-between" }}>
          <p style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.16em", color: "rgba(255,255,255,0.85)", whiteSpace: "nowrap", flexShrink: 0, marginRight: 28, fontWeight: 500 }}>As Featured In</p>
          <div style={{ width: 1, height: 28, background: "rgba(255,255,255,0.25)", flexShrink: 0, marginRight: 40 }} />
          <div style={{ display: "flex", alignItems: "center", flexWrap: "nowrap", gap: 64, flex: 1, overflow: "hidden" }}>
            {[
              "https://healthlabsnutra.com/d-mannose-26/Womens-Health.png",
              "https://healthlabsnutra.com/d-mannose-26/Cosmopolitan.png",
              "https://healthlabsnutra.com/d-mannose-26/Healthline.svg.png",
              "https://healthlabsnutra.com/d-mannose-26/Prevention.png",
              "https://healthlabsnutra.com/d-mannose-26/Shape.png",
            ].map((url) => (
              <img key={url} src={url} alt="" style={{ height: 22, width: "auto", display: "block", flexShrink: 0, filter: "brightness(0) invert(1) opacity(0.9)" }} />
            ))}
          </div>
        </div>
      </div>

      {/* 5 Benefits wheel */}
      <section id="benefits" style={{ background: C.blush }} className="py-16 md:py-24">
        <div className="max-w-[1150px] mx-auto px-5 md:px-10">
          <H2>The natural way to keep your bladder<br className="hidden md:block" /> clean, calm and protected.</H2>
          <div className="mt-12 grid md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-14 items-center">
            <div className="space-y-5 order-2 md:order-1">{benefitsL.map((b) => <Benefit key={b.t} b={b} align="left" />)}</div>
            <div className="order-1 md:order-2 mx-auto w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden">
              <img src={cranberryImg.url} alt="D-Mannose with cranberries" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-5 order-3">{benefitsR.map((b) => <Benefit key={b.t} b={b} align="right" />)}</div>
          </div>
        </div>
      </section>

      <Wave from={C.blush} to={C.off} />
      {/* 6 Reviews */}
      <section id="reviews" className="py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-5 md:px-10">
          <p className="text-center text-[17px] mb-2">Over 2,800+ 5-Star Reviews</p>
          <H2>See what thousands of women are saying</H2>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {reviews.map((r) => (
              <div key={r.n} className="bg-white rounded-xl p-6" style={{ border: `1px solid ${C.line}` }}>
                <div className="flex justify-between text-[17px]"><span style={{ color: C.coral, fontWeight: 600 }}>{r.n}</span><span style={{ color: "#2E8B2E" }}>✓ Verified</span></div>
                <div className="mt-1"><Stars /></div>
                <p className="mt-3 text-[17px] leading-7">{r.t}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8"><a href="#reviews" className="text-[17px] underline font-semibold" style={{ color: C.dark }}>SEE ALL REVIEWS</a></div>
        </div>
      </section>

      {/* 8 Comparison */}
      <section id="compare" className="pdp-v4-comparison py-16 md:py-24 text-foreground">
        <div className="max-w-[760px] mx-auto px-5">
          <H2>HealthLabs Nutra vs. Others</H2>
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)_70px_60px] sm:grid-cols-[minmax(0,1fr)_120px_100px] items-stretch">
            <div />
            <div className="flex items-end justify-center pb-3">
              <img src={pouchPhoto.url} alt="UriRose D-Mannose pouch" className="relative z-10 h-20 sm:h-24 w-full object-contain" loading="lazy" />
            </div>
            <div className="flex items-end justify-center pb-4 text-[18px] sm:text-[20px] font-medium">Others</div>
            {compare.map((r, i) => (
              <div key={r} className="contents">
                <div className={`bg-secondary border-l border-t border-border py-4 px-3 sm:px-5 text-[18px] sm:text-[20px] leading-snug font-medium flex items-center ${i === 0 ? "rounded-tl-lg" : i === compare.length - 1 ? "rounded-bl-lg border-b" : ""}`}>{r}</div>
                <div className={`relative flex items-center justify-center bg-primary text-primary-foreground border-x-2 border-x-ring border-t border-t-primary-foreground/30 ${i === 0 ? "before:absolute before:-top-5 before:-inset-x-[2px] before:h-5 before:bg-primary before:border-2 before:border-b-0 before:border-ring before:rounded-t-lg" : i === compare.length - 1 ? "rounded-b-lg border-b-2 border-b-ring" : ""}`}>
                  <span aria-label="Included" className="w-7 h-7 rounded-full bg-primary-foreground text-primary flex items-center justify-center"><Check className="w-4 h-4" strokeWidth={3} /></span>
                </div>
                <div className={`bg-secondary flex items-center justify-center border-t border-r border-border text-foreground ${i === 0 ? "rounded-tr-lg" : i === compare.length - 1 ? "rounded-br-lg border-b" : ""}`}>
                  <span aria-label="Not included" className="w-7 h-7 rounded-full bg-foreground text-primary-foreground flex items-center justify-center"><X className="w-4 h-4" strokeWidth={2.5} /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ComparisonAlternate features={compare} />

      <Wave from={C.off} to={C.blush} flip />
      {/* 9 FAQ */}
      <section id="faq" style={{ background: C.blush }} className="py-16 md:py-24">
        <div className="max-w-[760px] mx-auto px-5">
          <H2>Frequently Asked Questions</H2>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="bg-white rounded-lg px-5" style={{ border: `1px solid ${C.line}` }}>
                <button onClick={() => setFaq(faq === i ? null : i)} className="w-full flex justify-between items-center py-4 text-left text-[17px]" style={{ color: C.dark, fontWeight: 500 }}>
                  {f.q}<span style={{ color: C.coral, fontSize: 20 }}>{faq === i ? "−" : "+"}</span>
                </button>
                <div style={{ maxHeight: faq === i ? 300 : 0, overflow: "hidden", transition: "max-height .35s ease" }}><p className="pb-4 text-[17px] leading-7">{f.a}</p></div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8"><CoralBtn className="rounded-full">GET YOUR D-MANNOSE NOW</CoralBtn></div>
        </div>
      </section>

      <Wave from={C.blush} to={C.off} />
      {/* 10 Split promo */}
      <section className="pdp-v2-offer py-16 md:py-20 px-5 bg-card text-card-foreground">
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="min-w-0 flex flex-col justify-center">
            <h3 className="text-center text-primary text-[30px] md:text-[36px] leading-tight font-medium tracking-normal" style={{ fontFamily: serif }}>Special Offer On Now!</h3>
            <p className="mt-5 text-center text-[18px] leading-7">Feel like yourself again with HealthLabs Nutra D-Mannose, backed by our 180-day money-back guarantee.</p>
            <p className="mt-8 text-[18px] font-semibold">Choose your package and get:</p>
            <ul className="mt-4 pl-6 list-disc space-y-2 text-[18px] leading-7">
              <li>Pure D-Mannose for bladder and urinary tract support</li>
              <li>Bundle savings on Buy 3 and Buy 6</li>
              <li>Free shipping on 3 or more bottles</li>
              <li>A 180-day money-back guarantee</li>
            </ul>
            <Button
              className="mt-6 w-full h-auto min-h-14 py-4 px-4 text-[18px] font-semibold rounded-full"
              onClick={() => document.getElementById("packages")?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                block: "start",
              })}
            >BUY NOW AND SAVE</Button>
          </div>
          <div className="min-w-0 rounded-lg overflow-hidden">
            <img src={lifestylePhoto.url} alt="Woman holding a bottle of D-Mannose" className="block w-full h-auto" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 11 Footer */}
      <footer style={{ background: "#E8E4E0", color: C.text, borderTop: `1px solid ${C.coral}33` }} className="py-12 px-5">
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-3 gap-8 text-[17px]">
          <img src={logo} alt="HealthLabs Nutra" className="h-11 w-auto" />
          <div className="space-y-1"><div style={{ color: C.dark, fontWeight: 600 }}>Quick Links</div><div>Returns & Refunds</div><div>Shipping</div><div>Contact</div></div>
          <div><div style={{ color: C.dark, fontWeight: 600 }}>180-Day Money-Back Guarantee</div><div className="mt-1">Made in Canada</div><div className="mt-3 tracking-wide">VISA · MC · AMEX · PayPal</div></div>
        </div>
        <p className="text-center text-sm mt-10 opacity-70">© 2026 HealthLabs Nutra. These statements have not been evaluated by Health Canada.</p>
      </footer>
    </div>
  );
}
