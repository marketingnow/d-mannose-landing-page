import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const C = { coral: "#C8564E", coralHover: "#B44B43", off: "#FAF8F6", blush: "#FBF0EE", text: "#4A4540", dark: "#1C1C1C", line: "#E8E4E0" };
const serif = "'Cormorant Garamond', serif";

const images = [
  { src: "https://healthlabsnutra.com/d-mannose-26/offer-caps-1.png", label: "Bottle front" },
  { src: "", label: "Supplement Facts" },
  { src: "", label: "Capsule size" },
  { src: "", label: "Quality seals" },
  { src: "", label: "Lifestyle" },
];

const packages = [
  { name: "1 Bottle", supply: "60 Day Supply", per: "$29.99 / bottle", total: "$29.99", save: "", tag: "" },
  { name: "3 Bottles", supply: "180 Day Supply", per: "$23.33 / bottle", total: "$69.99", save: "Save 22% · Free Shipping", tag: "Most Popular" },
  { name: "6 Bottles", supply: "360 Day Supply", per: "$19.99 / bottle", total: "$119.99", save: "Save 33% · Free Shipping", tag: "Best Value" },
];

const specs = [
  { q: "Supplement Facts & Ingredients", a: "Each serving (2 capsules) provides 2,000mg pure D-Mannose. Vegetable cellulose capsule. No fillers, sweeteners, gluten, dairy or artificial additives. Vegan and non-GMO." },
  { q: "How to Take", a: "Daily support: 2 capsules daily with a full glass of water. Acute support: up to 2 capsules 2–3 times daily for a few days. Consult your healthcare provider if pregnant, nursing or on medication." },
  { q: "Purity & Testing", a: "Third-party lab tested for purity, potency and heavy metals. Manufactured in a GMP-compliant facility in Canada." },
  { q: "Shipping & 180-Day Guarantee", a: "Orders ship within 24 hours. Try it for a full 180 days — if you're not satisfied, return it for a full refund, even if the bottle is empty." },
];

const steps = [
  { n: "01", t: "Binds", d: "D-Mannose attaches to E. coli bacteria before they can grip the bladder wall." },
  { n: "02", t: "Flushes", d: "Bound bacteria are flushed out naturally when you urinate." },
  { n: "03", t: "Protects", d: "No antibiotics, no gut disruption — safe for daily ongoing use." },
];

const reviews = [
  { n: "Rachel K.", t: "Three months in and not a single UTI. I used to get them every few weeks." },
  { n: "Sarah M.", t: "Easy to swallow, no taste, and it finally broke my cycle of antibiotics." },
  { n: "Jennifer L.", t: "I keep a bottle at home and one in my travel bag. Total peace of mind." },
];

const faqs = [
  { q: "How soon will I notice a difference?", a: "Many women feel supported within 24–48 hours; consistent daily use gives the best long-term results." },
  { q: "Is it safe to take every day?", a: "D-Mannose is a naturally occurring sugar that is well tolerated for daily use. Ask your doctor if you have a medical condition." },
  { q: "How does the 180-day guarantee work?", a: "Contact us within 180 days of purchase for a full refund — no questions asked." },
];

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

export default function Pdp() {
  const [img, setImg] = useState(0);
  const [pkg, setPkg] = useState(1);
  const [qty, setQty] = useState(1);
  const cta = (
    <button className="w-full py-4 text-base font-semibold transition-colors" style={{ background: C.coral, color: "#fff", borderRadius: 6 }}
      onMouseEnter={(e) => (e.currentTarget.style.background = C.coralHover)} onMouseLeave={(e) => (e.currentTarget.style.background = C.coral)}>
      Add to Cart — {packages[pkg].total}
    </button>
  );

  return (
    <div style={{ background: C.off, color: C.text, fontFamily: "'DM Sans', sans-serif" }} className="pb-24 md:pb-0">
      <header className="sticky top-0 z-40 backdrop-blur" style={{ background: "rgba(250,248,246,.9)", borderBottom: `1px solid ${C.line}` }}>
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
          <Link to="/"><img src={logo} alt="HealthLabs Nutra" className="h-12 w-auto" /></Link>
          <nav className="hidden md:flex gap-8 text-sm" style={{ color: C.dark }}>
            <a href="#details">Details</a><a href="#how">How It Works</a><a href="#reviews">Reviews</a><a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      {/* Buy box */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-10 py-10 md:py-16 grid md:grid-cols-2 gap-10 md:gap-16">
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden flex items-center justify-center" style={{ background: C.blush }}>
            {images[img].src ? <img src={images[img].src} alt={images[img].label} className="w-full h-full object-contain" />
              : <span style={{ color: C.coral, fontSize: 14 }}>IMAGE — {images[img].label}</span>}
          </div>
          <div className="grid grid-cols-5 gap-2 mt-3">
            {images.map((im, i) => (
              <button key={i} onClick={() => setImg(i)} className="aspect-square rounded-lg overflow-hidden flex items-center justify-center text-[10px] p-1"
                style={{ background: C.blush, border: `2px solid ${i === img ? C.coral : "transparent"}`, color: C.coral }}>
                {im.src ? <img src={im.src} alt={im.label} className="w-full h-full object-contain" /> : im.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[.15em] mb-2" style={{ color: C.coral, fontWeight: 600 }}>HealthLabs Nutra</p>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(32px,4vw,44px)", color: C.dark, lineHeight: 1.1, fontWeight: 500 }}>Extra Strength D-Mannose 1,000mg</h1>
          <p className="mt-1" style={{ fontFamily: serif, fontStyle: "italic", fontSize: 20, color: C.coral }}>Pure Bladder & Urinary Tract Support</p>
          <a href="#reviews" className="flex items-center gap-2 mt-3 text-sm"><span style={{ color: C.coral }}>★★★★★</span><span>4.9 out of 5 — 2,847 reviews</span></a>
          <p className="mt-4 text-[15px] leading-7">Pure D-Mannose at the clinical 2,000mg daily dose. No fillers, no sweeteners, no gut disruption. Just the ingredient that works.</p>

          <div className="mt-6 space-y-3">
            {packages.map((p, i) => (
              <button key={p.name} onClick={() => setPkg(i)} className="relative w-full flex items-center justify-between rounded-xl px-5 py-4 text-left transition-colors"
                style={{ background: i === pkg ? C.blush : "#fff", border: `2px solid ${i === pkg ? C.coral : C.line}` }}>
                {p.tag && <span className="absolute -top-2.5 right-4 text-[11px] font-semibold px-2.5 py-0.5 rounded-full" style={{ background: C.coral, color: "#fff" }}>{p.tag}</span>}
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full flex-shrink-0" style={{ border: `2px solid ${C.coral}`, background: i === pkg ? C.coral : "transparent", boxShadow: "inset 0 0 0 2px #fff" }} />
                  <div>
                    <div style={{ color: C.dark, fontWeight: 600 }}>{p.name} <span style={{ fontWeight: 400, color: C.text }}>— {p.supply}</span></div>
                    <div className="text-xs mt-0.5">{p.per}{p.save && <span style={{ color: "#2E8B2E" }}> · {p.save}</span>}</div>
                  </div>
                </div>
                <div style={{ fontFamily: serif, fontSize: 24, color: C.dark, fontWeight: 600 }}>{p.total}</div>
              </button>
            ))}
          </div>

          <div className="flex gap-3 mt-5 items-stretch">
            <div className="flex items-center rounded-md" style={{ border: `1px solid ${C.line}`, background: "#fff" }}>
              <button aria-label="Decrease quantity" className="px-3 h-full" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span className="w-8 text-center" style={{ color: C.dark }}>{qty}</span>
              <button aria-label="Increase quantity" className="px-3 h-full" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <div className="flex-1">{cta}</div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5 text-xs text-center">
            {["↩ 180-Day Money-Back Guarantee", "📦 Ships in 24 Hrs from Canada", "🔒 Secure Checkout"].map((t) => (
              <div key={t} className="rounded-lg px-2 py-3" style={{ background: "#fff", border: `1px solid ${C.line}` }}>{t}</div>
            ))}
          </div>

          <div id="details" className="mt-8"><Accordion items={specs} /></div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" style={{ background: C.blush }} className="py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-5 md:px-10">
          <h2 className="text-center mb-10" style={{ fontFamily: serif, fontSize: "clamp(30px,4vw,42px)", color: C.dark }}>How D-Mannose Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="bg-white rounded-xl p-7" style={{ borderTop: `3px solid ${C.coral}` }}>
                <div style={{ fontFamily: serif, fontSize: 48, color: C.coral, opacity: .65 }}>{s.n}</div>
                <h3 className="mt-2 mb-2" style={{ fontFamily: serif, fontSize: 24, color: C.dark }}>{s.t}</h3>
                <p className="text-sm leading-6">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-5 md:px-10">
          <h2 className="text-center" style={{ fontFamily: serif, fontSize: "clamp(30px,4vw,42px)", color: C.dark }}>Real Women. Real Relief.</h2>
          <p className="text-center mt-2 mb-10"><span style={{ color: C.coral }}>★★★★★</span> 4.9 out of 5 — 2,847 reviews</p>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r.n} className="bg-white rounded-xl p-6" style={{ border: `1px solid ${C.line}` }}>
                <div style={{ color: C.coral }}>★★★★★</div>
                <p className="italic my-3 text-[15px] leading-7" style={{ color: C.dark }}>"{r.t}"</p>
                <div className="text-xs flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ background: "#2E8B2E" }} />{r.n} — Verified Purchase</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ background: C.blush }} className="py-16 md:py-24">
        <div className="max-w-[760px] mx-auto px-5 md:px-10">
          <h2 className="text-center mb-8" style={{ fontFamily: serif, fontSize: "clamp(30px,4vw,42px)", color: C.dark }}>Questions, Answered</h2>
          <Accordion items={faqs} />
        </div>
      </section>

      <footer style={{ background: C.dark, color: "#bbb" }} className="py-10 text-center text-sm">
        <img src={logo} alt="HealthLabs Nutra" className="h-12 w-auto mx-auto mb-3" />
        Made in Canada · 180-Day Money-Back Guarantee
      </footer>

      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 p-3 flex items-center gap-3" style={{ background: "#fff", borderTop: `1px solid ${C.line}` }}>
        <div className="text-xs"><div style={{ color: C.dark, fontWeight: 600 }}>{packages[pkg].name}</div>{packages[pkg].total}</div>
        <div className="flex-1">{cta}</div>
      </div>
    </div>
  );
}
