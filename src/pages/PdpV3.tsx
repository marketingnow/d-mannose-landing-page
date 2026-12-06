import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import uriRoseLogo from "@/assets/uri-rose-logo.png.asset.json";
import pouch from "@/assets/urirose-powder-offer-pouch.png.asset.json";
import mainPhoto from "@/assets/urirose-powder-cranberries-main.png.asset.json";
import pouch2Pack from "@/assets/urirose-2-pouches.png.asset.json";
import pouch3Pack from "@/assets/urirose-3-pouches.png.asset.json";
import paymentIcons from "@/assets/payment-icons.webp.asset.json";
import kitchenLifestyle from "@/assets/urirose-kitchen-lifestyle.png.asset.json";
import ComparisonAlternate from "@/components/ComparisonAlternate";
import PowderBenefitsVariation from "@/components/PowderBenefitsVariation";
import PowderBenefitsLayouts from "@/components/PowderBenefitsLayouts";
import { Button } from "@/components/ui/button";

const C = { coral: "#A33440", coralHover: "#8C2B36", deep: "#7A2730", off: "#FAF8F6", blush: "#FBF0EE", text: "hsl(var(--product-body))", muted: "#6E655E", dark: "#1C1C1C", line: "#E8E4E0" };
const serif = "'Clash Grotesk', 'Satoshi', sans-serif";

function Wave({ from, to }: { from: string; to: string; flip?: boolean }) {
  return (
    <div aria-hidden style={{ background: to, borderTop: `1px solid ${C.coral}33`, marginTop: -1 }} />
  );
}
const BOTTLE = pouch.url;

const images = [
  { src: mainPhoto.url, label: "UriRose D-Mannose Powder with cranberries" },
  { src: "", label: "Supplement Facts" },
  { src: "", label: "Scoop & serving" },
  { src: "", label: "Quality seals" },
  { src: "", label: "Lifestyle" },
];

const packages = [
  { name: "Buy 1", count: 1, total: 49.00, compare: 59.99, tag: "", freeShip: false, image: pouch.url },
  { name: "Buy 2 + Free Gift", count: 2, total: 89.00, compare: 119.97, tag: "Most Popular", freeShip: true, image: pouch2Pack.url },
  { name: "Buy 3 + Free Gift", count: 3, total: 119.00, compare: 179.94, tag: "Best Seller", freeShip: true, image: pouch3Pack.url },
];

const bullets = [
  "Supports a clean, healthy urinary tract",
  "Helps flush unwanted bacteria naturally",
  "2,000mg pure D-Mannose per scoop, no fillers",
  "Quick-dissolve powder, vegan, non-GMO, gluten-free",
];

const tabs = {
  Ingredients: ["D-Mannose (pure), 2,000mg per serving", "200g pouch · 100 servings", "Vegan, non-GMO, gluten-free, no fillers or sweeteners"],
  Guarantee: ["180-day money-back guarantee", "Full refund, even if the bottle is empty", "Ships within 24 hours from Canada"],
  "How to use": ["Daily: 1 scoop (2,000mg) stirred into water", "Acute support: 1 scoop 2-3 times daily", "Ask your doctor if pregnant or on medication"],
};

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
  { n: "Sarah M.", t: "Dissolves in seconds, tastes light, and it finally broke my cycle of antibiotics. I recommend it to all my friends." },
  { n: "Jennifer L.", t: "I keep a bottle at home and one in my travel bag. Total peace of mind wherever I go." },
];

const compare = ["Pure D-Mannose, No Fillers", "Gentle on Gut Flora", "Safe for Daily Use", "Third-Party Lab Tested", "180-Day Guarantee"];

const faqs = [
  { q: "How often should I take it?", a: "For daily support, stir 1 scoop into a glass of water once a day. For acute support, 1 scoop 2-3 times daily for a few days." },
  { q: "How soon will I notice a difference?", a: "Many women feel supported within 24-48 hours; consistent daily use gives the best long-term results." },
  { q: "Is it safe to take every day?", a: "D-Mannose is a naturally occurring sugar that is well tolerated for daily use. Ask your doctor if you have a medical condition." },
  { q: "What's in each scoop?", a: "2,000mg of pure D-Mannose powder, no fillers, sweeteners, gluten, dairy or artificial additives. It dissolves quickly with a light, naturally sweet taste." },
  { q: "How does the 180-day guarantee work?", a: "Contact us within 180 days of purchase for a full refund, no questions asked, even if the bottle is empty." },
];

const Stars = () => <span style={{ color: C.coral, letterSpacing: 2 }}>★★★★★</span>;
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-center" style={{ fontFamily: serif, fontSize: "clamp(30px,4.5vw,44px)", color: C.dark, lineHeight: 1.1, fontWeight: 500, letterSpacing: 0 }}>{children}</h2>
);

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

export default function PdpV3() {
  useEffect(() => {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = "https://api.fontshare.com/v2/css?f[]=clash-grotesk@variable&f[]=satoshi@variable&display=swap";
    document.head.appendChild(fontLink);
    return () => fontLink.remove();
  }, []);

  const [img, setImg] = useState(0);
  const [pkg, setPkg] = useState(1);
  const [detail, setDetail] = useState<keyof typeof tabs | null>(null);
  const [faq, setFaq] = useState<number | null>(null);
  const p = packages[pkg];

  return (
    <div style={{ background: C.off, color: C.text, fontFamily: "'Satoshi', 'Plus Jakarta Sans', sans-serif", fontSize: 17 }}>
      {/* 2 Header */}
      <header className="sticky top-0 z-40 backdrop-blur" style={{ background: "rgba(250,248,246,.92)", borderBottom: `1px solid ${C.line}` }}>
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-10 h-20 flex items-center justify-between">
          <Link to="/"><img src={uriRoseLogo.url} alt="UriRose" className="h-10 md:h-12 w-auto" /></Link>
          <nav className="hidden md:flex gap-8 text-[17px]" style={{ color: C.dark }}>
            <a href="#benefits">Benefits</a><a href="#reviews">Reviews</a><a href="#compare">Compare</a><a href="#faq">FAQ</a>
          </nav>
          <span aria-label="Cart" className="text-xl">🛒</span>
        </div>
      </header>

      {/* 3 Buy box */}
      <div className="bg-card">
      <section className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-10 py-8 md:py-12 grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <div>
          <div className="relative aspect-square overflow-hidden flex items-center justify-center bg-card">
            {images[img].src ? <img src={images[img].src} alt={images[img].label} className="w-full h-full object-contain" />
              : <span style={{ color: C.coral, fontSize: 14 }}>IMAGE: {images[img].label}</span>}
            {(["‹", "›"] as const).map((a, k) => (
              <button key={a} aria-label={k ? "Next image" : "Previous image"} onClick={() => setImg((img + (k ? 1 : images.length - 1)) % images.length)}
                className={`absolute top-1/2 -translate-y-1/2 ${k ? "right-3" : "left-3"} w-10 h-10 rounded-full text-2xl flex items-center justify-center`}
                style={{ background: "#fff", color: C.dark, border: `1px solid ${C.line}` }}>{a}</button>
            ))}
          </div>
          <div className="flex gap-3 mt-4 overflow-x-auto">
            {images.map((im, i) => (
              <button key={i} onClick={() => setImg(i)} className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden flex items-center justify-center text-xs p-0"
                style={{ background: C.blush, border: `2px solid ${i === img ? C.coral : "transparent"}`, color: C.coral }}>
                {im.src ? <img src={im.src} alt={im.label} className="w-full h-full object-cover" /> : im.label}
              </button>
            ))}
          </div>
          </div>
          <div className="mt-5 rounded-xl p-5 bg-card border-4 border-[hsl(var(--surface-alt))]">
            <div className="flex justify-between items-center text-[17px]">
              <span style={{ color: C.dark, fontWeight: 600 }}>Michelle T. <span style={{ color: "#2E8B2E", fontWeight: 400 }}>✓ Verified</span></span><Stars />
            </div>
            <p className="italic mt-2 text-[17px] leading-7">"After years of recurring UTIs and rounds of antibiotics, this is the only thing that's kept me feeling normal. I won't go without it."</p>
          </div>
        </div>

        <div className="pdp-v3-purchase min-w-0">
          <a href="#reviews" className="inline-flex flex-wrap items-center gap-2 rounded-full bg-[hsl(var(--surface-alt))] px-4 py-1.5 text-sm font-semibold text-foreground"><Stars /><span>4.9/5 (2,847 Reviews)</span></a>
          <h1 className="mt-4 pb-4 border-b border-border whitespace-nowrap text-[17px] min-[375px]:text-[19px] sm:text-[28px] md:text-[26px] xl:text-[32px]" style={{ fontFamily: serif, color: C.dark, lineHeight: 1.1, fontWeight: 500, letterSpacing: 0 }}>D-Mannose Powder 2,000mg</h1>
          <p className="mt-4 text-[17px] leading-7 font-semibold text-[hsl(var(--product-body))]">Pure Bladder & Urinary Tract Support</p>
          <ul aria-label="Powder benefits" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[17px] leading-snug">
            {bullets.map((b) => <li key={b} className="min-w-0 flex items-start gap-2"><span aria-hidden className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">✓</span><span>{b}</span></li>)}
          </ul>
          <div className="mt-6 py-5 flex items-baseline gap-3 border-y border-border">
            <span className="text-[22px] text-primary font-semibold" style={{ fontFamily: serif }}>${p.total.toFixed(2)}</span>
            <span className="line-through text-sm text-muted-foreground">${p.compare.toFixed(2)}</span>
          </div>
          <div id="packages" aria-label="Pouch packages" className="mt-5 scroll-mt-24 flex flex-col gap-3">
            <span id="deal" className="block h-0 scroll-mt-24" aria-hidden />
            {packages.map((x, i) => {
              const savings = (x.compare - x.total).toFixed(2);
              const on = i === pkg;
              return (
                <Button key={x.name} variant="ghost" aria-label={x.name} aria-pressed={on} onClick={() => setPkg(i)}
                  className={`relative w-full h-auto min-h-28 text-left whitespace-normal rounded-lg px-3 sm:px-5 py-4 flex items-center gap-3 sm:gap-4 border hover:bg-[hsl(var(--surface-alt))] hover:text-foreground ${x.tag ? "mt-2" : ""} ${on ? "bg-[hsl(var(--surface-alt))] border-primary" : "bg-card border-border"}`}>
                  {x.tag && <span className={`absolute -top-3 right-4 whitespace-nowrap text-sm font-semibold px-3 py-0.5 rounded-full border border-primary ${i === 1 ? "bg-primary text-primary-foreground" : "bg-[hsl(var(--surface-alt))] text-primary"}`}>{x.tag}</span>}
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg shrink-0 flex items-center justify-center overflow-hidden bg-card">
                    <img src={x.image} alt={`${x.count} ${x.count === 1 ? "pouch" : "pouches"} of UriRose D-Mannose Powder`} width={80} height={80} className="w-full h-full object-contain" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-foreground font-semibold text-[18px] leading-snug">Buy {x.count}{x.count > 1 && <span className="text-primary"> + Free Gift</span>}</span>
                    <span className="block text-sm leading-snug mt-2 text-muted-foreground">You save ${savings}</span>
                    {x.freeShip && <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold leading-snug text-primary"><span aria-hidden>✓</span>Free Shipping</span>}
                  </span>
                  <span className="text-right shrink-0 leading-tight">
                    <span className="block text-primary font-semibold text-[20px]" style={{ fontFamily: serif }}>${x.total.toFixed(2)}</span>
                    <span className="block text-muted-foreground text-[17px] line-through mt-1">${x.compare.toFixed(2)}</span>
                  </span>
                </Button>
              );
            })}
          </div>
          <div className="mt-5 rounded-lg py-2.5 px-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[15px] bg-[hsl(var(--surface-warm))]">
            <span className="inline-flex items-center gap-2" style={{ color: C.coral, fontWeight: 700 }}>
              <span aria-hidden className="w-2 h-2 rounded-full" style={{ background: C.coral }} />
              Only 7 left in stock
            </span>
            <span className="text-foreground font-semibold">Ships within 2 days</span>
          </div>
          <CoralBtn className="w-full mt-3 tracking-wide">ADD TO CART · ${p.total.toFixed(2)}</CoralBtn>
          <p className="text-center text-sm mt-2">🛡️ Try it risk-free for 180 days, love it or get your money back</p>
          <img src={paymentIcons.url} alt="Accepted payments: American Express, Apple Pay, Diners Club, Discover, Mastercard, Maestro, Shop Pay and Visa" className="mt-4 mx-auto block w-full max-w-[520px] h-auto" width={1026} height={72} />
          <div id="details" className="mt-6 space-y-3">
            {(Object.keys(tabs) as (keyof typeof tabs)[]).map((t) => (
              <div key={t} className="rounded-lg bg-card border border-border">
                <Button variant="ghost" aria-expanded={detail === t} aria-controls={`powder-detail-${t.replace(/ /g, "-")}`}
                  onClick={() => setDetail(detail === t ? null : t)}
                  className="w-full h-auto justify-between px-5 py-4 text-left text-[17px] font-semibold text-card-foreground whitespace-normal hover:bg-card hover:text-card-foreground">
                  {t}<span aria-hidden className="text-[20px]">{detail === t ? "−" : "+"}</span>
                </Button>
                {detail === t && <ul id={`powder-detail-${t.replace(/ /g, "-")}`} className="px-5 pb-4 space-y-1.5 text-[15px] leading-7 text-foreground">
                  {tabs[t].map((line) => <li key={line}>{line}</li>)}
                </ul>}
              </div>
            ))}
          </div>
        </div>
      </section>

      </div>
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
            <div className="order-1 md:order-2 mx-auto w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden flex items-center justify-center bg-white" style={{ border: `1px solid ${C.line}`, boxShadow: "0 14px 30px rgba(61,31,45,0.10)" }}>
              <img src={BOTTLE} alt="UriRose D-Mannose Powder pouch" className="w-full h-full object-contain p-5" />
            </div>
            <div className="space-y-5 order-3">{benefitsR.map((b) => <Benefit key={b.t} b={b} align="right" />)}</div>
          </div>
        </div>
      </section>

      <PowderBenefitsVariation pouchUrl={pouch.url} />
      {(["split", "bento", "center"] as const).map((layout) => <PowderBenefitsLayouts key={layout} layout={layout} pouchUrl={pouch.url} photoUrl={mainPhoto.url} />)}
      <PowderBenefitsLayouts layout="editorial-center" pouchUrl={pouch.url} photoUrl={mainPhoto.url} />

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
      <ComparisonAlternate features={compare} pouchUrl={pouch.url} overlapPouch />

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
          <div className="text-center mt-8"><CoralBtn className="rounded-full">GET YOUR D-MANNOSE POWDER</CoralBtn></div>
        </div>
      </section>

      <Wave from={C.blush} to={C.off} />
      {/* 10 Split promo */}
      <section aria-labelledby="powder-offer-title" className="pdp-v2-offer py-16 md:py-20 px-5 bg-card text-[hsl(var(--product-body))]">
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="min-w-0 flex flex-col justify-center [container-type:inline-size]">
            <h3 id="powder-offer-title" className="text-center text-primary text-[30px] md:text-[36px] leading-tight font-medium tracking-normal" style={{ fontFamily: "'Clash Grotesk', 'Satoshi', sans-serif" }}>Special Offer On Now!</h3>
            <p className="mt-5 text-center text-[18px] leading-7">Feel like yourself again with UriRose D-Mannose Powder, backed by our 180-day money-back guarantee.</p>
            <p className="mt-8 text-[18px] font-semibold">Choose your package and get:</p>
            <ul className="mt-4 pl-6 list-disc space-y-2 text-[18px] leading-7">
              <li className="whitespace-nowrap text-[min(3.5cqi,18px)]">D-Mannose powder for bladder and urinary tract support</li>
              <li>Bundle savings and a free gift on 2 and 3 pouches</li>
              <li>Free shipping on 2 or more pouches</li>
              <li>A 180-day money-back guarantee</li>
            </ul>
            <Button
              className="mt-6 w-full h-auto min-h-14 py-4 px-4 text-[clamp(13px,4cqi,18px)] font-semibold rounded-full whitespace-nowrap"
              onClick={() => document.getElementById("packages")?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                block: "start",
              })}
            >BUY NOW AND SAVE UP TO 60%</Button>
          </div>
          <div className="min-w-0 rounded-lg overflow-hidden">
            <img src={kitchenLifestyle.url} alt="Woman holding UriRose D-Mannose Powder in a bright kitchen" className="block w-full h-auto" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 11 Footer */}
      <footer style={{ background: "#E8E4E0", color: C.text, borderTop: `1px solid ${C.coral}33` }} className="py-12 px-5">
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-3 gap-8 text-[17px]">
          <img src={uriRoseLogo.url} alt="UriRose" className="h-11 w-auto" />
          <div className="space-y-1"><div style={{ color: C.dark, fontWeight: 600 }}>Quick Links</div><div>Returns & Refunds</div><div>Shipping</div><div>Contact</div></div>
          <div><div style={{ color: C.dark, fontWeight: 600 }}>180-Day Money-Back Guarantee</div><div className="mt-1">Made in Canada</div><div className="mt-3 tracking-wide">VISA · MC · AMEX · PayPal</div></div>
        </div>
        <p className="text-center text-sm mt-10 opacity-70">© 2026 UriRose. These statements have not been evaluated by Health Canada.</p>
      </footer>
    </div>
  );
}
