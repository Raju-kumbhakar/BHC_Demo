import React from "react";
import { Btn, Section, Card, CtaBand, Reveal } from "./Shared";
import { services } from "../Data";

const pillars = [
  ["Skilling", "Building practical, industry-relevant and job-ready skills.", "M4.5 12.75l6 6 9-13.5"],
  ["Developing", "Strengthening capabilities, confidence and professional effectiveness.", "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"],
  ["Transforming", "Enabling meaningful personal, academic and professional growth.", "M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"],
];
const serve = [
  [services.student, "Student Development & Employability", "M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"],
  [services.ttt, "Teacher & Trainer Development (TTT)", "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"],
  [services.corporate, "Corporate Training & Development", "M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0"],
];

const Home = () => (
  <>
    {/* Hero */}
    <section className="max-w-6xl mx-auto px-6 pt-14 pb-16 md:pt-20 md:pb-24 grid lg:grid-cols-2 gap-14 items-center">
      <Reveal>
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest text-green">
          <span className="w-2 h-2 rounded-full bg-gold" /> SKILLING • DEVELOPING • TRANSFORMING
        </span>
        <h1 className="font-serif text-4xl md:text-6xl font-extrabold leading-[1.1] mt-6">Crafting the Skills to <span className="gold-text">Ignite Potential</span></h1>
        <p className="mt-6 text-navy/75 text-lg leading-relaxed max-w-xl">Bhavi Craft empowers students and professionals with the skills, confidence and capabilities needed to succeed in a changing world.</p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4">
          <Btn to="/programs">Explore Our Programs</Btn>
          <Btn to="/contact" variant="outline">Partner With Us</Btn>
        </div>
      </Reveal>
      <Reveal delay={0.15} className="relative">
        <div className="glass rounded-[2rem] p-3 shadow-2xl">
          <img src="/images/hero.jpg" alt="Students collaborating on campus" className="rounded-[1.5rem] w-full aspect-[4/3] object-cover" loading="eager" />
        </div>
        <div className="glass absolute -bottom-6 -left-4 md:-left-8 rounded-2xl p-3 flex items-center gap-3 float-slow">
          <img src="/images/emblem.png" alt="" aria-hidden="true" className="w-12 h-12 rounded-full" />
          <div><p className="font-serif font-bold text-sm leading-tight">Job-ready confidence</p><p className="text-xs text-navy/60">built from campus onward</p></div>
        </div>
      </Reveal>
    </section>

    {/* Pillars */}
    <Section title="Our three pillars" intro="One journey, three commitments, shaped around every learner we work with.">
      <div className="grid md:grid-cols-3 gap-6">
        {pillars.map(([t, d, i], n) => <Reveal key={t} delay={n * 0.12}><Card title={t} icon={i}>{d}</Card></Reveal>)}
      </div>
    </Section>

    {/* Services */}
    <Section dark title="How we can work with you" intro="Detailed scope, topics and duration are shared through a proposal, shaped around your objectives and audience.">
      <div className="grid md:grid-cols-3 gap-6">
        {serve.map(([s, t, icon], n) => (
          <Reveal key={t} delay={n * 0.12}>
            <div className="glass-dark rounded-3xl p-7 h-full flex flex-col hover:-translate-y-1.5 transition duration-300">
              <svg className="w-10 h-10 text-gold mb-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d={icon} /></svg>
              <h3 className="font-serif text-xl font-bold">{t}</h3>
              <p className="text-white/70 text-sm mt-3 leading-relaxed flex-1">{s.audience}</p>
              <Btn to={s.path} variant="light" className="mt-6 !py-2.5 text-sm">Learn More →</Btn>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>

    <div className="pt-16 md:pt-24"><CtaBand /></div>
  </>
);
export default Home;
