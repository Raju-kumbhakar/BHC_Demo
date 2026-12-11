import React from "react";
import { Section, Reveal, Btn, Tri, ICONS, usePageMeta } from "./Shared";
import { CategoryList, ConnectBand } from "./Solutions";
import { programmes, individualCategories, individualAudience, individualFormats } from "../Data";

const p = programmes[3];

const Individuals = () => {
  usePageMeta("For Individuals | Bhavi Craft", "Personal and professional development for all age groups: public speaking, interview preparation, confidence building, communication skills and personality development.");
  return (
    <>
      {/* Banner */}
      <section className="px-4 md:px-6 pt-8">
        <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30">
          <div className="px-8 md:px-14 py-12 md:py-14 relative">
            <img src="/images/bhc-logo.png" alt="" aria-hidden="true" className="absolute right-6 top-1/2 -translate-y-1/2 w-56 md:w-72 opacity-[0.07] rounded-full pointer-events-none" />
            <p className="relative text-gold text-sm font-semibold tracking-widest">SKILLING<Tri />DEVELOPING<Tri />TRANSFORMING</p>
            <h1 className="relative font-serif text-3xl md:text-5xl font-extrabold mt-3 leading-tight">Discover Yourself.<br /><span className="gold-text">Transform Your Personality.</span></h1>
            <p className="relative mt-5 max-w-3xl text-ivory/90 text-lg leading-relaxed">Personalised development interventions designed to strengthen confidence, refine communication, enhance self-expression and empower individuals to navigate personal and professional challenges.</p>
            <p className="relative mt-4 text-gold text-sm font-medium">All Age Groups • Online &amp; Offline • Individual &amp; Group Sessions</p>
            <div className="relative mt-7"><Btn to="/individuals#programmes" className="w-full sm:w-auto">Explore Programmes</Btn></div>
          </div>
        </div>
      </section>

      {/* Five expandable categories, 44 programmes in all */}
      <Section center id="programmes" title="Personal & Professional Development Solutions" intro="Discover Your Strengths. Enhance Your Capabilities. Transform Yourself.">
        <Reveal><p className="text-center text-navy/80 mb-8">Every individual has potential. Every journey is unique.</p></Reveal>
        <CategoryList groups={individualCategories} enquirePath={p.enquirePath} />
      </Section>

      {/* Who is it for */}
      <Section center title="Who Is It For?" intro="Development has no age limit." className="!pt-0">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {individualAudience.map(([label, icon], k) => {
            const Icon = ICONS[icon];
            return (
              <Reveal key={label} delay={(k % 4) * 0.05} className="h-full">
                <li className="glass rounded-2xl p-5 h-full flex flex-col items-center text-center gap-3">
                  <span className="w-11 h-11 rounded-xl bg-navy flex items-center justify-center"><Icon className="w-5 h-5 text-gold" aria-hidden="true" /></span>
                  <span className="text-sm font-semibold leading-snug">{label}</span>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* Flexible formats */}
      <Section center title="Flexible Development Formats" className="!pt-0">
        <ul className="grid sm:grid-cols-2 gap-4">
          {individualFormats.map(([t, d, icon], k) => {
            const Icon = ICONS[icon];
            return (
              <Reveal key={t} delay={(k % 2) * 0.05} className="h-full">
                <li className="card-dark rounded-2xl p-5 h-full">
                  <Icon className="w-5 h-5 text-gold" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-bold mt-3">{t}</h3>
                  <p className="mt-1 text-ivory/90 text-sm leading-relaxed">{d}</p>
                </li>
              </Reveal>
            );
          })}
        </ul>

        <Reveal>
          <article className="acc acc-purple rounded-3xl p-7 md:p-8 mt-8 relative overflow-hidden">
            <img src="/images/bhc-logo.png" alt="" aria-hidden="true" className="absolute right-4 bottom-4 w-28 opacity-[0.08] rounded-full pointer-events-none" />
            <h3 className="relative font-serif text-2xl font-bold text-gold">Beyond Conventional Training</h3>
            <p className="relative mt-3 text-ivory/90 leading-relaxed max-w-3xl">We believe personal development is not about changing who you are. It is about discovering who you truly are, recognising your capabilities and developing the confidence to express them.</p>
            <hr className="relative border-0 h-px bg-gold/40 my-5" aria-hidden="true" />
            <p className="relative italic font-medium text-ivory">Experience before explanation. Discovery before instruction.</p>
          </article>
        </Reveal>
      </Section>

      <ConnectBand
        title="Your Journey. Your Pace. Your Transformation."
        text="Connect with us to explore a development programme aligned with your age, aspirations, requirements and preferred schedule."
        enquirePath={p.enquirePath}
      />
    </>
  );
};
export default Individuals;
