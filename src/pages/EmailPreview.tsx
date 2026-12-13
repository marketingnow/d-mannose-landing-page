import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Monitor, Smartphone, ShieldCheck, Sparkles, Package } from "lucide-react";
import logo from "@/assets/uri-rose-logo.png";
import pouches from "@/assets/urirose-2-pouches.png";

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
        <p className="mx-auto mt-6 max-w-[540px] text-center text-xs leading-5 text-muted-foreground">Visual draft with an example two-pouch order. The button opens the powder page, not a saved checkout. Email sending and footer links aren't connected.</p>
      </div>
    </main>
  );
}