import { useEffect } from "react";
import { ArrowUpRight, BookOpen, Check, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import ingredientPhoto from "@/assets/dmannose-pure-ingredient.png.asset.json";

const studies = [
  { journal: "World Journal of Urology", year: "2014", badge: "PubMed", title: "D-Mannose Powder for Prevention of Recurrent UTIs in Women", type: "Randomized clinical trial", text: "308 women were assigned to D-mannose, an antibiotic, or no prevention. With 2 g of D-mannose daily for 6 months, 14.6% had a repeat UTI, versus 60.8% with no prevention. D-mannose was well tolerated.", url: "https://pubmed.ncbi.nlm.nih.gov/23633128/" },
  { journal: "Journal of Clinical Urology", year: "2014", badge: "Journal", title: "Oral D-Mannose in Recurrent Urinary Tract Infections in Women", type: "Small clinical study", text: "In a study of 60 women, the average time before the next UTI was 200 days with D-mannose, versus 52.7 days in the antibiotic comparison group. Women also reported less bladder discomfort and urgency.", url: "https://doi.org/10.1177/2051415813518332" },
  { journal: "European Review for Medical and Pharmacological Sciences", year: "2016", badge: "PubMed", title: "D-Mannose: A Promising Support for Acute UTIs in Women", type: "Pilot study", text: "This small pilot reported improved urinary comfort and quality of life. Over 6 months, 4.5% of the prevention group had a repeat UTI, compared with 33.3% of the group without prevention.", url: "https://pubmed.ncbi.nlm.nih.gov/27424995/" },
  { journal: "American Journal of Obstetrics & Gynecology", year: "2020", badge: "PubMed", title: "D-Mannose vs Other Agents for Recurrent UTI Prevention", type: "Systematic review & meta-analysis", text: "A review pooling earlier studies found fewer recurrent UTIs with D-mannose than with no treatment. The authors noted a small evidence base and limitations in study quality; later research has found mixed results.", url: "https://pubmed.ncbi.nlm.nih.gov/32497610/" },
  { journal: "Current Urology", year: "2026", badge: "Journal", title: "A Triple-Blind, Placebo-Controlled Study of UTI Symptoms", type: "Canadian clinical study", text: "A London, Ontario study of UClear, a different D-mannose product, reported less urinary bother by day 4. Urinary frequency resolved in 43% versus 20% on placebo, but overall symptom severity did not differ significantly.", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12931943/" },
  { journal: "PLoS One", year: "2008", badge: "PubMed", title: "How D-Mannose Works: Exploring E. coli Adhesion", type: "Laboratory research, not a clinical trial", text: "Laboratory research explores how mannose binding to bacterial adhesion proteins may interfere with E. coli attachment. This helps explain a possible mechanism, but does not establish a benefit in people.", url: "https://pubmed.ncbi.nlm.nih.gov/18446213/" },
];

const stats = [
  { value: "2,000", unit: "mg", label: "per scoop, matching the daily amount in the 2014 trial", source: "Kranjčec 2014 · World J Urol" },
  { value: "200", unit: "days", label: "average time before the next UTI, vs 52.7 days in the comparison group", source: "Porru 2014 · J Clin Urol" },
  { value: "14.6", unit: "%", label: "had a repeat UTI over 6 months, vs 60.8% with no prevention", source: "Kranjčec 2014 · World J Urol" },
  { value: "6", unit: "months", label: "of daily use studied in women with recurring UTIs", source: "Kranjčec 2014 · World J Urol" },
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
          <p className="flex items-center gap-2 text-xs font-bold uppercase"><BookOpen size={16} className="text-primary" aria-hidden />Backed by published research</p>
          <h2 id="published-research-title" className="mt-5 text-[32px] md:text-[44px] leading-tight font-semibold">D-Mannose Has Been Studied in Published Clinical Trials Since 2014</h2>
          <p className="mt-5 text-[17px] leading-relaxed max-w-[800px]">D-mannose has been studied for recurrent urinary tract infections (UTIs) in women. Here’s what the research has found, and where the evidence is still evolving.</p>
        </header>

        <div className="mt-9 flex gap-4 items-start border-y border-primary/25 py-6">
          <FlaskConical size={28} className="text-primary shrink-0 mt-1" aria-hidden />
          <div>
            <p className="font-semibold text-[18px]">Published findings. Open sources. A balanced perspective.</p>
            <p className="mt-2 text-[15px] leading-relaxed">Early studies reported promising results, but a larger 2024 placebo-controlled trial found no significant prevention benefit. These studies examine D-mannose, not the finished UriRose formula. <a href="https://pubmed.ncbi.nlm.nih.gov/38587819/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 font-semibold">Read the 2024 trial<ArrowUpRight className="inline ml-1" size={14} aria-hidden /></a></p>
          </div>
        </div>

        <div aria-label="Findings from early studies" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mt-12">
          {stats.map((stat) => <div key={stat.value} className="text-center flex flex-col items-center">
            <div className="flex flex-col justify-center items-center w-36 h-36 rounded-full border border-primary bg-card">
              <span className="research-number text-[34px] font-semibold leading-tight">{stat.value}</span>
              <span className="text-sm font-medium mt-1">{stat.unit}</span>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed max-w-[240px]">{stat.label}</p>
            <p className="mt-3 text-[11px] leading-relaxed">Source: {stat.source}</p>
          </div>)}
        </div>

        <div className="mt-14 mb-6 flex items-center justify-between gap-4 border-b border-primary/25 pb-4">
          <h3 className="text-[26px] font-semibold">Explore the research</h3>
          <span className="text-xs font-medium shrink-0">06 publications</span>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {studies.map((study, index) => <article key={study.url} className="research-study-card bg-card border border-border rounded-lg p-6 flex flex-col min-w-0">
            <div className="flex justify-between items-center gap-3">
              <span className="inline-flex gap-1.5 items-center text-xs font-semibold"><BookOpen size={14} className="text-primary" aria-hidden />{study.badge}</span>
              <span className="text-xs">0{index + 1}</span>
            </div>
            <p className="mt-5 text-xs font-semibold leading-relaxed">{study.journal} · {study.year}</p>
            <h4 className="mt-3 text-[20px] font-semibold leading-snug">{study.title}</h4>
            <p className="mt-3 text-xs font-medium">{study.type}</p>
            <p className="mt-4 text-[15px] leading-relaxed">{study.text}</p>
            <a href={study.url} target="_blank" rel="noopener noreferrer" aria-label={`Read the study: ${study.title}`} className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">Read the study<ArrowUpRight size={16} className="text-primary" aria-hidden /></a>
          </article>)}
        </div>

        <div className="grid md:grid-cols-2 items-center gap-8 md:gap-14 mt-16">
          <div>
            <h3 className="text-[30px] font-semibold leading-tight">What the Research Shows</h3>
            <ul className="mt-6">
              {["Early trials reported fewer recurrent UTIs in women", "Studied at 2,000 mg a day, the amount in every scoop", "May interfere with E. coli attachment to bladder cells", "A drug-free option studied for daily urinary tract support", "Generally well tolerated in the cited studies", "Published clinical trials since 2014, with mixed findings"].map((item) => <li key={item} className="flex gap-3 border-b border-primary/20 py-4 text-[16px] leading-relaxed"><Check size={18} className="text-primary shrink-0 mt-1" aria-hidden /><span>{item}</span></li>)}
            </ul>
          </div>
          <img src={ingredientPhoto.url} alt="Pure D-mannose powder with a measuring scoop" width={1254} height={1254} loading="lazy" className="w-full aspect-square object-cover rounded-lg" />
        </div>

        <div className="mt-12 text-center">
          <Button className="min-h-14 h-auto w-full max-w-[600px] rounded-[6px] py-4 px-6 text-[17px] font-semibold" onClick={() => document.getElementById("packages")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" })}>Shop D-Mannose Powder</Button>
          <p className="mt-4 text-sm">180-day money-back guarantee</p>
        </div>
        <p className="mt-8 text-xs leading-relaxed">Study results describe the people in those studies and individual results may vary. D-mannose has been studied with mixed results, and not all studies found a benefit. Consult a healthcare practitioner if you are pregnant or breastfeeding, or if you have a fever, painful urination, spasms or blood in your urine, or if symptoms persist or worsen.</p>
      </div>
    </section>
  );
}