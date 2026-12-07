import { useEffect } from "react";
import { ArrowUpRight, BookOpen, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import ingredientPhoto from "@/assets/dmannose-pure-ingredient.png.asset.json";

const studies = [
  { journal: "World Journal of Urology", year: "2014", badge: "PubMed", title: "D-Mannose Powder for Prevention of Recurrent UTIs in Women", text: "308 women took 2 g of D-mannose powder in water daily for 6 months. 14.6% had a repeat UTI, compared with 60.8% of women who took nothing. D-mannose was well tolerated.", url: "https://pubmed.ncbi.nlm.nih.gov/23633128/" },
  { journal: "Journal of Clinical Urology", year: "2014", badge: "Journal", title: "Oral D-Mannose in Recurrent Urinary Tract Infections in Women", text: "60 women took D-mannose for 6 months. The average time before the next UTI was 200 days, compared with 52.7 days in the comparison group. Women also reported less bladder discomfort and urgency.", url: "https://doi.org/10.1177/2051415813518332" },
  { journal: "European Review for Medical and Pharmacological Sciences", year: "2016", badge: "PubMed", title: "D-Mannose: A Promising Support for Acute UTIs in Women", text: "Women taking D-mannose reported better urinary comfort and quality of life. Over 6 months, 4.5% of the D-mannose group had a repeat UTI, compared with 33.3% of the group that didn't take it.", url: "https://pubmed.ncbi.nlm.nih.gov/27424995/" },
  { journal: "American Journal of Obstetrics & Gynecology", year: "2020", badge: "PubMed", title: "D-Mannose vs Other Agents for Recurrent UTI Prevention", text: "A review that pooled earlier trials found fewer recurrent UTIs with D-mannose than with no treatment.", url: "https://pubmed.ncbi.nlm.nih.gov/32497610/" },
  { journal: "Current Urology", year: "2026", badge: "Journal", title: "A Triple-Blind, Placebo-Controlled Canadian Study", text: "A study run in London, Ontario found women taking D-mannose reported less urinary bother by day 4. 43% saw urinary frequency resolve, compared with 20% on placebo.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12931943/" },
  { journal: "PLoS One", year: "2008", badge: "PubMed", title: "How D-Mannose Works", text: "Research shows D-mannose can bind to E. coli, the bacteria behind most UTIs, and may help stop it from sticking to bladder cells so it can be flushed out.", url: "https://pubmed.ncbi.nlm.nih.gov/18446213/" },
];

const stats = [
  { value: "2,000", unit: "mg", label: "per scoop, the amount used in clinical studies", source: "Kranjčec 2014, World J Urol" },
  { value: "200", unit: "days", label: "average time before the next UTI, vs 52.7 days in the comparison group", source: "Porru 2014, J Clin Urol" },
  { value: "14.6", unit: "%", label: "of women had a repeat UTI over 6 months, vs 60.8% with no prevention", source: "Kranjčec 2014, World J Urol" },
  { value: "6", unit: "months", label: "of daily use studied in women with recurring UTIs", source: "Kranjčec 2014, World J Urol" },
];

const checklist = [
  "Helps reduce the risk of recurrent UTIs in women",
  "Studied at 2,000 mg a day, the same amount in every scoop",
  "May help stop E. coli from sticking to the bladder wall",
  "Drug-free, daily urinary tract support",
  "Well tolerated in studies",
  "Studied in published clinical trials since 2014",
];

export default function PowderPublishedResearch() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  return (
    <section id="published-research" aria-labelledby="published-research-title" className="powder-published-research bg-background text-foreground py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <header className="max-w-[900px]">
          <p className="flex items-center gap-2 text-xs font-bold uppercase"><BookOpen size={16} className="text-primary" aria-hidden />BACKED BY PUBLISHED RESEARCH</p>
          <h2 id="published-research-title" className="mt-5 text-[32px] md:text-[44px] leading-tight font-semibold">D-Mannose Has Been Studied in Published Clinical Trials Since 2014</h2>
          <p className="mt-5 text-[17px] leading-relaxed max-w-[800px]">Health Canada recognizes D-mannose to help reduce the risk of recurrent urinary tract infections (UTIs) in women. Here's what the research has found.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mt-12">
          {stats.map((stat) => <div key={stat.value} className="text-center flex flex-col items-center">
            <div data-testid="research-stat-circle" className="flex flex-col justify-center items-center w-[136px] h-[136px] md:w-40 md:h-40 rounded-full bg-primary text-primary-foreground">
              <span className="research-number text-[36px] md:text-[42px] font-semibold leading-tight">{stat.value}</span>
              <span className="text-sm md:text-base font-medium mt-1">{stat.unit}</span>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed max-w-[240px]">{stat.label}</p>
            <p className="mt-3 text-xs leading-relaxed">Source: {stat.source}</p>
          </div>)}
        </div>

        <div className="mt-14 mb-6 border-b border-primary/25 pb-4">
          <h3 className="text-[26px] font-semibold">Explore the Research</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {studies.map((study) => <article key={study.url} className="research-study-card bg-card border border-border border-t-[3px] border-t-primary rounded-lg p-6 flex flex-col min-w-0">
            <span className="self-start inline-flex gap-1.5 items-center rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold"><BookOpen size={14} aria-hidden />{study.badge}</span>
            <p className="mt-5 text-xs font-semibold leading-relaxed">{study.journal} · {study.year}</p>
            <h4 className="mt-3 text-[20px] font-semibold leading-snug">{study.title}</h4>
            <p className="mt-4 text-[15px] leading-relaxed">{study.text}</p>
            <a href={study.url} target="_blank" rel="noopener noreferrer" aria-label={`Read the study: ${study.title}`} className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">Read the study<ArrowUpRight size={16} className="text-primary" aria-hidden /></a>
          </article>)}
        </div>

        <div className="grid md:grid-cols-2 items-center gap-8 md:gap-14 mt-16">
          <div>
            <h3 className="text-[30px] font-semibold leading-tight">What the Research Shows</h3>
            <ul className="mt-6">
              {checklist.map((item) => <li key={item} className="flex gap-3 border-b border-primary/20 py-4 text-[16px] leading-relaxed"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check size={14} strokeWidth={3} aria-hidden /></span><span>{item}</span></li>)}
            </ul>
          </div>
          <img src={ingredientPhoto.url} alt="D-mannose powder with a measuring scoop" width={1254} height={1254} loading="lazy" className="w-full aspect-square object-cover rounded-lg" />
        </div>

        <div className="mt-12 text-center">
          <Button className="min-h-14 h-auto w-full max-w-[600px] rounded-[6px] py-4 px-6 text-[17px] font-semibold" onClick={() => document.getElementById("packages")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" })}>Shop D-Mannose Powder</Button>
          <p className="mt-4 text-sm">180-Day Money-Back Guarantee</p>
        </div>
        <p className="mt-8 text-xs leading-relaxed">Individual results may vary. Consult a healthcare practitioner if you are pregnant or breastfeeding, or if you have a fever, painful urination, spasms or blood in your urine, or if symptoms persist or worsen.</p>
      </div>
    </section>
  );
}
