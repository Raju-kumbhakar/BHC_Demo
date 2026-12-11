import React from "react";
import { Section, CtaBand, Reveal, PhotoTile, Btn, usePageMeta } from "./Shared";
import { programmes } from "../Data";

const p = programmes[1];
const steps = ["Understand business objectives", "Training Needs Identification (TNI)", "Training Needs Analysis (TNA)", "Customised intervention design", "Facilitation", "Agreed feedback and follow-up"];

const Corporates = () => {
  usePageMeta("For Corporates | Bhavi Craft", "Customised corporate training and team development for leadership teams and working professionals, shaped by TNI and TNA.");
  return (
    <>
      <section className="px-4 md:px-6 pt-8">
        <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30">
          <div className="px-8 md:px-14 py-14">
            <p className="text-gold text-sm font-semibold tracking-widest">FOR CORPORATES</p>
            <h1 className="font-serif text-3xl md:text-5xl font-extrabold mt-3 leading-tight">Enhancing Capabilities.<br /><span className="gold-text">Elevating Performance.</span></h1>
            <p className="mt-4 max-w-3xl text-ivory/90 text-lg leading-relaxed">Empowering professionals, strengthening leadership and driving organisational excellence across every career stage.</p>
          </div>
        </div>
      </section>
      <Section title="Our corporate partnerships" intro="Bhavi Craft works with organisations to facilitate professional effectiveness, behavioural development and leadership capabilities aligned with workplace requirements.">
        <Reveal>
          <article className="card-dark rounded-3xl overflow-hidden grid md:grid-cols-2">
            <PhotoTile src={p.image} alt={p.alt} className="min-h-56" />
            <div className="p-7 flex flex-col">
              <h2 className="font-serif text-2xl font-bold text-gold">{p.title}</h2>
              <p className="mt-3 text-ivory/90 leading-relaxed">Customised interventions for leadership teams and working professionals, with emphasis on communication, collaboration, accountability and practical workplace application.</p>
              <div className="mt-auto pt-5 flex flex-col sm:flex-row gap-3">
                <Btn to={p.path} className="!py-2.5 text-sm">{p.explore}</Btn>
                <Btn to={p.enquirePath} variant="light" className="!py-2.5 text-sm">Request a Corporate Proposal</Btn>
              </div>
            </div>
          </article>
        </Reveal>
      </Section>
      <Section title="Our engagement process" className="!pt-0">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((s, k) => (
            <Reveal key={s} delay={k * 0.05} className="h-full"><li className="glass rounded-2xl p-5 h-full flex gap-4 items-center"><span className="font-serif text-3xl font-bold text-eggplant">{k + 1}</span><p className="font-medium leading-snug">{s}</p></li></Reveal>
          ))}
        </ol>
      </Section>
      <CtaBand title="Developing people. Strengthening teams." text="Tell us about your organisation’s objectives and we will connect with you to discuss them." primary={["Explore Corporate Training", p.path]} secondary={["Request a Corporate Proposal", p.enquirePath]} />
    </>
  );
};
export default Corporates;
