import React from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { Section, usePageMeta } from "./Shared";
import EnquiryForm from "./EnquiryForm";
import { bySlug, forms } from "../Data";

const Enquiry = () => {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const category = params.get("category") || ""; // e.g. /enquire/individuals?category=public-speaking pre-selects that category
  const p = bySlug(slug); const f = forms[slug];
  usePageMeta(p ? `${f.title} | Bhavi Craft` : "Enquiry | Bhavi Craft");
  if (!p || !f) return <Navigate to="/contact" replace />;
  return (
    <Section title={f.title} intro={f.intro}>
      <h1 className="sr-only">{f.title}</h1>
      <div className="max-w-4xl">
        <EnquiryForm key={`${p.slug}-${category}`} preselect={category} id={p.slug} title="Submit Enquiry" subject={`${p.title} enquiry from bhavicraft.in`} fields={f.fields} submitLabel="Submit Enquiry" />
        <p className="mt-5 text-sm"><Link className="underline" to={p.path}>← Back to {p.title}</Link></p>
      </div>
    </Section>
  );
};
export default Enquiry;
