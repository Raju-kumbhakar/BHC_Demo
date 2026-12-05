import React from "react";
import { Section, Card, CtaBand, Reveal } from "./Shared";

const ServicePage = ({ s }) => (
  <>
    <section className="px-4 md:px-6 pt-8">
      <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30">
        <div className="px-8 md:px-14 py-16 md:py-20 relative">
          <img src="/images/emblem.png" alt="" aria-hidden="true" className="absolute right-6 top-1/2 -translate-y-1/2 w-56 md:w-72 opacity-10 rounded-full pointer-events-none" />
          <p className="text-gold text-sm font-semibold tracking-wide">{s.audience}</p>
          <h1 className="font-serif text-4xl md:text-6xl font-extrabold mt-4 max-w-3xl leading-tight">{s.title}</h1>
          <p className="font-serif text-xl md:text-2xl mt-5 text-white/90">{s.tagline}</p>
        </div>
      </div>
    </section>
    <Section intro={s.intro} />
    <Section title="What we offer" className="!pt-0">
      <div className={`grid gap-6 ${s.offers.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>{s.offers.map(([t, d], n) => <Reveal key={t} delay={n * 0.08}><Card title={t}>{d}</Card></Reveal>)}</div>
    </Section>
    <Section className="!pt-0">
      <Reveal>
        <div className="glass rounded-3xl p-8 md:p-10 grid md:grid-cols-3 gap-8">
          <div><h3 className="font-serif text-xl font-bold">Our approach</h3><p className="text-navy/75 text-sm mt-3 leading-relaxed">{s.approach}</p></div>
          <div><h3 className="font-serif text-xl font-bold">Delivery options</h3><ul className="mt-3 space-y-2 text-sm text-navy/75">{s.delivery.map((d) => <li key={d} className="flex gap-2"><span className="text-gold">◆</span>{d}</li>)}</ul></div>
          <div><h3 className="font-serif text-xl font-bold">Ideal for</h3><p className="text-navy/75 text-sm mt-3 leading-relaxed">{s.ideal}</p></div>
        </div>
      </Reveal>
    </Section>
    <CtaBand title={s.close || "Let's shape a programme around your needs"} label={s.cta} type={s.type} />
  </>
);
export default ServicePage;
