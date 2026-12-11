import React from "react";
import { Btn, Section, CtaBand, Reveal, ProgrammeVisual, Tri, usePageMeta } from "./Shared";
import HeroCarousel from "./HeroCarousel";
import { Pillars, Mantra, Craft, Methodology, WhyUs } from "./HomeSections";
import { programmes } from "../Data";

const Home = () => {
  usePageMeta("Bhavi Craft | Skilling, Capability Development & Transformation", "Employability, Train-the-Trainer and corporate training programmes for colleges, educators and organisations. Experiential learning, lasting impact.");
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-12 md:pt-14 md:pb-16 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <p className="glass inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest text-navy">SKILLING<Tri />DEVELOPING<Tri />TRANSFORMING</p>
          <h1 className="font-serif text-4xl md:text-6xl font-extrabold leading-[1.1] mt-6">Crafting the Skills to <span className="gold-text">Ignite Potential</span></h1>
          <p className="mt-5 font-serif text-xl md:text-2xl text-eggplant">Potential is not found. It is crafted.</p>
          <p className="mt-4 text-navy/75 text-lg leading-relaxed max-w-xl">A skilling and development organisation facilitating self-discovery, capability building and meaningful transformation through immersive, experience-led interventions.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Btn to="/contact">Request a Proposal</Btn>
            <Btn to="/programmes" variant="outline">Explore Programmes</Btn>
          </div>
        </Reveal>
        <Reveal delay={0.1}><HeroCarousel /></Reveal>
      </section>

      <Pillars />

      <Section title="Our Training & Development Verticals" intro="Purposefully designed training interventions, aligned with institutional aspirations, organisational objectives and evolving professional demands.">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {programmes.map((p, n) => (
            <Reveal key={p.slug} delay={n * 0.08} className="h-full">
              <article className="card-dark rounded-3xl overflow-hidden h-full flex flex-col">
                <ProgrammeVisual p={p} className="aspect-[16/10]" pos={p.slug === "ttt" ? "center 30%" : "center"} />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-serif text-xl font-bold"><span className="text-gold/70 mr-2">{n + 1}.</span>{p.title}</h3>
                  <p className="text-ivory/80 text-xs mt-2 tracking-wide">{p.audience}</p>
                  <p className="text-ivory/90 text-sm mt-3 leading-relaxed">{p.line}</p>
                  {p.extra && <p className="text-ivory/90 text-sm mt-3 leading-relaxed border-l-2 border-gold pl-3">{p.extra}</p>}
                  <p className="text-ivory text-sm mt-3 font-semibold">{p.outcome}</p>
                  <div className="mt-auto pt-5"><Btn to={p.path} className="!py-2.5 text-sm">{p.explore} →</Btn></div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Mantra />
      <Craft />
      <Methodology />
      <WhyUs />
      <div className="pt-4"><CtaBand /></div>
    </>
  );
};
export default Home;
