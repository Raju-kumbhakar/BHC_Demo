import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Section } from "./Shared";
import { CONTACT } from "../Data";

const f = "w-full bg-white/60 backdrop-blur border border-white/80 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-gold focus:bg-white/90 transition";
const types = ["School", "College / Institution", "Corporate / Organisation", "Teacher / Trainer", "Other"];
const interests = ["Student Development & Employability", "Train the Trainer (TTT)", "Corporate Training & Development", "Future Ready School Program", "Not sure yet"];

const Field = ({ label, req, children }) => <label className="block text-sm font-medium">{label}{req && <span className="text-green"> *</span>}<div className="mt-1">{children}</div></label>;

const Contact = () => {
  const [params] = useSearchParams();
  const [sent, setSent] = useState(false);
  return (
    <Section title="Contact Us" intro="Tell us about your learners and goals. We will get back to you with next steps and, where relevant, a tailored proposal.">
      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-5 text-sm glass rounded-3xl p-8 self-start">
          <div><p className="text-navy/60">Contact</p><p className="font-semibold text-base">{CONTACT.name}</p></div>
          <div><p className="text-navy/60">Phone</p><a className="font-semibold text-base underline" href={`tel:+91${CONTACT.phone}`}>{CONTACT.phone}</a></div>
          <div><p className="text-navy/60">Email</p><a className="font-semibold text-base underline break-all" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
          <div><p className="text-navy/60">Website</p><a className="font-semibold text-base underline" href={`https://${CONTACT.site}`} target="_blank" rel="noreferrer">{CONTACT.site}</a></div>
          <a href={`https://wa.me/91${CONTACT.phone}`} target="_blank" rel="noreferrer" className="inline-block bg-green text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:-translate-y-0.5 transition">Chat on WhatsApp</a>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="lg:col-span-3 glass rounded-3xl p-6 md:p-8 grid md:grid-cols-2 gap-4">
          <Field label="Full name" req><input required className={f} /></Field>
          <Field label="Organisation / institution" req><input required className={f} /></Field>
          <Field label="Designation"><input className={f} /></Field>
          <Field label="I am enquiring as" req><select required className={f} defaultValue={params.get("type") || ""}><option value="" disabled>Select</option>{types.map((t) => <option key={t}>{t}</option>)}</select></Field>
          <Field label="Email" req><input type="email" required className={f} /></Field>
          <Field label="Phone / WhatsApp" req><input type="tel" required className={f} /></Field>
          <Field label="Programme of interest"><select className={f} defaultValue=""><option value="" disabled>Select</option>{interests.map((t) => <option key={t}>{t}</option>)}</select></Field>
          <Field label="Approximate participants"><input type="number" min="1" className={f} /></Field>
          <Field label="Preferred delivery"><select className={f} defaultValue=""><option value="" disabled>Select</option><option>On site</option><option>Online</option><option>Blended</option></select></Field>
          <Field label="Preferred timeline"><input className={f} placeholder="e.g. next quarter" /></Field>
          <div className="md:col-span-2"><Field label="Message / requirements"><textarea rows={4} className={f} /></Field></div>
          <label className="md:col-span-2 flex gap-3 text-sm"><input type="checkbox" required className="mt-1" />I agree to Bhavi Craft contacting me about this enquiry and to the processing of my details as described in the Privacy Policy.</label>
          <button className="md:col-span-2 bg-gradient-to-r from-gold to-[#f4c15a] text-navy font-semibold px-6 py-3 rounded-full shadow-lg shadow-gold/30 hover:-translate-y-0.5 transition">Request a Proposal</button>
          {sent && <p role="status" className="md:col-span-2 text-green text-sm font-medium">Thank you. Your enquiry has been noted (demo only: submission is not connected yet).</p>}
        </form>
      </div>
    </Section>
  );
};
export default Contact;

