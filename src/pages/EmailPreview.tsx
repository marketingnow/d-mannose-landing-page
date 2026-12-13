import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Monitor, Smartphone, ShieldCheck, Sparkles, Package, Star, Check, Heart } from "lucide-react";
import logo from "@/assets/uri-rose-logo.png";
import pouches from "@/assets/urirose-2-pouches.png";
import healthLabsLogo from "@/assets/logo.png";
import pouch from "@/assets/urirose-dmannose-pouch-cutout-v2.webp";

export default function EmailPreview() {
  const [params, setParams] = useSearchParams();
  const mobile = params.get("device") === "mobile";
  const setDevice = (device: string) => setParams(previous => {
    previous.set("device", device);
    return previous;
  });

  return (
    <main className="email-preview min-h-screen bg-secondary font-body text-foreground">
      <header className="border-b border-border bg-card px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-5">
          <div>
            <Link to="/pdp-v3" className="mb-2 inline-flex items-center gap-2 text-xs text-muted-foreground"><ArrowLeft size={14} /> Back to powder page</Link>
            <h1 className="text-xl font-semibold">Abandoned checkout <span className="text-muted-foreground">/ Email 01</span></h1>
          </div>
          <div className="flex gap-1 rounded-lg border border-border bg-secondary p-1" aria-label="Preview size">
            <button onClick={() => setDevice("desktop")} aria-pressed={!mobile} className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm ${!mobile ? "bg-card shadow-sm" : "text-muted-foreground"}`}><Monitor size={16} /> Desktop</button>
            <button onClick={() => setDevice("mobile")} aria-pressed={mobile} className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm ${mobile ? "bg-card shadow-sm" : "text-muted-foreground"}`}><Smartphone size={16} /> Mobile</button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[720px] px-3 py-8 md:px-8 md:py-12">
        <div className="mb-6 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>01 · A gentle reminder</span><span>Design preview · Not sending</span>
        </div>
        <section aria-label="Email design preview" className={`mx-auto w-full overflow-hidden rounded-xl border border-border bg-card shadow-lift ${mobile ? "max-w-[375px]" : "max-w-[600px]"}`}>
          <div className="border-b border-border bg-card px-5 py-4 text-xs leading-relaxed md:px-7">
            <p><span className="text-muted-foreground">From:</span> UriRose</p>
            <p className="mt-1 font-semibold">Your daily scoop is waiting</p>
            <p className="mt-1 text-muted-foreground">A little reminder, and a little peace of mind.</p>
          </div>

          <article aria-label="UriRose email" className="email-message bg-card text-card-foreground">
            <div className="flex justify-center px-6 pb-8 pt-9"><img src={logo} alt="UriRose" className="h-10 w-[150px] object-contain" /></div>
            <div className="px-[clamp(24px,6vw,48px)] text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">A moment for your daily routine</p>
              <h2 className="mb-4 mt-4 font-display text-[46px] font-medium leading-[1.02]">A little reminder.<br /><span className="italic text-primary">Just for you.</span></h2>
              <p className="mx-auto max-w-[410px] text-[14px] leading-6 text-foreground">Life gets busy. If you stepped away from checkout, here's a little reminder of what caught your eye.</p>
            </div>

            <div className="mx-[clamp(24px,6vw,48px)] mb-7 mt-7 rounded-xl border border-border bg-surface-alt px-5 pb-6 pt-4 text-center">
              <img src={pouches} alt="Two UriRose D-Mannose Powder pouches" className="mx-auto h-[190px] w-full object-contain" />
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Your daily scoop</p>
              <h3 className="mt-2 text-[17px] font-semibold">D-Mannose Powder</h3>
              <p className="mt-1 text-xs text-foreground">Buy 2 + Free Gift</p>
              <p className="mt-3 text-[22px] font-semibold">$89.00 <span className="ml-1 text-[11px] font-normal text-muted-foreground">/ 1 bundle</span></p>
            </div>

            <div className="px-[clamp(24px,6vw,48px)]">
              <Link to="/pdp-v3#packages" className="flex w-full items-center justify-center gap-3 rounded-[6px] bg-primary px-4 py-4 text-[12px] font-bold uppercase tracking-[0.07em] text-primary-foreground">Return to your order <ArrowRight size={16} /></Link>
              <p className="mt-3 flex items-center justify-center gap-2 text-[11px] text-muted-foreground"><ShieldCheck size={14} className="text-primary" /> 180-Day Money-Back Guarantee</p>
            </div>

            <div className="mx-[clamp(24px,6vw,48px)] mb-8 mt-9 border-t border-border pt-7">
              <h3 className="text-center font-display text-[27px] font-semibold">A little peace of mind.</h3>
              <div className="mt-6 space-y-5">
                <div className="flex gap-3"><Sparkles className="mt-1 shrink-0 text-primary" size={20} /><div><h4 className="text-[13px] font-semibold">One pure ingredient</h4><p className="mt-1 text-[12px] leading-5 text-foreground">D-mannose powder. A simple addition to your daily routine.</p></div></div>
                <div className="flex gap-3"><ShieldCheck className="mt-1 shrink-0 text-primary" size={20} /><div><h4 className="text-[13px] font-semibold">180 days to try it</h4><p className="mt-1 text-[12px] leading-5 text-foreground">Try it risk-free for 180 days, love it or get your money back.</p></div></div>
                <div className="flex gap-3"><Package className="mt-1 shrink-0 text-primary" size={20} /><div><h4 className="text-[13px] font-semibold">A little extra in your package</h4><p className="mt-1 text-[12px] leading-5 text-foreground">A free gift is included with your two-pouch bundle.</p></div></div>
              </div>
            </div>
            <div className="bg-primary px-6 py-7 text-center text-primary-foreground">
              <h3 className="font-display text-[26px] font-semibold">Still thinking it over?</h3>
              <p className="mx-auto mt-2 max-w-[330px] text-xs leading-5">Have a question before you decide? Reply to this email. We're here to help.</p>
              <p className="mt-4 text-xs">Warmly,<br /><span className="font-semibold">The UriRose Team</span></p>
            </div>
            <footer className="bg-background px-6 py-7 text-center text-[10px] leading-5 text-muted-foreground">
              <p className="font-semibold tracking-[0.14em]">URIROSE</p>
              <p className="mt-2">A little care. Every day.</p>
              <p className="mt-3 underline underline-offset-4">Unsubscribe · Privacy policy</p>
            </footer>
          </article>
        </section>
        <div className="mb-6 mt-16 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>Variation 02 · Bold reminder</span><span>Reference-inspired</span>
        </div>
        <section aria-label="Bold email variation" className={`mx-auto w-full overflow-hidden rounded-xl border border-border bg-card shadow-lift ${mobile ? "max-w-[375px]" : "max-w-[600px]"}`}>
          <BoldEmailVariation />
        </section>
        <div className="mb-6 mt-16 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>Variation 03 · Reference layout</span><span>Design preview</span>
        </div>
        <section aria-label="Reference email variation" className={`mx-auto w-full overflow-hidden rounded-xl border border-border bg-card shadow-lift ${mobile ? "max-w-[375px]" : "max-w-[600px]"}`}>
          <ReferenceEmailVariation />
        </section>
        <p className="mx-auto mt-6 max-w-[540px] text-center text-xs leading-5 text-muted-foreground">Visual draft with an example two-pouch order. The button opens the powder page, not a saved checkout. Email sending and footer links aren't connected.</p>
      </div>
    </main>
  );
}

function BoldEmailVariation() {
  return (
    <article aria-label="UriRose bold email" className="bg-card text-foreground">
      <Link to="/pdp-v3#packages" className="flex items-center justify-center gap-3 bg-primary px-5 py-4 text-xs font-bold uppercase tracking-[0.08em] text-primary-foreground">Return to your order <ArrowRight size={16} /></Link>
      <div className="px-6 pb-8 pt-8 text-center">
        <img src={logo} alt="UriRose" className="mx-auto h-10 w-[150px] object-contain" />
        <h2 className="mb-5 mt-7 font-display text-[48px] font-semibold leading-[1.08]">A little reminder.<br /><span className="mt-2 inline-block bg-surface-alt px-4 pb-2 italic text-primary">Just for you.</span></h2>
        <p className="mx-auto max-w-[390px] text-sm leading-6">Life gets busy. If you stepped away from checkout, here's a little reminder of what caught your eye.</p>
      </div>
      <div className="bg-surface-alt px-6 pb-8 pt-4 text-center">
        <img src={pouches} alt="Two UriRose D-Mannose Powder pouches" className="mx-auto h-[280px] w-full max-w-[380px] object-contain" />
        <h3 className="mt-2 font-body text-lg font-bold">D-Mannose Powder</h3>
        <p className="mt-1 text-xs">Buy 2 + Free Gift</p>
        <p className="mb-5 mt-3 text-2xl font-bold">$89.00 <span className="text-xs font-normal text-muted-foreground">/ 1 bundle</span></p>
        <OrderPreviewButton />
        <ReviewStarsPreview />
      </div>
      <div className="bg-primary px-6 py-9 text-center text-primary-foreground" aria-label="Combined peace of mind and guarantee">
        <h3 className="mb-6 font-display text-[30px] font-semibold">A little peace of mind.</h3>
        <div className="grid grid-cols-3 gap-3">
          {[{ Icon: Sparkles, text: "One Pure Ingredient" }, { Icon: ShieldCheck, text: "180-Day Money-Back Guarantee" }, { Icon: Package, text: "Free Gift With 2+ Pouches" }].map(({ Icon, text }) => (
            <div key={text}>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground"><Icon size={23} strokeWidth={1.6} /></div>
              <p className="mx-auto max-w-[135px] text-[11px] font-semibold leading-[1.5]">{text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-[370px] text-sm leading-6">Try it risk-free for 180 days, love it or get your money back.</p>
      </div>
      <div className="px-6 py-8 text-center">
        <h3 className="font-display text-[28px] font-semibold">Still thinking it over?</h3>
        <p className="mx-auto mb-6 mt-2 max-w-[330px] text-xs leading-5">Have a question before you decide? Reply to this email. We're here to help.</p>
        <OrderPreviewButton />
        <ReviewStarsPreview />
      </div>
      <EmailReassurance refined />
      <StructuredEmailFooter />
    </article>
  );
}

function OrderPreviewButton({ label = "Return to your order", dark = false }: { label?: string; dark?: boolean }) {
  return <Link to="/pdp-v3#packages" className={`mx-auto flex w-full max-w-[400px] items-center justify-center gap-3 rounded-[6px] px-4 py-4 text-xs font-bold uppercase tracking-[0.07em] ${dark ? "bg-foreground text-card" : "bg-primary text-primary-foreground"}`}>{label} <ArrowRight size={16} /></Link>;
}

function EmailReassurance({ refined = false }: { refined?: boolean }) {
  return (
    <section aria-label="Purchase reassurance" className="space-y-5 px-6 pb-8 pt-2">
      <div className={`flex items-center gap-4 rounded-xl px-5 py-6 ${refined ? "border border-border bg-card shadow-sm" : "bg-secondary"}`}>
        <div className={`flex shrink-0 items-center justify-center rounded-full border ${refined ? "h-10 w-10 border-primary text-primary" : "h-11 w-11 border-foreground"}`}><Check size={22} strokeWidth={refined ? 2 : 1.5} /></div>
        <div><h3 className={refined ? "font-display text-[24px] font-semibold leading-[1.1]" : "text-base font-bold leading-tight"}>100% Natural Ingredients</h3><p className={`mt-2 leading-5 ${refined ? "text-[13px]" : "text-xs"}`}>Our D-Mannose Powder is 100% pure, with nothing else added.</p></div>
      </div>
      <div className="rounded-xl bg-surface-alt px-3 py-6 text-center">
        <div className="grid grid-cols-3 gap-2">
          {[{ Icon: Package, text: "Free Shipping From Canada" }, { Icon: Heart, text: "100,000+ Happy Customers" }, { Icon: ShieldCheck, text: "180-Day Money-Back Guarantee" }].map(({ Icon, text }) => (
            <div key={text}><div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-card text-primary"><Icon size={22} strokeWidth={1.6} /></div><p className="mx-auto max-w-[125px] text-[10px] font-bold uppercase leading-[1.5]">{text}</p></div>
          ))}
        </div>
        <div className="mx-auto mt-5 w-fit max-w-full rounded-lg bg-card px-4 pb-3 pt-0.5"><ReviewStarsPreview /></div>
      </div>
    </section>
  );
}

function StructuredEmailFooter() {
  return (
    <footer className="bg-secondary px-6 py-8 text-center text-[10px] leading-5 text-muted-foreground">
      <img src={healthLabsLogo} alt="HealthLabs Nutra" className="mx-auto mb-6 h-12 w-[145px] object-contain" />
      <div className="mx-auto mb-5 max-w-[400px]" aria-label="Footer links preview">
        {["Shop", "About Us", "Shipping", "Support"].map(label => <p key={label} className="border-b border-border py-2 text-xs font-semibold uppercase text-foreground">{label}</p>)}
      </div>
      <p>Questions? Reply to this email.</p>
      <p className="mx-auto mt-3 max-w-[390px] text-[9px] leading-4">This product is not intended to diagnose, treat, cure or prevent any disease. Results may vary. Read the label and consult a health care practitioner before use.</p>
      <p className="mt-3">© 2026 Health Labs Nutra. All prices in CAD.</p>
      <p className="mt-1 underline underline-offset-4">Unsubscribe · Privacy policy</p>
    </footer>
  );
}

function ReferenceEmailVariation() {
  return (
    <article aria-label="HealthLabs reference email" className="bg-card text-foreground">
      <div className="bg-background px-6 pb-9 pt-9 text-center">
        <img src={healthLabsLogo} alt="HealthLabs Nutra" className="mx-auto h-12 w-[145px] object-contain" />
        <h2 className="mt-7 text-[clamp(30px,6vw,42px)] font-bold leading-[1.05] tracking-tight">YOUR DAILY SCOOP<br /><span className="text-primary">IS WAITING</span></h2>
        <p className="mt-4 text-[10px] uppercase tracking-[0.3em]">A little reminder</p>
      </div>
      <div className="px-6 py-8 text-center">
        <p className="mx-auto max-w-[390px] text-sm leading-6">Life gets busy. If you stepped away from checkout, here's a little reminder of what caught your eye.</p>
        <div className="mx-auto my-7 flex h-[270px] w-[230px] max-w-full items-center justify-center bg-secondary p-5"><img src={pouch} alt="UriRose D-Mannose Powder pouch" className="h-full w-full object-contain" /></div>
        <OrderPreviewButton label="Back to my cart" dark />
        <ReviewStarsPreview />
        <p className="mx-auto mb-3 mt-7 max-w-[390px] text-sm leading-6">Try it risk-free for 180 days, love it or get your money back.</p>
        <p className="mx-auto mb-6 max-w-[390px] text-sm leading-6">Have a question before you decide? Reply to this email. We're here to help.</p>
        <OrderPreviewButton label="View my cart" dark />
        <ReviewStarsPreview />
      </div>
      <EmailReassurance />
      <StructuredEmailFooter />
    </article>
  );
}

function ReviewStarsPreview() {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1" role="group" aria-label="Rated 4.8 out of 5 · 100,000+ Happy Customers">
      <div className="flex gap-[3px]" aria-hidden="true">
        {[1, 2, 3, 4, 5].map(star => <Star key={star} className="text-primary" size={21} fill="currentColor" strokeWidth={0} />)}
      </div>
      <span className="text-xs font-semibold">4.8/5</span>
      <span className="w-full text-[11px] text-muted-foreground">100,000+ Happy Customers</span>
    </div>
  );
}