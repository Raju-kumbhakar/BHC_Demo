import React from "react";
import { Section, Card, CtaBand, Reveal, Logo } from "./Shared";

const craft = [["Confront", "Face what holds you back."], ["Recognise", "See the potential within."], ["Attempt", "Try what you once thought you couldn't."], ["Forge", "Strengthen capability through practice."], ["Thrive", "Own it and use it independently."]];

const About = () => (
  <>
    <section className="max-w-6xl mx-auto px-6 pt-14 pb-8 grid md:grid-cols-3 gap-10 items-center">
      <Reveal className="md:col-span-2">
        <h1 className="font-serif text-4xl md:text-6xl font-extrabold leading-tight">About <span className="gold-text">Bhavi Craft</span></h1>
        <p className="mt-6 text-lg text-navy/75 leading-relaxed max-w-2xl">Bhavi Craft is a holistic personality development and learning partner. We craft the skills within an individual, help them discover their own capability, and create the moment of “Yes, I can” and, finally, “Yes, I did it!”</p>
      </Reveal>
      <Reveal delay={0.15} className="flex justify-center"><div className="glass rounded-[2rem] p-4 float-slow"><Logo variant="full" className="h-56 w-auto" /></div></Reveal>
    </section>
    <Section>
      <div className="grid md:grid-cols-2 gap-6">
        <Reveal><Card title="Our Vision">{/* TODO: confirm vision statement */}To be a trusted partner in building capable, confident and growth-ready people.</Card></Reveal>
        <Reveal delay={0.1}><Card title="Our Mission">{/* TODO: confirm mission statement */}To deliver practical, engaging training that turns potential into performance for students, educators and professionals.</Card></Reveal>
      </div>
    </Section>
    <Section dark title="Our Training Philosophy" intro="There is a huge difference between believing you can do something and experiencing that you did it. We create safe conditions to attempt, practise and receive honest feedback, so capability becomes personal evidence.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {craft.map(([t, d], n) => (
          <Reveal key={t} delay={n * 0.08}>
            <div className="glass-dark rounded-2xl p-5 h-full border-t-4 !border-t-gold">
              <span className="text-gold font-serif text-3xl font-bold">{n + 1}</span>
              <h3 className="font-serif font-bold text-lg mt-1">{t}</h3><p className="text-sm text-white/70 mt-1">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
    <Section title="Experiential Learning" intro="Role-plays, presentations, group activities and real-life challenges are not just activities. They are opportunities for participants to experience their own capability." />
    <Section title="Meet the Founder">
      <Reveal>
        <div className="glass rounded-3xl p-8 flex flex-col sm:flex-row gap-8 items-start max-w-3xl">
          <div className="w-40 h-40 bg-gradient-to-br from-navy/10 to-gold/20 rounded-2xl shrink-0 flex items-center justify-center text-xs text-navy/50">Photo</div>
          <div><h3 className="font-serif text-2xl font-bold">Himani S.</h3><p className="text-green text-sm font-semibold">Founder, Bhavi Craft</p>
            <p className="mt-3 text-navy/75 leading-relaxed">{/* TODO: add authentic founder biography */}Founder introduction to be added.</p></div>
        </div>
      </Reveal>
    </Section>
    <CtaBand />
  </>
);
export default About;
