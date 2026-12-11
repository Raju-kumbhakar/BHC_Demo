import React from "react";
import { FaBrain, FaShoePrints, FaTrophy, FaBullseye, FaChartSimple, FaArrowTrendUp, FaLightbulb, FaSliders, FaSeedling, FaUsers, FaComments, FaBriefcase, FaPersonRunning, FaArrowRight, FaArrowDown } from "react-icons/fa6";
import { Section, Reveal, useSequence, seq } from "./Shared";

/* ---------- Pillars ---------- */
const pillars = [
  ["Skilling", "Building Competence", "Cultivating practical, industry-relevant competencies through experiential and application-oriented learning.", FaBullseye],
  ["Developing", "Enhancing Capability", "Strengthening behavioural competencies, professional confidence and personal effectiveness.", FaChartSimple],
  ["Transforming", "Igniting Potential", "Enabling meaningful shifts in mindset, behaviour and performance for sustained professional growth.", FaArrowTrendUp],
];
export const Pillars = () => (
  <Section title="The Pillars of Our Mantra (Philosophy)" intro="Three interconnected commitments that shape our approach to capability building, professional excellence and sustainable growth.">
    <div className="grid md:grid-cols-3 gap-6">
      {pillars.map(([t, sub, d, Icon], n) => (
        <Reveal key={t} delay={n * 0.08} className="h-full">
          <article className="glass glass-hover rounded-3xl p-7 h-full">
            <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center mb-5 shadow-md"><Icon className="w-6 h-6 text-gold" aria-hidden="true" /></div>
            <h3 className="font-serif text-2xl font-bold">{t}</h3>
            <p className="text-eggplant font-semibold text-sm mt-1">{sub}</p>
            <p className="text-navy/75 text-sm mt-3 leading-relaxed">{d}</p>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

/* ---------- Development Mantra: I CAN -> I WILL TRY -> YES, I DID IT! ---------- */
const mantra = [["I CAN", "Belief", FaBrain], ["I WILL TRY", "Action", FaShoePrints], ["YES, I DID IT!", "Experience", FaTrophy]];
export const Mantra = () => {
  const [ref, n] = useSequence(4, 1000);
  return (
    <Section title="Our Development Mantra (Philosophy)" id="mantra">
      <div ref={ref}>
        <Reveal><h3 className="font-serif text-2xl md:text-3xl font-bold"><span className="text-eggplant">From “I Can” to “I Did It!”</span></h3>
          <p className="mt-4 text-navy/75 text-lg max-w-3xl">There is a profound difference between believing you can do something and experiencing that you actually did it.</p></Reveal>
        <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-2">
          {mantra.map(([t, sub, Icon], k) => (
            <React.Fragment key={t}>
              <div className={`card-dark rounded-3xl p-7 flex-1 text-center ${seq(n > k)}`}>
                <Icon className="w-9 h-9 text-gold mx-auto" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-bold mt-4">{t}</h3>
                <p className="mt-1 text-ivory/85 tracking-widest text-sm uppercase">{sub}</p>
              </div>
              {k < 2 && <span className={`text-gold self-center ${seq(n > k + 1)}`} aria-hidden="true"><FaArrowRight className="hidden md:block" /><FaArrowDown className="md:hidden" /></span>}
            </React.Fragment>
          ))}
        </div>
        <div className={`mt-8 ${seq(n > 3)}`}>
          <p className="max-w-3xl text-navy/80 leading-relaxed">We don’t merely tell people they are capable. We create opportunities for them to discover their capabilities through action, strengthen them through practice and own them through experience.</p>
          <blockquote className="mt-6 border-l-4 border-gold pl-5 font-serif text-xl md:text-2xl text-eggplant max-w-3xl">“The moment of transformation is not merely when a person believes they can — but when they experience that they did.”</blockquote>
        </div>
      </div>
    </Section>
  );
};

/* ---------- CRAFT framework ---------- */
const craft = [
  ["C", "Confront", "Fear", "Face it.", "Face what holds you back.", "Overcome hesitation, self-doubt and fear of judgement within a safe and respectful environment.", "Let me face it."],
  ["R", "Recognise", "Awareness", "Discover it.", "See the potential already within you.", "Discover overlooked strengths and capabilities through reflection, interaction and experiential activities.", "Maybe I can do more than I thought."],
  ["A", "Attempt", "Action", "Try it.", "Try what you once thought you couldn’t.", "Translate belief into action through meaningful challenges, practical experiences and the courage to attempt.", "Let me try."],
  ["F", "Forge", "Capability", "Hone it.", "Strengthen capability through practice.", "Transform initial achievements into dependable competencies through repeated practice and constructive feedback.", "I did it, and now I will do it again."],
  ["T", "Thrive", "Growth", "Live it.", "Own it, and use it independently.", "Internalise acquired capabilities and apply them independently across personal and professional environments.", "I am going to do it."],
];
const Hex = ({ letter }) => (
  <svg viewBox="0 0 100 100" className="w-20 h-20 drop-shadow-lg" aria-hidden="true">
    <polygon points="50,4 93,27 93,73 50,96 7,73 7,27" fill="#4a1d6b" stroke="#f1bd37" strokeWidth="4" />
    <text x="50" y="66" textAnchor="middle" fontSize="46" fontWeight="700" fill="#f1bd37" fontFamily="Playfair Display, Georgia, serif">{letter}</text>
  </svg>
);
export const Craft = () => {
  const [ref, n] = useSequence(6, 1000);
  return (
    <Section dark id="craft" title="The CRAFT Framework" intro="The working mantra behind every Bhavi Craft session. Our five-stage Development Mantra turns hesitation into capability, and capability into action.">
      <ol ref={ref} className="flex flex-col lg:flex-row lg:items-stretch gap-2 lg:gap-1">
        {craft.map(([l, word, label, action, head, desc, quote], k) => (
          <React.Fragment key={l}>
            <li className={`flex-1 flex flex-col items-center text-center px-2 ${seq(n > k)}`}>
              <Hex letter={l} />
              {/* Colour hierarchy: gold = stage name, action and quote; ivory = label, headline and description. */}
              <h3 className="font-serif text-2xl font-bold mt-3 text-gold">{word}</h3>
              <p className="text-sm font-semibold uppercase tracking-widest mt-2 text-ivory">{label}</p>
              <p className="font-semibold mt-2 text-gold">{action}</p>
              <hr className="w-full border-0 h-px bg-gold/60 my-4" aria-hidden="true" />
              <p className="font-semibold text-ivory">{head}</p>
              <p className="text-sm mt-2 leading-relaxed text-ivory/90">{desc}</p>
              <p className="text-sm italic mt-3 font-serif text-gold">“{quote}”</p>
            </li>
            {k < 4 && <li aria-hidden="true" className={`self-center py-2 lg:pt-8 lg:self-start text-gold ${seq(n > k + 1)}`}><FaArrowRight className="hidden lg:block" /><FaArrowDown className="lg:hidden" /></li>}
          </React.Fragment>
        ))}
      </ol>
      <p className={`mt-10 text-center font-serif text-2xl md:text-3xl text-gold ${seq(n > 5)}`}>Personal Growth to Professional Success</p>
    </Section>
  );
};

/* ---------- Methodology & differentiators ---------- */
const steps = [["01", "Experience"], ["02", "Discover"], ["03", "Reflect"], ["04", "Apply"]];
const principles = [["Audience-Centric Approach", FaUsers], ["Experiential Learning", FaPersonRunning], ["Interactive Facilitation", FaComments], ["Real-World Application", FaBriefcase], ["Customised Interventions", FaSliders], ["Outcome-Oriented Development", FaBullseye]];
export const Methodology = () => (
  <Section title="Beyond Conventional Training" intro="At Bhavi Craft, training is not merely the dissemination of information. It is a carefully facilitated process of discovery, reflection and practical application.">
    <Reveal><p className="max-w-3xl text-navy/80 leading-relaxed">Our methodology integrates pedagogical and andragogical principles, audience psychology, experiential learning, behavioural insights and contextualised activities to create engaging, relevant and transformative training experiences.</p></Reveal>
    <ol className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
      {steps.map(([num, t], k) => (
        <Reveal key={t} delay={k * 0.06}><li className="glass rounded-2xl p-5 text-center relative">
          <span className="font-serif text-3xl font-bold text-eggplant">{num}</span><p className="font-semibold mt-1">{t}</p>
        </li></Reveal>
      ))}
    </ol>
    <h3 className="font-serif text-2xl font-bold mt-12">Our Principles</h3>
    <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {principles.map(([t, Icon], k) => (
        <Reveal key={t} delay={k * 0.05} className="h-full"><li className="card-dark rounded-2xl p-6 h-full flex items-center gap-4">
          <Icon className="w-7 h-7 text-gold shrink-0" aria-hidden="true" /><h4 className="font-serif text-lg font-bold text-gold">{t}</h4>
        </li></Reveal>
      ))}
    </ul>
    <Reveal><p className="mt-12 text-center font-serif text-xl md:text-3xl text-eggplant leading-snug max-w-3xl mx-auto">
      Experience before explanation.<br />Discovery before instruction.<br />Application beyond the training room.</p></Reveal>
  </Section>
);

const why = [
  ["Audience Psychology Before Instruction", "Understanding the audience before designing the experience, ensuring relevance, engagement and meaningful participation.", FaBrain],
  ["Practice Over Lectures", "Creating opportunities to experience, experiment and develop capabilities rather than merely absorb information.", FaLightbulb],
  ["Customisation Over Standardisation", "Designing training interventions around audience profiles, developmental requirements and organisational objectives. For corporate engagements, TNI and TNA help identify skill gaps and align training with business priorities.", FaSliders],
  ["Transformation Beyond Training", "Encouraging independent application, constructive reflection and ownership of professional and personal development.", FaSeedling],
];
export const WhyUs = () => (
  <Section title="Why Bhavi Craft?" intro="Experiential learning. Customised interventions. Lasting transformation. Bhavi Craft cultivates the skills and mindset that turn potential into performance.">
    <div className="grid md:grid-cols-2 gap-6">
      {why.map(([t, d, Icon], k) => (
        <Reveal key={t} delay={k * 0.06} className="h-full"><article className="card-dark rounded-3xl p-7 h-full">
          <Icon className="w-8 h-8 text-gold" aria-hidden="true" />
          <h3 className="font-serif text-xl font-bold mt-4">{t}</h3>
          <p className="text-ivory/90 text-sm mt-3 leading-relaxed">{d}</p>
        </article></Reveal>
      ))}
    </div>
  </Section>
);
