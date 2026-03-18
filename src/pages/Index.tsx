import { useEffect, useRef, useState, type ReactNode, type SVGProps } from "react";
import {
  BadgeCheck,
  Check,
  Lock,
  MoveRight,
  Package,
  RotateCcw,
} from "lucide-react";
import logo from "@/assets/logo.png";
import heroImage1 from "@/assets/hero-image-1.png";


const navLinks = [
  { label: "What It Helps", href: "#conditions" },
  { label: "How It Works", href: "#mechanism" },
  { label: "Reviews", href: "#reviews" },
  { label: "Compare", href: "#compare" },
];

const benefits = [
  {
    title: "Supports Bladder Flush",
    description: "Helps your body gently clear what it doesn't need with targeted urinary tract support.",
  },
  {
    title: "Gentle on Your Gut",
    description: "A soothing daily ritual without the harshness, heaviness, or unnecessary extras.",
  },
  {
    title: "Fast-Acting Formula",
    description: "Designed for women who want calming support now, not weeks from now.",
  },
  {
    title: "3rd-Party Lab Tested",
    description: "Purity-verified and carefully screened so every scoop feels considered and clean.",
  },
];

const testimonials = [
  {
    customer: "[CUSTOMER A — Stock portrait photos]",
    name: "Alicia, 31",
    quote: "I keep it on my counter and reach for it the second I feel off. It works fast and feels incredibly clean.",
  },
  {
    customer: "[CUSTOMER B — Stock portrait photos]",
    name: "Morgan, 42",
    quote: "No pills, no weird aftertaste, no stomach drama. Just relief that actually fits my routine.",
  },
  {
    customer: "[CUSTOMER C — Stock portrait photos]",
    name: "Priya, 36",
    quote: "This is the first urinary tract supplement that feels premium, gentle, and dependable all at once.",
  },
];

const features = [
  "Pure D-Mannose",
  "Easy-dissolve powder",
  "Vegan & non-GMO",
  "Sugar-free",
  "30-day supply",
  "No pills",
  "Clinically studied",
  "Eco packaging",
];


const reviewCards = [
  {
    name: "Jenna M.",
    date: "March 2, 2026",
    text: "I noticed a difference within two days. The powder dissolves instantly and actually makes me feel in control again.",
  },
  {
    name: "Rachel T.",
    date: "February 18, 2026",
    text: "Beautiful packaging, but more importantly it works. I love that there are no fillers or giant capsules.",
  },
  {
    name: "Camila R.",
    date: "January 27, 2026",
    text: "I subscribed after one jar. It is now a permanent part of my travel and morning routine.",
  },
];

const faqs = [
  {
    question: "How much should I take?",
    answer: "Mix one teaspoon into water once daily, or follow your practitioner’s guidance for short-term support.",
  },
  {
    question: "How soon will I feel relief?",
    answer: "Many women report feeling a difference within 24–48 hours, though individual timing can vary.",
  },
  {
    question: "Is it safe to use long-term?",
    answer: "D-Mannose is commonly used as part of a consistent routine, but long-term use should always align with your healthcare professional’s advice.",
  },
  {
    question: "Can I take it while pregnant?",
    answer: "If you are pregnant or trying to conceive, check with your physician before adding any supplement to your routine.",
  },
  {
    question: "Does it have any taste?",
    answer: "It has a very light, naturally sweet taste that disappears easily when mixed into water.",
  },
];

const pressLogos = ["Mindbodygreen", "Healthline", "Well + Good", "Forbes Health", "Byrdie"];
const trustBullets = ["100% pure D-mannose", "Zero fillers or binders", "Fast dissolve for easy daily use"];
const trustStrip = [
  { icon: Lock, label: "Secure" },
  { icon: Package, label: "Ships 24hrs" },
  { icon: RotateCcw, label: "Free returns" },
  { icon: BadgeCheck, label: "30-day guarantee" },
];

const primaryButton =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[4px] bg-primary px-9 py-3 text-[16px] font-medium tracking-[0.04em] text-primary-foreground transition-all duration-200 ease-out hover:bg-[hsl(var(--brand-red-dark))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const secondaryButton =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[4px] border-[1.5px] border-primary bg-transparent px-9 py-3 text-[16px] font-medium tracking-[0.04em] text-primary transition-all duration-200 ease-out hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const lineIconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#C0392B",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function IconCircle({ children, className = "mb-5" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex h-12 w-12 items-center justify-center rounded-full border border-[#C0392B]/30 bg-[#FDECEA] ${className}`}>
      {children}
    </div>
  );
}

function BullseyeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="#C0392B" stroke="none" />
    </svg>
  );
}

function LeafLineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M6 14c0-5.5 4.5-8 12-8-0.2 6.8-3.7 11-9.2 11C7.1 17 6 15.9 6 14Z" />
      <path d="M8 16c2.2-2.3 4.8-4.3 8-6" />
    </svg>
  );
}

function ShieldCheckLineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M12 3 5.5 6v5c0 4 2.6 7.3 6.5 9 3.9-1.7 6.5-5 6.5-9V6L12 3Z" />
      <path d="m9.5 12 1.8 1.8 3.5-3.8" />
    </svg>
  );
}

function FlaskLineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M10 3v4.5L5.5 17a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 7.5V3" />
      <path d="M9 3h6" />
      <path d="M8.5 14h7" />
    </svg>
  );
}

function DropletPlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M12 3c-2.7 4-5 6.8-5 10a5 5 0 0 0 10 0c0-3.2-2.3-6-5-10Z" />
      <path d="M12 10v6" />
      <path d="M9 13h6" />
    </svg>
  );
}

function CycleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M7 8a6.5 6.5 0 0 1 10-.8" />
      <path d="m17 4 .5 3.8L13.8 8" />
      <path d="M17 16a6.5 6.5 0 0 1-10 .8" />
      <path d="m7 20-.5-3.8L10.2 16" />
    </svg>
  );
}

function BladderIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M8 7.5c.4 2-.4 3.3-1.7 4.3A4.8 4.8 0 0 0 12 18a4.8 4.8 0 0 0 5.7-6.2C16.4 10.8 15.6 9.5 16 7.5" />
      <path d="M12 8v4" />
      <path d="M4.5 12.2h1.7" />
      <path d="M17.8 12.2h1.7" />
      <path d="M6.2 8.9 7.5 10" />
      <path d="M16.5 10 17.8 8.9" />
    </svg>
  );
}

function FlowerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <circle cx="12" cy="7.5" r="2.3" />
      <circle cx="8" cy="10.5" r="2.3" />
      <circle cx="9.3" cy="15" r="2.3" />
      <circle cx="14.7" cy="15" r="2.3" />
      <circle cx="16" cy="10.5" r="2.3" />
      <circle cx="12" cy="12" r="1.2" fill="#C0392B" stroke="none" />
    </svg>
  );
}

function HeartShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M12 18s-6-3.6-6-8.1C6 7.7 7.8 6 10 6c1.3 0 2.4.6 3 1.6.6-1 1.7-1.6 3-1.6 2.2 0 4 1.7 4 3.9 0 2.1-1.3 4.1-3.1 5.7" />
      <path d="M14.2 13.8 17 12.5l2.8 1.3v2.1c0 1.6-1 2.9-2.8 4-1.8-1.1-2.8-2.4-2.8-4v-2.1Z" />
    </svg>
  );
}

function MoonStarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M14.5 4.5A7.5 7.5 0 1 0 19.5 17 6.5 6.5 0 1 1 14.5 4.5Z" />
      <path d="M18.5 5.5v3" />
      <path d="M17 7h3" />
    </svg>
  );
}

function GlassWaterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M7 4h10l-1 14a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2L7 4Z" />
      <path d="M9.5 12.5h5" />
      <path d="M14 4 12.5 9" />
    </svg>
  );
}

function CellIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="7" cy="8" r="1.7" />
      <circle cx="17" cy="8" r="1.7" />
      <circle cx="16.5" cy="16.5" r="1.7" />
      <path d="M8.5 9.2 10 10.3" />
      <path d="M15.5 9.2 14 10.3" />
      <path d="M15.2 15 14 13.8" />
    </svg>
  );
}

function CheckCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.8 12.2 2.2 2.2 4.4-4.7" />
    </svg>
  );
}

function JarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M8 6h8" />
      <path d="M9 6V4h6v2" />
      <rect x="7" y="6" width="10" height="12" rx="2" />
    </svg>
  );
}

function SpoonDotsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M8.5 16.5c0 1.4-1 2.5-2.2 2.5S4 17.9 4 16.5 5 14 6.3 14s2.2 1.1 2.2 2.5Z" />
      <path d="M8 15.5 18.5 7" />
      <path d="M11 7.5h.01" />
      <path d="M14 5.5h.01" />
      <path d="M16.8 4h.01" />
    </svg>
  );
}

function NoSugarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 8.5h4l3 3v4h-4l-3-3v-4Z" />
      <path d="M6 18 18 6" />
    </svg>
  );
}

function CalendarDotsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <rect x="4" y="6" width="16" height="14" rx="2" />
      <path d="M8 4v4" />
      <path d="M16 4v4" />
      <path d="M4 10h16" />
      <circle cx="9" cy="13.5" r="0.7" fill="#C0392B" stroke="none" />
      <circle cx="12" cy="13.5" r="0.7" fill="#C0392B" stroke="none" />
      <circle cx="15" cy="13.5" r="0.7" fill="#C0392B" stroke="none" />
      <circle cx="9" cy="16.5" r="0.7" fill="#C0392B" stroke="none" />
      <circle cx="12" cy="16.5" r="0.7" fill="#C0392B" stroke="none" />
      <circle cx="15" cy="16.5" r="0.7" fill="#C0392B" stroke="none" />
    </svg>
  );
}

function NoPillsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <rect x="6" y="9" width="12" height="6" rx="3" />
      <path d="M12 9v6" />
      <path d="M7 17 17 7" />
      <path d="M7 7l10 10" />
    </svg>
  );
}

function TestTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="M10 3h4" />
      <path d="M11 3v8.5L7.5 17A2 2 0 0 0 9.2 20h5.6a2 2 0 0 0 1.7-3L13 11.5V3" />
      <path d="M10 14h4" />
    </svg>
  );
}

function RecycleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <path d="m12 4 1.8 3.2-1.8 1" />
      <path d="M12 4 8.8 9h3.2" />
      <path d="m18.5 12-3.7.1-.8-1.9" />
      <path d="m18.5 12-2.9 5.1-1.6-2.7" />
      <path d="m5.5 12 1.9-3.2 2.4.2" />
      <path d="m5.5 12 3 5 1.6-2.6" />
    </svg>
  );
}

function CustomerCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...lineIconProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="9" r="2.2" />
      <path d="M8.5 16c.9-1.8 2.2-2.7 3.5-2.7s2.6.9 3.5 2.7" />
      <path d="M4 6.5h2.2" />
      <path d="M17.8 6.5H20" />
    </svg>
  );
}

const benefitIcons = [BullseyeIcon, LeafLineIcon, ShieldCheckLineIcon, FlaskLineIcon];
const featureIcons = [JarIcon, SpoonDotsIcon, LeafLineIcon, NoSugarIcon, CalendarDotsIcon, NoPillsIcon, TestTubeIcon, RecycleIcon];

function Reveal({ children, className = "", delay = 0, immediate = false }: { children: ReactNode; className?: string; delay?: number; immediate?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    let timer: number | undefined;

    if (immediate) {
      timer = window.setTimeout(() => setVisible(true), delay);
      return () => window.clearTimeout(timer);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        timer = window.setTimeout(() => setVisible(true), delay);
        observer.unobserve(entry.target);
      },
      { threshold: 0.08 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [delay, immediate]);

  return (
    <div
      ref={ref}
      className={`motion-reduce:translate-y-0 motion-reduce:opacity-100 transition-[opacity,transform] duration-[600ms] ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

function BotanicalDivider({ className = "mx-auto max-w-40" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-[#C0392B] text-sm ${className}`}>
      <div className="h-px flex-1 bg-[#E0DBDB]" />
      ✦
      <div className="h-px flex-1 bg-[#E0DBDB]" />
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, align = "center", dark = false }: { eyebrow: string; title: string; description: string; align?: "left" | "center"; dark?: boolean }) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";
  const dividerClass = align === "left" ? "mr-auto ml-0 max-w-40" : "mx-auto max-w-40";
  const descriptionClass = align === "left" ? "max-w-xl" : "mx-auto max-w-2xl";

  return (
    <div className={`mx-auto flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <span className="fine-label text-[13px]">{eyebrow}</span>
      <BotanicalDivider className={dividerClass} />
      <div className="space-y-3">
        <h2 className={`text-[34px] leading-none sm:text-[48px] ${dark ? 'text-white' : 'text-[#1C1C1C]'}`}>{title}</h2>
        <p className={`text-lg ${dark ? 'text-white/65' : 'text-[#3D3D3D]'} ${descriptionClass}`}>{description}</p>
      </div>
    </div>
  );
}

function PlaceholderMedia({ label, className = "", tone = "warm" }: { label: string; className?: string; tone?: "warm" | "card" | "sage" | "plum" }) {
  const toneClass = {
    warm: "bg-surface-warm",
    card: "bg-card",
    sage: "bg-surface-sage",
    plum: "bg-primary/95 text-primary-foreground",
  }[tone];

  return (
    <div className={`relative overflow-hidden rounded-lg border border-border/60 ${toneClass} ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,hsl(var(--background)/0.55),transparent_65%)]" />
      <div className="relative flex h-full items-center justify-center p-6 text-center">
        <p className="max-w-xs text-xs uppercase tracking-[0.24em] text-muted-foreground md:text-sm">{label}</p>
      </div>
    </div>
  );
}

function OfferPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-[10px] border border-[#E8E4E0] bg-[#F8F5F2] p-6 text-center ${className}`}>
      <p className="text-[12px] text-[#9A9A9A]">{label}</p>
    </div>
  );
}

function StarRow({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="text-sm tracking-[0.2em] text-[#C0392B]">★★★★★</span>
      <span className={`text-base ${dark ? 'text-white/60' : 'text-[#3D3D3D]'}`}>4.9 out of 5 — 2,847 reviews</span>
    </div>
  );
}



const Index = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header
        style={{
          backgroundColor: 'rgba(255,255,255,0.92)',
          boxShadow: scrolled ? 'var(--shadow-nav)' : 'none',
        }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 backdrop-blur-xl ${
          scrolled ? "border-b border-border/60" : ""
        }`}
      >
        <div className="content-shell flex h-[68px] items-center justify-between gap-4">
          <a href="#top" className="flex items-center">
            <img src={logo} alt="HealthLabs Nutra" className="h-14 w-auto" />
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-[15px] text-[#1C1C1C]/80 transition hover:text-[#1C1C1C]">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#offer" className={primaryButton}>
            Shop Now <MoveRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main>
        <section className="w-full bg-white pt-[100px] pb-[60px] md:pt-[140px] md:pb-[48px]">
          <div className="content-shell grid items-center gap-14 md:grid-cols-[52%_48%]" style={{ gap: '56px' }}>
            <div>
              <Reveal immediate delay={0}>
                <div className="mb-5 inline-flex items-center gap-[10px]">
                  <span className="text-[18px] tracking-[2px] text-[#C0392B]">★★★★★</span>
                  <span className="text-[14px] text-[#9A9A9A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>4.9 out of 5 — 2,847 verified reviews</span>
                </div>
              </Reveal>

              <Reveal immediate delay={80}>
                <h1 className="mb-5 text-[40px] font-medium leading-[1.1] text-[#1C1C1C] md:text-[64px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Pure Relief,
                  <br />
                  <span className="italic text-[#C0392B]">Naturally Sourced.</span>
                </h1>
              </Reveal>

              <Reveal immediate delay={160}>
                <p className="mb-9 max-w-[460px] text-[16px] leading-[1.85] text-[#5C5C6E] md:text-[18px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Plant-based urinary tract support — clinically studied, antibiotic-free, and gentle on your gut. Trusted by women who are done with the cycle of recurring UTIs and endless prescriptions.
                </p>
              </Reveal>

              <Reveal immediate delay={240}>
                <div className="mb-4">
                  <a
                    href="#offer"
                    className="inline-flex h-14 w-full items-center justify-center rounded-[4px] bg-[#C0392B] px-9 text-[17px] font-medium tracking-[0.04em] text-white transition-all duration-200 ease-out hover:-translate-y-px hover:bg-[#A93226] md:w-[260px]"
                  >
                    Get Relief Today →
                  </a>
                </div>
              </Reveal>

              <Reveal immediate delay={320}>
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#AEAEAE]">
                  <span className="text-[#2E8B2E]">✓</span>
                  <span>Free shipping over $40</span>
                  <span>·</span>
                  <span>30-day guarantee</span>
                  <span>·</span>
                  <span>No subscription required</span>
                </div>
              </Reveal>
            </div>

            <Reveal immediate delay={120} className="relative hidden md:block">
              <div className="relative min-h-[580px] overflow-visible rounded-t-[16px] bg-[linear-gradient(160deg,#FFF0EE_0%,#F8F5F2_100%)] flex items-end justify-center">
                <img
                  src={heroImage1}
                  alt="Woman holding HealthLabs Nutra D-Mannose bottle"
                  className="min-h-[580px] w-full rounded-t-[16px] object-cover object-[center_top]"
                />

                <div
                  className="absolute z-10"
                  style={{
                    bottom: '-24px',
                    left: '-28px',
                    width: '288px',
                    background: '#FFFFFF',
                    border: '1px solid #E0E0E0',
                    borderRadius: '12px',
                    padding: '18px 20px',
                    boxShadow: '0 8px 28px rgba(0,0,0,0.07)',
                  }}
                >
                  <span className="mb-2 block text-[13px] tracking-[2px] text-[#C0392B]">★★★★★</span>
                  <p className="mb-[10px] text-[14px] italic leading-[1.6] text-[#1C1C1C]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    "I haven't had a single UTI in six months. Absolutely life changing."
                  </p>
                  <div className="flex items-center gap-[6px]">
                    <span className="inline-block h-[7px] w-[7px] rounded-full bg-[#2E8B2E]" />
                    <span className="text-[12px] text-[#9A9A9A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>Sarah M. — Verified Purchase</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section style={{ backgroundColor: '#C0392B', width: '100%', padding: '24px 40px', minHeight: '72px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', flexDirection: 'row', flexWrap: 'nowrap', gap: 0, justifyContent: 'space-between' }}>
            <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.16em', color: 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap', flexShrink: 0, marginRight: '28px', fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>As Featured In</p>
            <div style={{ display: 'block', width: '1px', height: '28px', background: 'rgba(255,255,255,0.25)', flexShrink: 0, marginRight: '40px' }} />
            <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'row', flexWrap: 'nowrap', gap: '64px', flex: 1 }}>
              {[
                'https://healthlabsnutra.com/d-mannose-26/Womens-Health.png',
                'https://healthlabsnutra.com/d-mannose-26/Cosmopolitan.png',
                'https://healthlabsnutra.com/d-mannose-26/Healthline.svg.png',
                'https://healthlabsnutra.com/d-mannose-26/Prevention.png',
                'https://healthlabsnutra.com/d-mannose-26/Shape.png',
              ].map((url) => (
                <img
                  key={url}
                  src={url}
                  alt=""
                  style={{ height: '22px', width: 'auto', display: 'block', flexShrink: 0, filter: 'brightness(0) invert(1) opacity(0.9)', transition: 'opacity 0.2s ease' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.filter = 'brightness(0) invert(1) opacity(1)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.filter = 'brightness(0) invert(1) opacity(0.9)'; }}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="conditions" className="w-full" style={{ background: '#FFFFFF', padding: '100px 0' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 40px' }} className="max-[768px]:!px-6 max-[768px]:!py-16">
            {/* Section Header */}
            <div className="text-center">
              <span style={{ fontSize: '12px', fontFamily: "'DM Sans', sans-serif", textTransform: 'uppercase', letterSpacing: '0.12em', color: '#9A9A9A', display: 'block', marginBottom: '12px' }}>
                Conditions it supports
              </span>
              <BotanicalDivider className="mx-auto max-w-40" />
              <h2 style={{ fontSize: '48px', fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, color: '#1C1C1C', textAlign: 'center', display: 'block', lineHeight: 1.1, marginTop: '20px' }} className="max-[768px]:!text-[36px]">
                Six conditions women
              </h2>
              <span style={{ fontSize: '48px', fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontStyle: 'italic', color: '#C0392B', textAlign: 'center', display: 'block', marginBottom: '16px', lineHeight: 1.1 }} className="max-[768px]:!text-[36px]">
                use it for.
              </span>
              <p style={{ fontSize: '17px', fontFamily: "'DM Sans', sans-serif", color: '#5C5C6E', lineHeight: 1.8, maxWidth: '640px', margin: '0 auto 56px', textAlign: 'center' }} className="!text-[#5C5C6E]">
                D-Mannose is a naturally occurring sugar that works by binding to E. coli bacteria in the urinary tract before they can grip your bladder wall. When you urinate, those bacteria flush out with it. Here's where women find it most helpful.
              </p>
            </div>

            {/* Card Grid */}
            <div className="grid gap-6 max-[600px]:grid-cols-1 min-[601px]:max-[900px]:grid-cols-2 min-[901px]:grid-cols-3" style={{ alignItems: 'stretch' }}>
              {[
                {
                  image: "https://healthlabsnutra.com/d-mannose-26/condition-uti.png",
                  title: "Urinary Tract Infections",
                  description: "Around 85–90% of UTIs are caused by E. coli. D-Mannose targets the exact protein E. coli use to latch onto your bladder wall.",
                  tags: ["Burning on urination", "Frequent urge to go", "Pelvic pressure"],
                  isIllustration: false,
                },
                {
                  image: "https://healthlabsnutra.com/d-mannose-26/condition-recurrent.png",
                  title: "Recurrent UTIs",
                  description: "40% of women experience a repeat UTI within six months. D-Mannose taken daily significantly reduces recurrence without resistance risk.",
                  tags: ["Repeat infections", "Antibiotic resistance", "Gut disruption"],
                  isIllustration: false,
                },
                {
                  image: "https://healthlabsnutra.com/d-mannose-26/condition-bladder.png",
                  title: "Bladder Discomfort & Cystitis",
                  description: "Bladder inflammation causing urgency, burning, and pelvic pain. D-Mannose reduces symptom scores and supports bladder lining integrity.",
                  tags: ["Bladder urgency", "Suprapubic pain", "Incomplete emptying"],
                  isIllustration: false,
                },
                {
                  image: "https://healthlabsnutra.com/d-mannose-26/condition-vaginal.png",
                  title: "Down There Discomfort",
                  description: "E. coli colonise vaginal tissue and re-enter the urinary tract — a key reason UTIs keep recurring. D-Mannose disrupts this cycle at the source.",
                  tags: ["Bacterial colonisation", "Recurring symptoms", "Vaginal bacteria"],
                  isIllustration: true,
                },
                {
                  image: "https://healthlabsnutra.com/d-mannose-26/condition-sex.png",
                  title: "UTI After Sex",
                  description: "Sexual activity is one of the most common UTI triggers. Many women take D-Mannose before and after intercourse as a simple preventive flush.",
                  tags: ["Post-intercourse UTIs", "Preventive routine", "No antibiotics needed"],
                  isIllustration: false,
                },
                {
                  image: "https://healthlabsnutra.com/d-mannose-26/condition-menopause.png",
                  title: "Menopause & UTIs",
                  description: "Declining oestrogen thins the urethral lining, making bacterial adhesion easier. D-Mannose works independently of hormonal changes.",
                  tags: ["Menopause-related UTIs", "Nighttime urgency", "Works alongside HRT"],
                  isIllustration: false,
                },
              ].map((card, index) => (
                <Reveal key={card.title} delay={index * 70}>
                  <article
                    className="flex h-full flex-col overflow-hidden rounded-[14px] border border-[#E8E4E0] bg-white transition-all duration-[250ms] ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(192,57,43,0.08)]"
                  >
                    {/* Image Area */}
                    <div
                      className="relative shrink-0 overflow-hidden max-[600px]:h-[200px]"
                      style={{
                        height: '220px',
                        ...(card.isIllustration ? { background: '#FFF5F5' } : {}),
                      }}
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        className="block h-full w-full"
                        style={{
                          objectFit: card.isIllustration ? 'contain' : 'cover',
                          objectPosition: 'center',
                          ...(card.isIllustration ? { width: '85%', margin: '0 auto' } : {}),
                        }}
                      />
                      {!card.isIllustration && (
                        <div
                          className="pointer-events-none absolute bottom-0 left-0 right-0"
                          style={{
                            height: '80px',
                            background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 60%)',
                          }}
                        />
                      )}
                    </div>

                    {/* Text Area */}
                    <div className="flex-1 bg-white max-[600px]:p-[16px_18px_18px]" style={{ padding: '20px 22px 22px' }}>
                      <h3
                        className="max-[600px]:!text-[20px]"
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 500, color: '#1C1C1C', marginBottom: '8px', lineHeight: 1.2 }}
                      >
                        {card.title}
                      </h3>
                      <p
                        className="max-[600px]:!text-[13px]"
                        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: '#5C5C6E', lineHeight: 1.7, marginBottom: '12px' }}
                      >
                        {card.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="max-[600px]:!text-[10px]"
                            style={{
                              background: '#FDECEA',
                              color: '#C0392B',
                              fontSize: '11px',
                              fontWeight: 500,
                              borderRadius: '20px',
                              padding: '3px 10px',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Disclaimer */}
            <div
              style={{
                marginTop: '40px',
                background: 'rgba(46,139,46,0.06)',
                border: '1px solid rgba(46,139,46,0.25)',
                borderRadius: '10px',
                padding: '20px 24px',
                fontSize: '13px',
                color: '#4A7A4A',
                lineHeight: 1.75,
              }}
            >
              A note on the evidence: D-Mannose has well-established anti-adhesive properties against E. coli — responsible for the vast majority of UTIs. Multiple clinical trials, systematic reviews, and meta-analyses support its use for UTI prevention and symptom relief. If you have an active infection, consult your healthcare provider. This product is a dietary supplement and is not intended to diagnose, treat, cure, or prevent any disease.
            </div>
          </div>
        </section>

        <section id="mechanism" style={{ backgroundColor: '#F8F5F2' }} className="w-full section-padding">
          <div className="content-shell text-center">
            <Reveal>
              <div className="section-header mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
                <span className="text-[12px] uppercase tracking-[0.12em] text-[#9A9A9A]">The science, simply</span>
                <BotanicalDivider className="mx-auto max-w-40" />
                <h2 className="text-[34px] leading-none text-[#1C1C1C] sm:text-[48px]">
                  How D-Mannose
                  <br />
                  <span className="italic text-[#C0392B]">actually works.</span>
                </h2>
              </div>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  step: "01",
                  icon: GlassWaterIcon,
                  title: "You take it with water",
                  body: "One capsule taken with a full glass of water. D-Mannose is absorbed into your bloodstream within 30–60 minutes, then filtered through your kidneys directly into your urine — exactly where it needs to be working.",
                },
                {
                  step: "02",
                  icon: CellIcon,
                  title: "It outcompetes your bladder cells",
                  body: "E. coli attaches to your bladder wall via a protein called FimH. D-Mannose molecules are structurally identical to the receptors FimH targets — so the bacteria latch onto the D-Mannose instead of your bladder lining. They're blocked before any infection can start.",
                },
                {
                  step: "03",
                  icon: CheckCircleIcon,
                  title: "Bacteria flush out naturally",
                  body: "With E. coli attached to D-Mannose — not your cells — they can't colonise. The next time you urinate, the bacteria are carried out entirely. No antibiotics needed. No side effects. Your gut flora and vaginal microbiome are left completely undisturbed.",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.step} delay={index * 70}>
                    <div className="hover-lift h-full rounded-[12px] border border-[#E8E4E0] border-t-[3px] border-t-[#C0392B] bg-white p-8 text-left">
                      <IconCircle className="mb-4">
                        <Icon />
                      </IconCircle>
                      <p className="mb-4 font-display text-[52px] leading-none text-[#C0392B]/65">{item.step}</p>
                      <h3 className="text-[22px] leading-none text-[#1C1C1C]">{item.title}</h3>
                      <p className="mt-4 text-[16px] leading-[1.75] text-[#3D3D3D]">{item.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal>
              <p className="mx-auto mb-8 mt-12 max-w-[520px] text-[15px] leading-[1.75] text-[#9A9A9A]">
                Because D-Mannose works through a physical blocking mechanism — not a chemical one — bacteria cannot develop resistance to it the way they do to antibiotics. Ever.
              </p>
            </Reveal>

            <Reveal>
              <div className="flex justify-center">
                <a href="#offer" className="inline-flex h-14 items-center justify-center rounded-[4px] bg-[#C0392B] px-9 text-[16px] font-medium tracking-[0.04em] text-white transition-all duration-200 ease-out hover:-translate-y-px hover:bg-[#A93226]">
                  Shop Now — $29.99 →
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="benefits" className="w-full bg-background section-padding">
          <div className="content-shell">
            <Reveal>
              <div className="section-header mx-auto flex max-w-3xl flex-col gap-4 items-center text-center">
                <span className="fine-label text-[13px]">Benefits</span>
                <BotanicalDivider className="mx-auto max-w-40" />
                <div className="space-y-3">
                  <h2 className="text-[34px] leading-none text-[#1C1C1C] sm:text-[48px]">Why D-Mannose?</h2>
                  <p className="text-lg text-[#3D3D3D] mx-auto max-w-2xl">A refined daily ritual made for women who want fast comfort, clean ingredients, and no compromises.</p>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              {benefits.map((benefit, index) => {
                const Icon = benefitIcons[index];
                return (
                  <Reveal key={benefit.title} delay={index * 70}>
                    <article className="hover-lift h-full rounded-[12px] border border-[#E8E4E0] bg-white p-8">
                      <IconCircle>
                        <Icon />
                      </IconCircle>
                      <h3 className="text-[22px] leading-none text-[#1C1C1C] sm:text-[26px]">{benefit.title}</h3>
                      <p className="mt-3 max-w-md text-base text-[#3D3D3D]">{benefit.description}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <Reveal>
              <div className="mt-6 text-center">
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '42px', fontWeight: 500, color: '#1C1C1C', marginBottom: '12px' }} className="max-md:!text-[30px]">
                  If the left looks familiar — <em style={{ color: '#C0392B', fontStyle: 'italic' }}>keep reading.</em>
                </h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '17px', color: '#5C5C6E', lineHeight: 1.8, maxWidth: '580px', margin: '0 auto 40px' }}>
                  That constant discomfort, the interrupted sleep, the frustration of UTIs coming back. Stop them before they even start.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="overflow-hidden rounded-[14px] border border-[#E8E4E0]" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'stretch' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <img src="https://healthlabsnutra.com/d-mannose-26/before-1.png" alt="Before" style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'center center', minHeight: '260px', display: 'block' }} />
                  <div className="px-5 py-4">
                    <p className="text-base text-[#3D3D3D]">That dragging, uneasy feeling that throws your whole day off balance.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', borderLeft: '1px solid #E8E4E0' }}>
                  <img src="https://healthlabsnutra.com/d-mannose-26/after-1.png" alt="After" style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'center center', minHeight: '260px', display: 'block' }} />
                  <div className="px-5 py-4">
                    <p className="text-base text-[#3D3D3D]">Clear-headed, comfortable, and back to the routine that feels like you.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-6 grid overflow-hidden rounded-[12px] border border-[#E8E4E0] bg-white lg:grid-cols-[0.95fr_1.05fr]">
                <PlaceholderMedia
                  label="[IMAGE 2 — Dissolving powder GIF/video loop]"
                  tone="warm"
                  className="min-h-[18rem] rounded-none border-0"
                />
                <div className="flex flex-col justify-center gap-4 p-8 md:p-10">
                  <span className="fine-label text-[13px] text-[#9A9A9A]">Simple ritual</span>
                  <h3 className="text-[34px] leading-none sm:text-[48px] text-[#1C1C1C]">One teaspoon. Total clarity.</h3>
                  <p className="max-w-xl text-lg text-[#3D3D3D]">
                    Stir into water and carry on. The texture dissolves fast, the routine feels effortless, and the support lands where it matters.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="w-full bg-surface-alt section-padding">
          <div className="content-shell">
            <Reveal>
              <div className="section-header mx-auto flex max-w-3xl flex-col gap-4 items-center text-center">
                <span className="fine-label text-[13px]">Social proof</span>
                <BotanicalDivider className="mx-auto max-w-40" />
                <div className="space-y-3">
                  <h2 className="text-[34px] leading-none text-[#1C1C1C] sm:text-[48px]">Real women. Real relief.</h2>
                  <p className="text-lg text-[#3D3D3D] mx-auto max-w-2xl">Thousands of women trust this formula when they want something gentle, fast, and easy to keep consistent.</p>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Reveal key={testimonial.name} delay={index * 70}>
                  <article className="hover-lift h-full rounded-[12px] border border-[#E8E4E0] bg-white p-8">
                    <div className="mb-5 flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-[#C0392B] bg-[#FDECEA] text-[0.56rem] uppercase tracking-[0.16em] text-muted-foreground">
                        <span className="px-2 text-center">{testimonial.customer}</span>
                      </div>
                      <div>
                        <p className="mb-2 text-[14px] tracking-[0.14em] text-[#C0392B]">★★★★★</p>
                        <p className="flex items-center gap-1 text-[12px] text-[#2E8B2E]"><span>✓</span><span>Verified Purchase</span></p>
                      </div>
                    </div>
                    <p className="flex text-[16px] italic leading-[1.75] text-[#1C1C1C]">
                      <span className="mr-1 inline-block font-display text-[44px] leading-[0] text-[#C0392B] align-[-14px]">“</span>
                      <span>{testimonial.quote}</span>
                    </p>
                    <p className="mt-5 text-[14px] font-medium text-[#1C1C1C]">{testimonial.name}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="ingredients" className="w-full bg-background section-padding">
          <div className="content-shell">
            <Reveal>
              <div className="section-header mx-auto flex max-w-3xl flex-col gap-4 items-center text-center">
                <span className="fine-label text-[13px]">Ingredients & features</span>
                <BotanicalDivider className="mx-auto max-w-40" />
                <div className="space-y-3">
                  <h2 className="text-[34px] leading-none text-[#1C1C1C] sm:text-[48px]">Everything you need. Nothing you don't.</h2>
                  <p className="text-lg text-[#3D3D3D] mx-auto max-w-2xl">Pure, unfussy support built around one ingredient women actually want to take every day.</p>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {features.map((feature, index) => {
                const Icon = featureIcons[index];
                return (
                  <Reveal key={feature} delay={index * 70}>
                    <div className="feature-tile flex min-h-36 flex-col items-center justify-center rounded-[10px] border border-[#E8E4E0] bg-white p-5 text-center">
                      <IconCircle className="mb-4">
                        <Icon />
                      </IconCircle>
                      <h3 className="text-[22px] leading-none text-[#1C1C1C] sm:text-[26px]">{feature}</h3>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <Reveal>
                <PlaceholderMedia
                  label="[IMAGE 9 — Morning routine lifestyle]"
                  tone="warm"
                  className="aspect-[5/4]"
                />
              </Reveal>
              <Reveal delay={70}>
                <PlaceholderMedia
                  label="[IMAGE 10 — Product on shelf/bedside]"
                  tone="warm"
                  className="aspect-[5/4]"
                />
              </Reveal>
            </div>

            <Reveal>
              <div className="mx-auto mt-6 max-w-2xl space-y-4 text-center">
                <p className="text-6xl leading-none text-[#1C1C1C] sm:text-7xl">$29.99</p>
                <p className="text-lg text-[#3D3D3D]">30-day supply of clean, fast-dissolving urinary tract support.</p>
                <a href="#offer" className={primaryButton}>
                  Shop Now <MoveRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="compare" className="w-full bg-background py-16 md:py-[100px]">
          <div className="mx-auto max-w-[1100px] px-6 md:px-10">
            <Reveal>
              <div className="mx-auto max-w-[580px] text-center">
                <span className="mb-5 inline-block rounded-[20px] border border-primary bg-[hsl(var(--brand-red-tint))] px-4 py-1.5 text-[12px] font-medium text-primary">
                  Why HealthLabs Nutra
                </span>
                <h2 className="text-[36px] font-medium leading-none text-[#1C1C1C] md:text-[48px]">
                  Pure. Dosed Correctly.
                </h2>
                <h2 className="mt-1 text-[36px] font-medium italic leading-none text-primary md:text-[48px]">
                  Simply More Effective.
                </h2>
                <p className="mx-auto mt-4 mb-14 max-w-[580px] text-[17px] leading-[1.75] text-[#5C5C6E]">
                  Most D-Mannose products cut corners with fillers, underdosing, and zero testing. Here's how we compare.
                </p>
              </div>
            </Reveal>

            <Reveal delay={40}>
              <p className="mb-2 text-center text-[12px] text-[#AEAEAE] md:hidden">← Scroll to compare →</p>
              <div className="overflow-x-auto [-webkit-overflow-scrolling:touch]">
                <div className="min-w-[900px] overflow-hidden rounded-[16px] border border-[#E8E4E0] bg-white shadow-[0_4px_32px_rgba(0,0,0,0.06)]">
                  <table className="w-full table-fixed border-collapse bg-white">
                    <colgroup>
                      <col className="w-[26%]" />
                      <col className="w-[37%]" />
                      <col className="w-[18.5%]" />
                      <col className="w-[18.5%]" />
                    </colgroup>
                    <thead>
                      <tr className="border-b-2 border-[#E8E4E0] bg-white">
                        <th className="bg-[#F8F5F2] px-5 py-6 align-bottom" />
                        <th className="border-l-[3px] border-r-[3px] border-t-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-6 align-bottom">
                          <div className="text-center">
                            <div className="mx-auto mb-3 flex h-[100px] w-[100px] items-center justify-center rounded-[12px] border border-[rgba(192,57,43,0.2)] bg-[hsl(var(--brand-red-tint))] px-3 text-center text-[11px] text-primary">
                              📸 Product Image
                            </div>
                            <span className="block text-[15px] font-bold text-primary">HealthLabs Nutra</span>
                            <span className="mt-0.5 block text-[12px] text-[#9A9A9A]">D-Mannose 1000mg</span>
                          </div>
                        </th>
                        <th className="px-5 py-6 align-bottom">
                          <div className="text-center">
                            <div className="mx-auto mb-3 flex h-[70px] w-[70px] items-center justify-center rounded-[8px] border border-[#E8E4E0] bg-[#F8F5F2] px-2 text-center text-[10px] text-[#AEAEAE]">
                              📸 Product Image
                            </div>
                            <span className="block text-[14px] font-semibold text-[#3D3D3D]">Generic Brand</span>
                          </div>
                        </th>
                        <th className="px-5 py-6 align-bottom">
                          <div className="text-center">
                            <div className="mx-auto mb-3 flex h-[70px] w-[70px] items-center justify-center rounded-[8px] border border-[#E8E4E0] bg-[#F8F5F2] px-2 text-center text-[10px] text-[#AEAEAE]">
                              📸 Product Image
                            </div>
                            <span className="block text-[14px] font-semibold text-[#3D3D3D]">Budget Brand</span>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border-b border-r border-[#E8E4E0] bg-[#F8F5F2] px-5 py-4 text-left align-middle text-[14px] font-medium text-[#1C1C1C]">Dosage</td>
                        <td className="border-b border-l-[3px] border-r-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-4 text-center align-middle text-[14px] leading-[1.5] text-[#1C1C1C]"><span className="font-bold text-[#2E8B2E]">✓</span> <span className="font-semibold">1,000mg per capsule</span> — the clinical dose</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> 500mg or less per serving</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> Dose not disclosed</td>
                      </tr>
                      <tr className="bg-[#FAFAFA]">
                        <td className="border-b border-r border-[#E8E4E0] bg-[#F8F5F2] px-5 py-4 text-left align-middle text-[14px] font-medium text-[#1C1C1C]">Purity</td>
                        <td className="border-b border-l-[3px] border-r-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-4 text-center align-middle text-[14px] leading-[1.5] text-[#1C1C1C]"><span className="font-bold text-[#2E8B2E]">✓</span> <span className="font-semibold">100% pure D-Mannose</span> — nothing added</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> Blended with fillers and flow agents</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> Undisclosed blend</td>
                      </tr>
                      <tr className="bg-white">
                        <td className="border-b border-r border-[#E8E4E0] bg-[#F8F5F2] px-5 py-4 text-left align-middle text-[14px] font-medium text-[#1C1C1C]">Lab Testing</td>
                        <td className="border-b border-l-[3px] border-r-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-4 text-center align-middle text-[14px] leading-[1.5] text-[#1C1C1C]"><span className="font-bold text-[#2E8B2E]">✓</span> <span className="font-semibold">3rd party certified</span> — every batch</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> No independent testing</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> No certificate of analysis</td>
                      </tr>
                      <tr className="bg-[#FAFAFA]">
                        <td className="border-b border-r border-[#E8E4E0] bg-[#F8F5F2] px-5 py-4 text-left align-middle text-[14px] font-medium text-[#1C1C1C]">Gut Impact</td>
                        <td className="border-b border-l-[3px] border-r-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-4 text-center align-middle text-[14px] leading-[1.5] text-[#1C1C1C]"><span className="font-bold text-[#2E8B2E]">✓</span> <span className="font-semibold">Zero gut disruption</span> — microbiome intact</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> May contain additives affecting digestion</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> Unknown ingredients, unknown impact</td>
                      </tr>
                      <tr className="bg-white">
                        <td className="border-b border-r border-[#E8E4E0] bg-[#F8F5F2] px-5 py-4 text-left align-middle text-[14px] font-medium text-[#1C1C1C]">Suitable For</td>
                        <td className="border-b border-l-[3px] border-r-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-4 text-center align-middle text-[14px] leading-[1.5] text-[#1C1C1C]"><span className="font-bold text-[#2E8B2E]">✓</span> <span className="font-semibold">Vegan, non-GMO, allergen-free</span></td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> May contain dairy or gelatin capsule</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> Not certified vegan or non-GMO</td>
                      </tr>
                      <tr className="bg-[#FAFAFA]">
                        <td className="border-b border-r border-[#E8E4E0] bg-[#F8F5F2] px-5 py-4 text-left align-middle text-[14px] font-medium text-[#1C1C1C]">Antibiotic Alternative</td>
                        <td className="border-b border-l-[3px] border-r-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-4 text-center align-middle text-[14px] leading-[1.5] text-[#1C1C1C]"><span className="font-bold text-[#2E8B2E]">✓</span> <span className="font-semibold">Clinically studied</span> — comparable to prophylactic antibiotics</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> Insufficient dose for clinical effect</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> No clinical evidence at their dose</td>
                      </tr>
                      <tr className="bg-white">
                        <td className="border-b border-r border-[#E8E4E0] bg-[#F8F5F2] px-5 py-4 text-left align-middle text-[14px] font-medium text-[#1C1C1C]">Resistance Risk</td>
                        <td className="border-b border-l-[3px] border-r-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-4 text-center align-middle text-[14px] leading-[1.5] text-[#1C1C1C]"><span className="font-bold text-[#2E8B2E]">✓</span> <span className="font-semibold">Zero</span> — mechanical action, no chemical resistance possible</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> Unknown — often taken alongside antibiotics</td>
                        <td className="border-b border-[#F0EDED] px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> Unknown</td>
                      </tr>
                      <tr className="bg-[#FAFAFA]">
                        <td className="border-r border-[#E8E4E0] bg-[#F8F5F2] px-5 py-4 text-left align-middle text-[14px] font-medium text-[#1C1C1C]">Guarantee</td>
                        <td className="border-l-[3px] border-r-[3px] border-b-[3px] border-[#C0392B] bg-[rgba(192,57,43,0.04)] px-5 py-4 text-center align-middle text-[14px] leading-[1.5] text-[#1C1C1C]"><span className="font-bold text-[#2E8B2E]">✓</span> <span className="font-semibold">30-day money-back guarantee</span></td>
                        <td className="px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> No guarantee</td>
                        <td className="px-5 py-4 text-center align-middle text-[13px] leading-[1.5] text-[#9A9A9A]"><span className="font-bold text-primary">✗</span> No guarantee</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-[14px] text-center text-[12px] text-[#AEAEAE]">
                * Competitor data based on publicly available product label information. HealthLabs Nutra D-Mannose tested by independent third-party laboratory.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-12 flex flex-col gap-6 md:flex-row md:justify-center">
                <div className="flex flex-1 items-center gap-4 rounded-[12px] border border-[#E8E4E0] bg-white px-7 py-6 md:max-w-[320px]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[hsl(var(--brand-red-tint))]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C0392B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 3v4.5L5.5 17a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 7.5V3" />
                      <path d="M9 3h6" />
                      <path d="M8.5 14h7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-[#1C1C1C]">3rd Party Lab Tested</p>
                    <p className="mt-1 text-[13px] text-[#9A9A9A]">Every batch certified for purity and potency</p>
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-4 rounded-[12px] border border-[#E8E4E0] bg-white px-7 py-6 md:max-w-[320px]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[hsl(var(--brand-red-tint))]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C0392B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 14c0-5.5 4.5-8 12-8-0.2 6.8-3.7 11-9.2 11C7.1 17 6 15.9 6 14Z" />
                      <path d="M8 16c2.2-2.3 4.8-4.3 8-6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-[#1C1C1C]">100% Plant-Based</p>
                    <p className="mt-1 text-[13px] text-[#9A9A9A]">Vegan, non-GMO, no animal derivatives</p>
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-4 rounded-[12px] border border-[#E8E4E0] bg-white px-7 py-6 md:max-w-[320px]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDF5ED]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2E8B2E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="8" cy="9" r="2" />
                      <circle cx="16" cy="9" r="2" />
                      <circle cx="12" cy="7.5" r="2" />
                      <path d="M4.8 17c.7-1.8 1.9-2.8 3.2-2.8 1 0 1.8.3 2.5 1" />
                      <path d="M13.5 15.2c.7-.7 1.6-1 2.5-1 1.3 0 2.5 1 3.2 2.8" />
                      <path d="M9 17c.8-2.2 2-3.2 3-3.2s2.2 1 3 3.2" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-[#1C1C1C]">50,000+ Customers</p>
                    <p className="mt-1 text-[13px] text-[#9A9A9A]">4.9 average rating across 2,847 reviews</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 text-center">
                <a
                  href="#offer"
                  className="inline-flex h-[52px] w-[240px] items-center justify-center rounded-[4px] bg-primary text-[16px] font-medium tracking-[0.04em] text-primary-foreground transition-all duration-200 hover:-translate-y-[1px] hover:bg-[hsl(var(--brand-red-dark))]"
                >
                  Get Relief Today →
                </a>
                <p className="mt-3 text-center text-[13px] text-[#AEAEAE]">Free shipping over $40 · 30-day guarantee</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="offer" style={{ backgroundColor: '#FFFFFF', borderTop: '3px solid #C0392B' }} className="w-full section-padding">
          <div className="content-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                <OfferPlaceholder label="[IMAGE 10 — Product on shelf/bedside]" className="aspect-[2/1] sm:col-span-2" />
                <OfferPlaceholder label="[PRODUCT STUDIO — White background product shot]" className="aspect-square" />
                <OfferPlaceholder label="[IMAGE 8 — Powder on ceramic spoon close-up]" className="aspect-square" />
                <OfferPlaceholder label="[IMAGE 3 — Cranberry botanical flatlay]" className="aspect-square" />
                <OfferPlaceholder label="[IMAGE 9 — Morning routine lifestyle]" className="aspect-square" />
              </div>
            </Reveal>

            <Reveal delay={70}>
              <div className="space-y-6 rounded-[12px] border border-[#E8E4E0] bg-white p-8">
                <span className="text-[12px] uppercase tracking-[0.12em] text-[#9A9A9A]">Offer</span>
                <div className="space-y-4">
                  <h2 className="text-[34px] leading-none sm:text-[48px] text-[#1C1C1C]">Pure Relief, <span className="italic text-[#C0392B]">Starts Here.</span></h2>
                  <StarRow />
                </div>
                <ul className="space-y-3">
                  {trustBullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-3 text-base text-[#3D3D3D]">
                      <Check className="h-4 w-4 text-[#2E8B2E]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-2">
                  <p className="font-display text-[56px] font-light leading-none text-[#1C1C1C]">$29.99</p>
                  <p className="text-[14px] text-[#9A9A9A]">Or $23.99/month with Subscribe & Save</p>
                </div>
                <a href="#top" className="inline-flex h-14 w-full items-center justify-center rounded-[4px] bg-[#C0392B] px-9 text-[17px] font-medium tracking-[0.04em] text-white transition-all duration-200 ease-out hover:-translate-y-px hover:bg-[#A93226]">
                  Buy Now — Subscribe & Save 20% →
                </a>
                <div className="flex flex-wrap gap-4 border-t border-[#E8E4E0] pt-4 text-[13px] text-[#AEAEAE]">
                  {trustStrip.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-[#2E8B2E]" />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-4 border-t border-[#E8E4E0] pt-4 text-[12px] text-[#CBCBCB]">
                  {["Visa", "Mastercard", "AmEx", "PayPal"].map((payment) => (
                    <span key={payment}>{payment}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="reviews" className="w-full bg-surface-alt section-padding">
          <div className="content-shell">
            <Reveal>
              <div className="section-header mx-auto flex max-w-3xl flex-col gap-4 items-center text-center">
                <span className="fine-label text-[13px]">Reviews & FAQ</span>
                <BotanicalDivider className="mx-auto max-w-40" />
                <div className="space-y-3">
                  <h2 className="text-[34px] leading-none text-[#1C1C1C] sm:text-[48px]">50,000+ happy bladders can't be wrong.</h2>
                  <p className="text-lg text-[#3D3D3D] mx-auto max-w-2xl">Read what women say after making D-Mannose Powder part of the routine they actually stick with.</p>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-3">
              {reviewCards.map((review, index) => (
                <Reveal key={review.name} delay={index * 70}>
                  <article className="hover-lift h-full rounded-[12px] border border-[#E8E4E0] bg-white p-8">
                    <p className="mb-3 text-[13px] tracking-[0.14em] text-[#C0392B]">★★★★★</p>
                    <p className="mb-[14px] text-[15px] italic leading-[1.75] text-[#1C1C1C]">{review.text}</p>
                    <div className="text-[#3D3D3D]">
                      <p className="text-[13px] font-medium text-[#1C1C1C]">{review.name}</p>
                      <p className="text-[12px] text-[#9A9A9A]">{review.date}</p>
                      <p className="mt-1 text-[12px] text-[#2E8B2E]">Verified Purchase</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mx-auto mt-8 max-w-4xl">
                {faqs.map((item, index) => (
                  <div key={item.question} className="border-b border-[#E8E4E0] py-[22px] last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                      aria-expanded={openFaq === index}
                    >
                      <span className="text-[17px] font-medium text-[#1C1C1C]">{item.question}</span>
                      <span className={`text-[#E8521A] text-[22px] transition-transform duration-200 ${openFaq === index ? "rotate-45" : ""}`}>+</span>
                    </button>
                    <div className={`grid transition-all duration-300 ease-out ${openFaq === index ? "grid-rows-[1fr] pt-4" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="text-[16px] leading-[1.8] text-[#3D3D3D]">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative w-full overflow-hidden bg-background section-padding">
          <div className="absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_at_50%_100%,rgba(192,57,43,0.07)_0%,transparent_65%)]" />
          <div className="content-shell relative text-center">
            <Reveal>
              <div className="section-header mb-0">
                <span className="fine-label text-[13px]">Final call</span>
                <div className="mt-4">
                  <BotanicalDivider className="mx-auto max-w-40" />
                </div>
                <h2 className="mt-6 text-[34px] leading-none text-[#1C1C1C] sm:text-[56px]">Ready to feel like <span className="italic text-[#C0392B]">yourself again?</span></h2>
                <p className="mx-auto mt-4 max-w-2xl text-[18px] text-[#5C5C6E]">
                  Gentle support, premium purity, and the kind of daily ritual that makes relief feel beautifully simple.
                </p>
              </div>
              <div className="mt-8 flex justify-center">
                <a href="#offer" className="inline-flex h-14 w-full max-w-[280px] items-center justify-center rounded-[4px] bg-[#C0392B] px-9 text-[17px] font-medium tracking-[0.04em] text-white transition-all duration-200 ease-out hover:-translate-y-px hover:bg-[#A93226]">
                  Get Relief Today →
                </a>
              </div>
              <p className="mt-5 text-[13px] text-[#AEAEAE]">
                Free U.S. shipping over $50 · 30-day guarantee · Responsibly made in the USA
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer style={{ backgroundColor: '#1C1C1C' }} className="w-full py-8 text-white">
        <div className="content-shell flex flex-col gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <a href="#top" className="flex items-center">
            <img src={logo} alt="HealthLabs Nutra" className="h-14 w-auto" />
          </a>
          <nav className="flex flex-wrap items-center justify-center gap-5 text-[13px] text-white/[0.38]">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-white/[0.75]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="text-[12px] text-white/[0.22]">
            <p>HealthLabs Nutra is a brand of premium natural health supplements. Made in Canada.</p>
            <p className="mt-1">© 2026 D-Mannose Powder. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
