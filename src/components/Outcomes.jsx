import React from "react";
import { Section, Card, PrimaryBtn, GhostBtn } from "./Shared";

const li = (a) => a.map((x) => (<li key={x} className="flex gap-3"><span className="text-[#165dfc]">✓</span><span>{x}</span></li>));
const principles = [
  ["Safe before stretching", "Nobody is put on the spot without first being given the footing to try."],
  ["Practice over lectures", "Sessions are activity-led and participant-led."],
  ["Honest, direct feedback", "Specific, firm where needed, always respectful and aimed at the next attempt."],
  ["Participants own the progress", "We create the conditions. Each person chooses to confront, attempt and grow."],
  ["Tailored to your campus", "Content, pace and examples are shaped with you, not lifted from a template."],
];

const Outcomes = () => (
  <>
    <Section id="outcomes" label="What You Can Expect" title="Results for participants and for" accent="your institution.">
      <div className="grid md:grid-cols-2 gap-6">
        <Card><h3 className="text-xl font-semibold mb-4">Participants</h3><ul className="space-y-3 text-white/70 text-sm">
          {li(["Greater clarity about their own strengths", "The confidence to speak, present and attempt", "Practical readiness for interviews and a first workplace", "Ownership of their development, and a method they can keep using"])}</ul></Card>
        <Card><h3 className="text-xl font-semibold mb-4">Your institution</h3><ul className="space-y-3 text-white/70 text-sm">
          {li(["A Capability Assessment summary for each cohort", "A record of Participant Engagement across sessions", "Observations on Participant Performance", "Recommendations for continuing the Development Journey"])}</ul></Card>
      </div>
    </Section>
    <Section id="how" label="How We Work" title="Five commitments in" accent="every session.">
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
        {principles.map(([t, d]) => (<Card key={t}><h3 className="font-semibold">{t}</h3><p className="text-white/70 text-sm mt-2 leading-relaxed">{d}</p></Card>))}
      </div>
    </Section>
    <Section id="support" label="Placements & Support" title="Help that continues" accent="after the programme.">
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="flex flex-col"><h3 className="text-lg font-semibold">Placement drives (optional)</h3><p className="text-white/70 text-sm mt-2 flex-1">Per participant or per batch, as your institution requires. Charged separately.</p><GhostBtn href="#contact" className="mt-5 !py-3 text-sm">Ask About Placement Drives</GhostBtn></Card>
        <Card className="flex flex-col"><h3 className="text-lg font-semibold">Lifetime consulting support</h3><p className="text-white/70 text-sm mt-2 flex-1">Guidance for participants whenever they need it, including after the programme ends.</p><GhostBtn href="#contact" className="mt-5 !py-3 text-sm">Learn How It Works</GhostBtn></Card>
        <Card className="flex flex-col"><h3 className="text-lg font-semibold">Technical & Aptitude Training</h3><p className="text-white/70 text-sm mt-2 flex-1">Arranged on request. Soft skills remain the core of every programme.</p><PrimaryBtn href="#contact" className="mt-5 !py-3 text-sm">Request Add-on Training</PrimaryBtn></Card>
      </div>
    </Section>
  </>
);
export default Outcomes;
