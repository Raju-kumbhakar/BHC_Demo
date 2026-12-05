import React from "react";
import { Section, Btn, CtaBand, Reveal } from "./Shared";
import { services } from "../Data";

const list = [services.student, services.ttt, services.corporate];
const Programs = () => (
  <>
    <Section title="Our Programmes" intro="Three focused offerings, each customised to the client. Detailed topics and scope are shared through a proposal or direct discussion.">
      <div className="grid md:grid-cols-3 gap-6">
        {list.map((s, n) => (
          <Reveal key={s.path} delay={n * 0.12}>
            <article className="glass glass-hover rounded-3xl p-7 flex flex-col h-full">
              <p className="text-xs text-green font-semibold tracking-wide">{s.audience}</p>
              <h3 className="font-serif text-2xl font-bold mt-3">{s.title}</h3>
              <p className="text-navy/75 text-sm mt-3 leading-relaxed flex-1">{s.tagline}</p>
              <div className="mt-7 flex flex-col gap-3"><Btn to={s.path} variant="outline" className="!py-2.5 text-sm">View Programme</Btn><Btn to={`/contact?type=${encodeURIComponent(s.type)}`} className="!py-2.5 text-sm">Enquire About Training</Btn></div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
    <CtaBand />
  </>
);
export default Programs;
