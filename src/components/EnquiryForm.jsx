import React, { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { CONTACT, CONSENT_TEXT, SUCCESS, groupSets } from "../Data";

// Set VITE_ENQUIRY_ENDPOINT (e.g. a Formspree / form-backend URL) in .env to enable real delivery.
// Success is only shown after the endpoint confirms receipt. Without one, we say so honestly.
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT;
const input = "w-full bg-white/70 border border-navy/15 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-gold focus:bg-white transition";
const legend = "block text-sm font-medium mb-2";
const box = "mt-1 shrink-0 accent-[#39234f]";

/* ---------- Checkbox / radio groups ---------- */
const Req = ({ f }) => (f.req ? <><span className="text-eggplant" aria-hidden="true"> *</span><span className="sr-only"> (required)</span></> : null);

const CheckGroup = ({ f, id }) => (
  <fieldset className="min-w-0">
    <legend className={legend}>{f.label}<Req f={f} /></legend>
    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
      {f.options.map((o, k) => (
        <label key={o} htmlFor={`${id}-${f.name}-${k}`} className="flex items-start gap-2.5 text-sm leading-snug cursor-pointer">
          <input id={`${id}-${f.name}-${k}`} type="checkbox" name={f.name} value={o} className={box} /><span>{o}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

const RadioGroup = ({ f, id }) => (
  <fieldset className="min-w-0">
    <legend className={legend}>{f.label}<Req f={f} /></legend>
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {f.options.map((o, k) => (
        <label key={o} htmlFor={`${id}-${f.name}-${k}`} className="flex items-center gap-2.5 text-sm cursor-pointer">
          <input id={`${id}-${f.name}-${k}`} type="radio" name={f.name} value={o} required={f.req} className="accent-[#39234f]" />{o}
        </label>
      ))}
    </div>
  </fieldset>
);

/* ---------- Category + programme picker ---------- */
// Each category has a master checkbox (selects every programme in it) and can be expanded to pick individual programmes.
// `preselect` is a category slug (from ?category=...): that category is ticked and opened when the form loads.
const CategoryCheckbox = ({ checkedCount, total, onChange, label }) => {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = checkedCount > 0 && checkedCount < total; }, [checkedCount, total]);
  return <input ref={ref} type="checkbox" checked={checkedCount === total} onChange={onChange} aria-label={label} className="shrink-0 w-4 h-4 accent-[#39234f]" />;
};

const GroupedPicker = ({ f, id, preselect }) => {
  const groups = groupSets[f.groups];
  const pre = groups.find((g) => g.slug === preselect);
  const [checked, setChecked] = useState(() => new Set(pre ? pre.items : []));
  const [openSlugs, setOpenSlugs] = useState(() => new Set(pre ? [pre.slug] : []));

  const toggleItem = (item) => setChecked((s) => { const n = new Set(s); n.has(item) ? n.delete(item) : n.add(item); return n; });
  const toggleGroup = (g) => setChecked((s) => {
    const n = new Set(s); const all = g.items.every((i) => n.has(i));
    g.items.forEach((i) => (all ? n.delete(i) : n.add(i))); return n;
  });
  const toggleOpen = (slug) => setOpenSlugs((s) => { const n = new Set(s); n.has(slug) ? n.delete(slug) : n.add(slug); return n; });

  return (
    <fieldset className="min-w-0">
      <legend className={legend}>{f.label}<Req f={f} /></legend>
      <p className="text-xs text-navy/60 -mt-1 mb-3">Tick a whole category or open it to choose individual programmes. Select as many as you need.</p>
      <div className="space-y-2.5">
        {groups.map((g) => {
          const count = g.items.filter((i) => checked.has(i)).length;
          const open = openSlugs.has(g.slug);
          const panel = `${id}-${f.name}-${g.slug}`;
          return (
            <div key={g.slug} className="rounded-2xl border border-navy/15 bg-white/50 overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3">
                <CategoryCheckbox checkedCount={count} total={g.items.length} onChange={() => toggleGroup(g)} label={`Select all programmes in ${g.title}`} />
                {/* The category name is recorded with the enquiry whenever any of its programmes is chosen. */}
                {count > 0 && <input type="hidden" name={`${f.name}_category`} value={g.title} />}
                <button type="button" aria-expanded={open} aria-controls={panel} onClick={() => toggleOpen(g.slug)} className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer">
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-semibold text-navy">{g.title}</span>
                    <span className="block text-xs text-navy/60">{count} of {g.items.length} selected</span>
                  </span>
                  <FaChevronDown aria-hidden="true" className={`text-eggplant text-sm transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
              </div>
              {/* Kept in the DOM (just hidden) so ticked programmes are always submitted. */}
              <div id={panel} className={`${open ? "grid" : "hidden"} sm:grid-cols-2 gap-x-6 gap-y-2 px-4 pb-4 pt-1 border-t border-navy/10`}>
                {g.items.map((item, k) => (
                  <label key={item} htmlFor={`${panel}-${k}`} className="flex items-start gap-2.5 text-sm leading-snug cursor-pointer pt-2">
                    <input id={`${panel}-${k}`} type="checkbox" name={f.name} value={item} checked={checked.has(item)} onChange={() => toggleItem(item)} className={box} /><span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
};

/* ---------- Form ---------- */
const EnquiryForm = ({ id, title, subject, fields, submitLabel = "Submit Enquiry", preselect = "" }) => {
  const [state, setState] = useState("idle"); // idle | sending | success | error
  const [err, setErr] = useState("");
  const [vals, setVals] = useState({}); // current select / radio values, used by `showIf`
  const done = useRef(null);

  useEffect(() => { if (state === "success") done.current?.scrollIntoView({ block: "center", behavior: "smooth" }); }, [state]);

  const multi = new Set(fields.flatMap((f) => (f.type === "checkboxes" ? [f.name] : f.type === "grouped" ? [f.name, `${f.name}_category`] : [])));

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {};
    for (const k of new Set(fd.keys())) { const all = fd.getAll(k); data[k] = all.length > 1 || multi.has(k) ? all : all[0]; }
    if (data._gotcha) return; // spam honeypot
    delete data._gotcha;
    if (!ENDPOINT) {
      setState("error");
      setErr("Online submission is not connected yet. Your details are still in the form; please email us instead.");
      return;
    }
    setState("sending"); setErr("");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...data, _subject: subject, programme: id }) });
      if (!res.ok) throw new Error("bad status");
      setState("success");
    } catch {
      setState("error"); setErr("We could not send your enquiry. Your details are still here, so please try again or email us.");
    }
  };

  const onChange = (e) => {
    const t = e.target;
    if (t.name && (t.tagName === "SELECT" || t.type === "radio")) setVals((v) => ({ ...v, [t.name]: t.value }));
  };

  if (state === "success") {
    return (
      <div ref={done} role="status" className="card-dark rounded-3xl p-8 md:p-10 text-center relative overflow-hidden">
        <img src="/images/bhc-logo.png" alt="" aria-hidden="true" className="absolute right-4 bottom-4 w-32 opacity-[0.08] rounded-full pointer-events-none" />
        <h2 className="relative font-serif text-2xl md:text-3xl font-bold text-gold">{SUCCESS.title}</h2>
        <p className="relative mt-4 text-ivory/90 leading-relaxed max-w-xl mx-auto">{SUCCESS.text}</p>
        <p className="relative mt-5 font-serif text-lg text-gold">{SUCCESS.tagline}</p>
      </div>
    );
  }

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;
  const visible = (f) => !f.showIf || f.showIf.in.includes(vals[f.showIf.field]);

  return (
    <form onSubmit={onSubmit} onChange={onChange} aria-labelledby={`${id}-t`} className="glass rounded-3xl p-6 md:p-8 grid md:grid-cols-2 gap-5">
      <h2 id={`${id}-t`} className="md:col-span-2 font-serif text-2xl font-bold">{title}</h2>
      <input type="hidden" name="programme_id" value={id} />
      <div className="hidden" aria-hidden="true"><label>Leave empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      {fields.filter(visible).map((f) => {
        const fid = `${id}-${f.name}`;
        const wide = f.full || ["textarea", "checkboxes", "grouped", "radio", "consent"].includes(f.type);
        const wrap = wide ? "md:col-span-2" : "";
        if (f.type === "checkboxes") return <div key={f.name} className={wrap}><CheckGroup f={f} id={id} /></div>;
        if (f.type === "radio") return <div key={f.name} className={wrap}><RadioGroup f={f} id={id} /></div>;
        if (f.type === "grouped") return <div key={f.name} className={wrap}><GroupedPicker f={f} id={id} preselect={preselect} /></div>;
        if (f.type === "consent") {
          return (
            <label key={f.name} htmlFor={fid} className={`${wrap} flex gap-3 text-sm items-start cursor-pointer`}>
              <input id={fid} type="checkbox" name={f.name} required={f.req} className={box} /><span>{f.label}{f.req && <span className="sr-only"> (required)</span>}</span>
            </label>
          );
        }
        return (
          <div key={f.name} className={wrap}>
            <label htmlFor={fid} className="block text-sm font-medium mb-1">{f.label}<Req f={f} /></label>
            {f.type === "textarea" ? <textarea id={fid} name={f.name} rows={4} required={f.req} className={input} />
              : f.type === "select" ? (
                <select id={fid} name={f.name} required={f.req} defaultValue="" className={input}>
                  <option value="">Select…</option>
                  {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : <input id={fid} name={f.name} type={f.type || "text"} min={f.type === "number" ? 1 : undefined} required={f.req} autoComplete={f.autoComplete} className={input} />}
          </div>
        );
      })}
      <label className="md:col-span-2 flex gap-3 text-sm items-start cursor-pointer">
        <input type="checkbox" name="consent" required className={box} />
        <span>{CONSENT_TEXT} <a className="underline font-medium" href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a></span>
      </label>
      <div className="md:col-span-2">
        <button disabled={state === "sending"} className="bg-gold text-navy font-semibold px-8 py-3 rounded-full shadow-lg shadow-gold/30 hover:-translate-y-0.5 transition disabled:opacity-60 cursor-pointer">
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
      </div>
      <div className="md:col-span-2" aria-live="polite">
        {state === "error" && <p role="alert" className="text-[#9b1c1c] text-sm font-medium">{err} <a className="underline" href={mailto}>Email {CONTACT.email}</a></p>}
      </div>
    </form>
  );
};
export default EnquiryForm;
