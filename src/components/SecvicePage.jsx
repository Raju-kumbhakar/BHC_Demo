import React from "react";
import { Section, CtaBand, Reveal, ProgrammeVisual, Btn, usePageMeta } from "./Shared";
import { CampusExtras, CorporateExtras, EducatorExtras } from "./Solutions";

// Extra, publicly visible sections that sit between the content blocks and the closing enquiry band.
const extras = { "campus-to-corporate": CampusExtras, "corporate-training": CorporateExtras, ttt: EducatorExtras };

// One layout for all three programme pages, driven by the data in Data.jsx.
const ServicePage = ({ p }) => {
  usePageMeta(`${p.title} | Bhavi Craft`, p.line);
  const Extras = extras[p.slug];
  return (
    <>
      <section className="px-4 md:px-6 pt-8">
        <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30">
          <div className="px-8 md:px-14 py-12 md:py-14 grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3">
              <p className="text-gold text-sm font-semibold tracking-wide">{p.eyebrow}</p>
              <h1 className="font-serif text-3xl md:text-5xl font-extrabold mt-3 leading-tight">
                {p.h1Lines ? <>{p.h1Lines[0]}<br /><span className="gold-text">{p.h1Lines[1]}</span></> : p.h1}
              </h1>
              {p.subtitle && <p className="font-serif text-xl mt-4 text-gold">{p.subtitle}</p>}
              <p className="mt-4 text-ivory/90 text-lg leading-relaxed">{p.lead || p.line}</p>
              <p className="mt-3 text-ivory/70 text-sm">{p.heroAudience || p.audience}</p>
              <div className="mt-7 flex flex-col sm:flex-row gap-4">
                <Btn to={p.enquirePath}>{p.enquire}</Btn>
                <Btn to={p.enquirePath} variant="light">Request a Proposal</Btn>
              </div>
            </div>
            <div className="lg:col-span-2"><ProgrammeVisual p={p} priority className="rounded-3xl aspect-[4/3] shadow-xl" pos={p.slug === "ttt" ? "center 30%" : "center"} /></div>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {p.blocks.map(([h, t], k) => (
            <Reveal key={h} delay={(k % 2) * 0.06} className="h-full">
              <article className="glass rounded-3xl p-7 h-full">
                <h2 className="font-serif text-2xl font-bold">{h}</h2>
                {typeof t === "string" ? (
                  <p className="mt-3 text-navy/80 leading-relaxed">{t}</p>
                ) : (
                  <>
                    <ul className="mt-3 space-y-1.5 text-navy/80 leading-relaxed">
                      {t.list.map((li) => <li key={li} className="flex gap-2.5"><span className="mt-2.5 w-1.5 h-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" /><span>{li}</span></li>)}
                    </ul>
                    {t.text && <p className="mt-4 text-navy/80 leading-relaxed">{t.text}</p>}
                  </>
                )}
              </article>
            </Reveal>
          ))}
        </div>
        {p.note && <p className="mt-6 text-sm text-navy/60">{p.note}</p>}
      </Section>

      {Extras && <Extras enquirePath={p.enquirePath} />}

      <CtaBand title={p.enquire} text="Tell us about your requirements and we will connect with you to discuss them." primary={[p.enquire, p.enquirePath]} secondary={["Request a Proposal", p.enquirePath]} />
    </>
  );
};
export default ServicePage;
