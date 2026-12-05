import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Original logo, unaltered. "emblem" = compact circular mark, "full" = complete lockup.
export const Logo = ({ variant = "emblem", className = "h-12 w-12" }) => (
  <img
    src={variant === "full" ? "/images/logo-full.png" : "/images/emblem.png"}
    alt="Bhavi Craft logo"
    className={`object-contain shrink-0 ${variant === "emblem" ? "rounded-full" : ""} ${className}`}
  />
);

export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: "easeOut" }}>
    {children}
  </motion.div>
);

export const Btn = ({ to, href, variant = "gold", children, className = "", ...p }) => {
  const v = {
    gold: "bg-gradient-to-r from-gold to-[#f4c15a] text-navy shadow-lg shadow-gold/30 hover:shadow-gold/50 hover:-translate-y-0.5",
    navy: "bg-navy text-white shadow-lg shadow-navy/30 hover:-translate-y-0.5",
    outline: "glass text-navy hover:bg-white/80 hover:-translate-y-0.5",
    light: "border border-white/60 bg-white/10 backdrop-blur text-white hover:bg-white hover:text-navy",
  }[variant];
  const c = `inline-flex items-center justify-center font-semibold px-6 py-3 rounded-full transition-all duration-300 ${v} ${className}`;
  return to ? <Link to={to} className={c} {...p}>{children}</Link> : <a href={href} className={c} {...p}>{children}</a>;
};

export const Section = ({ title, intro, children, dark, className = "" }) => (
  <section className={`${dark ? "navy-band" : ""} ${className}`}>
    <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      {title && (
        <Reveal>
          <h2 className="font-serif text-3xl md:text-5xl font-bold max-w-3xl leading-tight">{title}</h2>
          <div className="flex items-center gap-2 mt-5"><span className="w-14 h-1 rounded-full bg-gold" /><span className="w-3 h-1 rounded-full bg-green" /></div>
        </Reveal>
      )}
      {intro && <Reveal delay={0.1}><p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/80" : "text-navy/75"}`}>{intro}</p></Reveal>}
      <div className={title || intro ? "mt-12" : ""}>{children}</div>
    </div>
  </section>
);

export const Card = ({ title, children, icon, dark }) => (
  <div className={`${dark ? "glass-dark" : "glass glass-hover"} rounded-3xl p-7 h-full`}>
    {icon && (
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold/90 to-[#f4c15a] flex items-center justify-center mb-5 shadow-md shadow-gold/30">
        <svg className="w-7 h-7 text-navy" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d={icon} /></svg>
      </div>
    )}
    <h3 className="font-serif text-xl font-bold">{title}</h3>
    <p className={`text-sm mt-3 leading-relaxed ${dark ? "text-white/75" : "text-navy/75"}`}>{children}</p>
  </div>
);

export const CtaBand = ({ title = "Start a conversation about your training needs", label = "Request a Proposal", type = "" }) => (
  <section className="px-6 pb-16 md:pb-24">
    <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30">
      <div className="px-8 md:px-14 py-14 flex flex-col md:flex-row md:items-center justify-between gap-8 relative">
        <img src="/images/emblem.png" alt="" aria-hidden="true" className="absolute -right-16 -top-16 w-64 opacity-10 rounded-full pointer-events-none" />
        <h2 className="font-serif text-2xl md:text-4xl font-bold max-w-xl leading-snug relative">{title}</h2>
        <Btn to={`/contact${type ? `?type=${encodeURIComponent(type)}` : ""}`} className="relative shrink-0">{label}</Btn>
      </div>
    </div>
  </section>
);
