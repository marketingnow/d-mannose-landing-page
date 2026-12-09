import { GlassWater, CalendarCheck, ClipboardCheck } from "lucide-react";

export const powderTimelineMilestones = [
  { days: 7, title: "Getting started", text: "Set aside a moment each day for your D-Mannose routine.", Icon: GlassWater },
  { days: 30, title: "Building consistency", text: "Check in on your routine and keep track of how you feel.", Icon: CalendarCheck },
  { days: 90, title: "Checking in", text: "Reflect on your experience and what works for your daily routine.", Icon: ClipboardCheck },
];

export default function PowderTimeline() {
  return (
    <section id="powder-timeline" aria-labelledby="powder-timeline-title" className="powder-benefits-options bg-[hsl(var(--surface-alt))] text-foreground">
      <div className="mx-auto max-w-[1100px] px-6 py-16 md:px-10 md:py-[100px]">
        <header className="text-center">
          <h2 id="powder-timeline-title" className="text-[30px] font-medium leading-tight md:text-[40px]">Your daily routine, <span className="text-primary">over time.</span></h2>
        </header>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          <div aria-hidden="true" className="absolute bottom-12 left-7 top-7 w-px bg-primary/25 md:bottom-auto md:left-[16.666%] md:right-[16.666%] md:top-7 md:h-px md:w-auto" />
          {powderTimelineMilestones.map(({ days, title, text, Icon }) => (
            <li key={days} className="relative grid grid-cols-[56px_1fr] items-start gap-x-5 md:flex md:flex-col md:items-center md:text-center">
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card text-primary">
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div className="min-w-0 md:mt-6">
                <p className="text-[18px] font-semibold text-primary">{days} Days</p>
                <h3 className="mt-2 text-[24px] font-medium leading-tight">{title}</h3>
                <p className="mt-3 text-[17px] leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}