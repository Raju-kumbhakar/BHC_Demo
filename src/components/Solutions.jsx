import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaCheck, FaPhone, FaClipboardList } from "react-icons/fa6";
import { Section, Reveal, Btn, ICONS } from "./Shared";
import { CONTACT, campusModels, corporateCategories, educatorCategories } from "../Data";

/* ---------- Call Us | Enquire Now ---------- */
// "Call Us" dials on phones and also copies the number, so it works on desktop where tel: links do nothing.
export const CallEnquire = ({ enquirePath, enquireLabel = "Enquire Now" }) => {
  const [copied, setCopied] = useState(false);
  const onCall = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch { /* clipboard unavailable: the tel: link still works on phones */ }
  };
  return (
    <div className="w-full max-w-xl">
      <div className="flex flex-col sm:flex-row gap-4">
        <Btn href={`tel:+91${CONTACT.phone}`} onClick={onCall} className="flex-1 gap-2"><FaPhone aria-hidden="true" className="text-sm" />Call Us</Btn>
        <Btn to={enquirePath} variant="light" className="flex-1 gap-2"><FaClipboardList aria-hidden="true" className="text-sm" />{enquireLabel}</Btn>
      </div>
      <p role="status" aria-live="polite" className="mt-3 text-sm text-gold min-h-[1.25rem]">{copied ? `Number copied: ${CONTACT.phoneDisplay}` : ""}</p>
    </div>
  );
};

// Dark closing band with the original logo as a watermark.
export const ConnectBand = ({ title, text, line, enquirePath }) => (
  <section className="px-4 md:px-6 pb-12 md:pb-16">
    <Reveal>
      <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30 text-center">
        <img src="/images/bhc-logo.png" alt="" aria-hidden="true" className="absolute right-6 top-1/2 -translate-y-1/2 w-48 md:w-64 opacity-[0.06] rounded-full pointer-events-none" />
        <div className="px-6 md:px-14 py-10 md:py-12 relative flex flex-col items-center">
          <h2 className="font-serif text-2xl md:text-4xl font-bold max-w-3xl leading-snug"><span className="gold-text">{title}</span></h2>
          {text && <p className="mt-4 max-w-3xl text-ivory/90 leading-relaxed">{text}</p>}
          {line && (
            <>
              <hr className="w-full max-w-3xl border-0 h-px bg-gold/40 my-6" aria-hidden="true" />
              <p className="max-w-3xl text-ivory/90 leading-relaxed mb-6">{line}</p>
            </>
          )}
          {!line && <div className="h-6" />}
          <CallEnquire enquirePath={enquirePath} />
        </div>
      </div>
    </Reveal>
  </section>
);

/* ---------- Expandable category ---------- */
// Alternating navy / purple gradient headers, gold headings, ivory descriptions, logo watermark when open.
const Accordion = ({ group, index, enquirePath }) => {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const Icon = ICONS[group.icon];
  return (
    <Reveal delay={(index % 4) * 0.05}>
      <div className={`acc ${index % 2 === 0 ? "acc-blue" : "acc-purple"} rounded-2xl overflow-hidden`}>
        <h3 className="m-0">
          <button
            type="button" id={`${uid}-b`} aria-expanded={open} aria-controls={`${uid}-p`} onClick={() => setOpen(!open)}
            className="w-full flex items-center gap-4 text-left px-5 py-4 md:px-6 md:py-5 cursor-pointer"
          >
            <span className="w-11 h-11 shrink-0 rounded-xl bg-white/10 border border-gold/40 flex items-center justify-center"><Icon className="w-5 h-5 text-gold" aria-hidden="true" /></span>
            <span className="flex-1 min-w-0">
              <span className="block font-serif text-lg md:text-xl font-bold text-gold leading-snug">{group.title}</span>
              <span className="block text-sm text-ivory/85 mt-0.5">{group.items.length} {group.unit}</span>
            </span>
            <FaChevronDown aria-hidden="true" className={`shrink-0 text-gold transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </button>
        </h3>
        <div
          id={`${uid}-p`} role="region" aria-labelledby={`${uid}-b`} inert={!open}
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="acc-body relative px-5 md:px-6 py-5 border-t border-gold/30">
              <img src="/images/bhc-logo.png" alt="" aria-hidden="true" className="absolute right-3 bottom-3 w-20 md:w-24 opacity-[0.06] rounded-full pointer-events-none" />
              {group.blurb && <p className="relative italic text-ivory/90 leading-relaxed mb-4 max-w-3xl">{group.blurb}</p>}
              <ul className="relative sm:columns-2 gap-x-8">
                {group.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-ivory/95 text-[15px] leading-snug mb-2.5 break-inside-avoid">
                    <FaCheck aria-hidden="true" className="mt-1 shrink-0 text-[11px] text-gold" /><span>{it}</span>
                  </li>
                ))}
              </ul>
              <div className="relative mt-5">
                <Link to={`${enquirePath}?category=${group.slug}`} className="inline-flex items-center rounded-full border border-gold/70 px-5 py-2 text-sm font-semibold text-ivory hover:bg-gold hover:text-navy transition-colors">Enquire Now</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export const CategoryList = ({ groups, enquirePath }) => (
  <div className="max-w-4xl mx-auto space-y-4">
    {groups.map((g, k) => <Accordion key={g.slug} group={g} index={k} enquirePath={enquirePath} />)}
  </div>
);

/* ---------- Campus to Corporate: flexible institutional programmes ---------- */
export const CampusExtras = ({ enquirePath }) => (
  <>
    <Section center title="Flexible Institutional Development Programmes" intro="Diverse Formats. Tailored Engagements. Meaningful Transformation.">
      <Reveal>
        <p className="max-w-3xl mx-auto text-center text-navy/80 leading-relaxed">At Bhavi Craft, we recognise that every institution has distinct developmental objectives, academic schedules and professional readiness requirements. Our flexible programme models are designed to accommodate these diverse needs while fostering continuous development and meaningful transformation.</p>
      </Reveal>
      <Reveal>
        <div className="mt-8 rounded-2xl overflow-hidden shadow-xl border border-gold/25 bg-white/60">
          <div className="navy-band px-5 md:px-6 py-3.5"><h3 className="font-serif text-lg md:text-xl font-bold text-gold">Our Programme Models</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Programme models with their duration and delivery frequency</caption>
              <thead>
                <tr className="bg-navy/5 text-navy">
                  <th scope="col" className="px-5 md:px-6 py-3 font-semibold">Programme Model</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Duration</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Delivery Frequency</th>
                </tr>
              </thead>
              <tbody>
                {campusModels.map(([model, duration, freq]) => (
                  <tr key={model} className="border-t border-navy/10 odd:bg-white/40">
                    <th scope="row" className="px-5 md:px-6 py-3 font-medium text-navy">{model}</th>
                    <td className="px-4 py-3 text-navy/80">{duration}</td>
                    <td className="px-4 py-3 text-navy/80">{freq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </Section>
    <ConnectBand
      title="Your Objectives. Your Schedule. Our Expertise."
      text="All programme durations, content frameworks, delivery methodologies and engagement schedules can be customised to align with institutional priorities, departmental requirements and desired developmental outcomes."
      line="For detailed programme information and customised institutional proposals, connect with our team."
      enquirePath={enquirePath}
    />
  </>
);

/* ---------- Corporate Development Solutions ---------- */
export const CorporateExtras = ({ enquirePath }) => (
  <>
    <Section center title="Corporate Development Solutions" intro="Empowering Individuals. Strengthening Teams. Transforming Organisations." id="solutions">
      <CategoryList groups={corporateCategories} enquirePath={enquirePath} />
    </Section>
    <ConnectBand
      title="Your Business Objectives. Our Development Expertise."
      line="Connect with our team for detailed programme information and customised corporate development solutions."
      enquirePath={enquirePath}
    />
  </>
);

/* ---------- Educator & Facilitator Development Solutions (TTT) ---------- */
export const EducatorExtras = ({ enquirePath }) => (
  <>
    <Section center title="Educator & Facilitator Development Solutions" intro="Enhancing Competence. Strengthening Connections. Transforming Facilitation." id="solutions">
      <Reveal><p className="max-w-3xl mx-auto text-center text-navy/80 leading-relaxed mb-8">Purposefully designed development interventions addressing the evolving responsibilities, challenges and aspirations of educators, trainers and academic leaders.</p></Reveal>
      <CategoryList groups={educatorCategories} enquirePath={enquirePath} />

      <Reveal>
        <article className="card-dark rounded-3xl p-7 md:p-8 mt-10 max-w-4xl mx-auto relative overflow-hidden">
          <img src="/images/bhc-logo.png" alt="" aria-hidden="true" className="absolute right-4 bottom-4 w-28 opacity-[0.07] rounded-full pointer-events-none" />
          <h3 className="relative font-serif text-2xl font-bold">Bridging Generational Perspectives</h3>
          <p className="relative mt-3 text-ivory/90 leading-relaxed">Effective facilitation extends beyond subject expertise and instructional delivery. It requires an understanding of evolving learner psychology, generational perspectives, emotional needs and behavioural dynamics.</p>
          <p className="relative mt-3 text-ivory/90 leading-relaxed">Our interventions empower educators to bridge intergenerational gaps, strengthen teacher–student relationships and cultivate an environment of mutual respect, empathy and meaningful engagement.</p>
        </article>
      </Reveal>

      <Reveal>
        <div className="mt-10 text-center max-w-3xl mx-auto">
          <h3 className="font-serif text-2xl font-bold">Flexible Engagement Formats</h3>
          <p className="mt-3 text-navy/80 leading-relaxed">Short-term Workshops • Intensive Programmes • Bootcamps • Periodic Development Sessions • Annual Development Programmes • Customised Interventions</p>
          <p className="mt-2 font-semibold text-eggplant">Online • Offline • Hybrid</p>
        </div>
      </Reveal>
    </Section>
    <ConnectBand
      title="Developing Those Who Develop Others."
      line="Connect with our team for detailed programme frameworks, customised interventions and institutional proposals."
      enquirePath={enquirePath}
    />
  </>
);
