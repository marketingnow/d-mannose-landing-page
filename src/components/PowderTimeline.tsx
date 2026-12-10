import { CalendarDays, Check, Clock3, GlassWater, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import backdropPhoto from "@/assets/timeline-cranberry-powder-backdrop.jpg";
import cornerPhoto from "@/assets/timeline-cranberry-corner.jpg";
import editorialPhoto from "@/assets/timeline-cranberry-powder-editorial.jpg";

const powderTimelineSources = [
  { id: 1, label: "Absorption and the one-hour timing", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8939087/" },
  { id: 2, label: "Absorption, E. coli hooks (FimH) and the rinse-out", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7982833/" },
  { id: 3, label: "Bacteria hiding in the bladder lining · Rosen 2007", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0040329" },
  { id: 4, label: "Daily 2 g for 6 months · Kranjčec 2014", url: "https://pubmed.ncbi.nlm.nih.gov/23633128/" },
];

export const powderTimelineMilestones = [
  { unit: "Hour", start: 1, end: 1, period: "First hour", title: "It reaches your bladder", text: "D-mannose is a natural sugar that your body doesn't burn for energy. Within about an hour, much of it passes into your urine, which is right where it's needed.", sourceIds: [1, 2], Icon: GlassWater },
  { unit: "Week", start: 1, end: 1, period: "Week 1", title: "Bacteria lose their grip", text: "Most UTIs start with E. coli, which use tiny hooks to cling to the bladder wall. D-mannose latches onto those hooks, so the bacteria get rinsed out when you pee instead of settling in.", sourceIds: [2], Icon: ShieldCheck },
  { unit: "Month", start: 1, end: 1, period: "Month 1", title: "The risky moments are covered", text: "Sex, travel and not drinking enough are common triggers. With one scoop a day, D-mannose is already there when those moments happen, not after.", sourceIds: [], Icon: CalendarDays },
  { unit: "Months", start: 2, end: 3, period: "Months 2–3", title: "Working on why UTIs come back", text: "UTIs often return because bacteria hide in the bladder lining or travel back from the gut. Taking it daily helps stop each new wave from taking hold.", sourceIds: [3], Icon: RefreshCw },
  { unit: "Months", start: 4, end: 6, period: "Months 4–6", title: "Time for your bladder to reset", text: "The bladder lining renews slowly, over many months. That's why the research used a daily 6-month routine, and the 6 Month Supply is built to match it.", sourceIds: [4], Icon: Sparkles },
];

export type PowderTimelineBackground = "wash" | "corners" | "photo";

const backgroundStyles: Record<PowderTimelineBackground, { section: string; card: string; iconChip: string; ring: string }> = {
  wash: { section: "bg-surface-alt", card: "bg-card", iconChip: "bg-surface-alt", ring: "ring-card" },
  corners: { section: "bg-surface-alt", card: "bg-card", iconChip: "bg-surface-alt", ring: "ring-surface-alt" },
  photo: { section: "bg-card", card: "bg-surface-alt", iconChip: "bg-card", ring: "ring-card" },
};

export default function PowderTimeline({ background = "photo", optionLabel }: { background?: PowderTimelineBackground; optionLabel?: string }) {
  const look = backgroundStyles[background];
  const titleId = `powder-timeline-title-${background}`;

  return (
    <section id={`powder-timeline-${background}`} aria-labelledby={titleId} className={`powder-benefits-options powder-timeline relative overflow-hidden text-foreground ${look.section}`}>
      {background === "wash" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 w-[130%] -translate-x-1/2 md:w-full">
            {[0, 1, 2, 3, 4, 5].map((tile) => <img key={tile} src={backdropPhoto} alt="" className={`block w-full ${tile % 2 ? "-scale-y-100" : ""}`} />)}
          </div>
          <div className="absolute inset-0 bg-card/30" />
        </div>
      )}
      {background === "corners" && (
        <>
          <img src={cornerPhoto} alt="" aria-hidden="true" className="pointer-events-none absolute right-0 top-0 w-[150px] mix-blend-multiply md:w-[440px]" />
          <img src={cornerPhoto} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-[150px] rotate-180 mix-blend-multiply md:w-[440px]" />
        </>
      )}

      <div className="relative mx-auto max-w-[1100px] px-6 py-16 md:px-10 md:py-[100px]">
        {optionLabel && <p className="mx-auto mb-8 w-fit rounded-full border border-border bg-card px-4 py-1 text-xs font-semibold uppercase text-foreground">{optionLabel}</p>}
        <header className="mx-auto max-w-[800px] text-center">
          <p className="text-sm font-bold uppercase text-foreground">What to expect</p>
          <h2 id={titleId} className="mt-4 text-[34px] font-semibold leading-[1.12] md:text-[48px]">
            Your daily routine, <span>over time.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[670px] text-[18px] leading-relaxed md:text-[20px]">Recurring UTIs follow a pattern, and breaking a pattern takes time. Here's how the 6 months add up.</p>
        </header>

        {background === "photo" && (
          <img src={editorialPhoto} alt="D-Mannose powder with fresh cranberries and a glass of water" loading="lazy" className="mx-auto mt-10 aspect-[4/3] w-full max-w-[1000px] rounded-lg object-cover md:mt-12 md:aspect-[21/9]" />
        )}

        <ol className="relative mx-auto mt-12 max-w-[1000px] space-y-8 before:absolute before:bottom-10 before:left-4 before:top-6 before:w-0.5 before:-translate-x-1/2 before:bg-primary/40 before:content-[''] md:mt-16 md:space-y-10 md:before:bottom-[140px] md:before:left-1/2 md:before:top-[140px]">
          {powderTimelineMilestones.map(({ unit, start, period, title, text, Icon }, index) => {
            const cardOnLeft = index % 2 === 1;

            return (
              <li key={`${unit}-${start}`} className="relative pl-11 md:grid md:min-h-[280px] md:grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] md:items-center md:pl-0">
                <span className={`absolute left-0 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground ring-[6px] md:left-1/2 md:top-1/2 md:h-12 md:w-12 md:-translate-x-1/2 md:-translate-y-1/2 ${look.ring}`}>
                  <Check className="h-4 w-4 md:h-6 md:w-6" strokeWidth={2.5} aria-hidden="true" />
                </span>

                <div className={`${cardOnLeft ? "md:col-start-3 md:justify-self-start" : "md:col-start-1 md:row-start-1 md:justify-self-end"}`}>
                  <p className="inline-flex items-center gap-2 whitespace-nowrap py-1 text-[20px] font-semibold text-foreground md:gap-3 md:px-3 md:text-[28px]">
                    {index === 0 ? <Clock3 size={24} strokeWidth={1.8} aria-hidden="true" /> : <CalendarDays size={24} strokeWidth={1.8} aria-hidden="true" />}
                    {period}
                  </p>
                </div>

                <article className={`relative mt-4 rounded-lg border border-primary/10 p-5 shadow-[var(--timeline-card-shadow)] md:mt-0 md:p-8 ${look.card} ${cardOnLeft ? "md:col-start-1 md:row-start-1" : "md:col-start-3"}`}>
                  <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full text-primary ${look.iconChip}`}>
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="text-[23px] font-semibold leading-tight text-foreground md:text-[27px]">{title}</h3>
                  <p className="mt-4 text-[17px] leading-[1.65] md:text-[19px]">{text}</p>
                </article>
              </li>
            );
          })}
        </ol>
        <footer className="mx-auto mt-12 max-w-[800px] border-t border-primary/15 pt-7 md:mt-16">
          <details className="text-center">
            <summary className="mx-auto w-fit cursor-pointer text-base font-semibold text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Sources behind each step</summary>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed md:text-base">
              {powderTimelineSources.map(({ id, label, url }) => <li key={id}><a href={url} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">[{id}] {label}</a></li>)}
            </ol>
          </details>
        </footer>
      </div>
    </section>
  );
}
