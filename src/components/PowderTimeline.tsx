import { CalendarCheck, CalendarDays, Check, ClipboardCheck, GlassWater } from "lucide-react";

export const powderTimelineMilestones = [
  { unit: "Weeks", start: 1, end: 2, title: "Getting started", text: "Set aside a moment each day for your D-Mannose routine.", Icon: GlassWater },
  { unit: "Weeks", start: 3, end: 4, title: "Building consistency", text: "Check in on your routine and keep track of how you feel.", Icon: CalendarCheck },
  { unit: "Month", start: 2, end: 2, title: "Checking in", text: "Reflect on your experience and what works for your daily routine.", Icon: ClipboardCheck },
  { unit: "Month", start: 3, end: 3, title: "Your ongoing routine", text: "Keep making time for your daily routine.", Icon: CalendarCheck },
];

export default function PowderTimeline() {
  return (
    <section id="powder-timeline" aria-labelledby="powder-timeline-title" className="powder-benefits-options relative overflow-hidden bg-card text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-[1100px] px-6 py-16 md:px-10 md:py-[100px]">
        <header className="mx-auto max-w-[720px] text-center">
          <h2 id="powder-timeline-title" className="text-[32px] font-medium leading-[1.12] md:text-[44px]">
            Your daily routine, <span className="font-display italic text-primary">over time.</span>
          </h2>
        </header>

        <ol className="relative mx-auto mt-12 max-w-[940px] space-y-8 md:mt-16 md:space-y-6">
          <div aria-hidden="true" className="absolute bottom-5 left-7 top-5 w-0.5 -translate-x-1/2 rounded-full bg-primary/20 md:left-1/2" />

          {powderTimelineMilestones.map(({ unit, start, end, title, text, Icon }, index) => {
            const cardOnLeft = index % 2 === 1;

            return (
              <li key={`${unit}-${start}`} className="relative pl-[72px] md:grid md:min-h-[190px] md:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)] md:items-center md:pl-0">
                <span className="absolute left-0 top-1 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-card shadow-[0_0_0_7px_hsl(var(--card))] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_5px_16px_hsl(var(--primary)/0.24)]">
                    <Check size={19} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </span>

                <div className={`${cardOnLeft ? "md:col-start-3 md:justify-self-start" : "md:col-start-1 md:row-start-1 md:justify-self-end"} md:px-2`}>
                  <p className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-primary/15 bg-card px-5 py-2.5 text-[17px] font-bold uppercase tracking-[0.08em] text-foreground shadow-soft">
                    <CalendarDays size={19} strokeWidth={1.8} className="text-primary" aria-hidden="true" />
                    {unit} {start}{end !== start ? `–${end}` : ""}
                  </p>
                </div>

                <article className={`group relative mt-3 rounded-2xl border border-primary/15 bg-gradient-to-br from-card to-[hsl(var(--surface-alt))] p-6 shadow-[var(--shadow-lift)] md:mt-0 md:p-7 ${cardOnLeft ? "md:col-start-1 md:row-start-1 md:text-right" : "md:col-start-3"}`}>
                  <div className={`flex items-center gap-3 ${cardOnLeft ? "md:flex-row-reverse" : ""}`}>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-card text-primary">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="text-[22px] font-semibold leading-tight md:text-[24px]">{title}</h3>
                  </div>
                  <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground md:text-[17px]">{text}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
