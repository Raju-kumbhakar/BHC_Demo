import React from "react";
import { Section, Btn, CtaBand, Reveal, ProgrammeVisual, usePageMeta } from "./Shared";
import { programmes } from "../Data";

const Programmes = () => {
  usePageMeta("Programmes | Bhavi Craft", "Campus to Corporate, Corporate Trainings & Team Development, Train-the-Trainer and Personal & Professional Development programmes from Bhavi Craft.");
  return (
    <>
      <Section title="Our Programmes" intro="Four focused programmes, each customised to the audience. Detailed topics, duration and commercial terms are shared in customised proposals.">
        <h1 className="sr-only">Bhavi Craft Programmes</h1>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {programmes.map((p, n) => (
            <Reveal key={p.slug} delay={n * 0.08} className="h-full">
              <article className="card-dark rounded-3xl overflow-hidden h-full flex flex-col">
                <ProgrammeVisual p={p} className="aspect-[16/10]" pos={p.slug === "ttt" ? "center 30%" : "center"} />
                <div className="p-6 flex flex-col flex-1">
                  <h2 className="font-serif text-xl font-bold text-gold">{p.title}</h2>
                  <p className="text-ivory/80 text-xs mt-2">{p.audience}</p>
                  <p className="text-ivory/90 text-sm mt-3 leading-relaxed">{p.line}</p>
                  {p.extra && <p className="text-ivory/90 text-sm mt-3 border-l-2 border-gold pl-3">{p.extra}</p>}
                  <p className="text-ivory text-sm mt-3 font-semibold">{p.outcome}</p>
                  <div className="mt-auto pt-5 flex flex-col gap-3">
                    <Btn to={p.path} className="!py-2.5 text-sm">{p.explore}</Btn>
                    <Btn to={p.enquirePath} variant="light" className="!py-2.5 text-sm">{p.enquire}</Btn>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
};
export default Programmes;
