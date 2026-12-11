import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaBriefcase, FaUsers, FaArrowTrendUp, FaGraduationCap, FaChalkboardUser, FaMicrophoneLines, FaComments, FaPersonArrowUpFromLine, FaPersonRays, FaChild, FaUser, FaUserTie, FaHouse, FaRocket, FaHeart, FaLaptop, FaBullseye, FaCalendarDays, FaBolt, FaRepeat, FaGear } from "react-icons/fa6";

/* ---------- Brand ---------- */
// The supplied circular BHC logo, used unaltered (only cropped to the circle).
export const Logo = ({ className = "h-12 w-12", alt = "Bhavi Craft logo" }) => (
  <img src="/images/bhc-logo.png" alt={alt} className={`object-contain shrink-0 rounded-full ${className}`} />
);

// Brand motif = the same supplied logo.
export const HexStar = ({ className = "w-10 h-10" }) => (
  <img src="/images/bhc-logo.png" alt="" aria-hidden="true" className={`object-contain rounded-full shadow-lg ${className}`} />
);

// Three-point yellow star used in the pillar line.
export const Tri = () => <span className="text-gold mx-1.5" aria-hidden="true">▴</span>;

// Photo with the original full logo overlaid in the same unobtrusive spot every time.
export const PhotoTile = ({ src, alt, className = "", priority = false, pos = "center" }) => (
  <div className={`relative overflow-hidden ${className}`}>
    <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className="w-full h-full object-cover" style={{ objectPosition: pos }} />
    <Logo alt="Bhavi Craft" className="absolute left-3 top-3 h-12 w-12 shadow-md" />
  </div>
);

// Icon registry: Data.jsx refers to icons by name so it stays free of React imports.
export const ICONS = {
  briefcase: FaBriefcase, users: FaUsers, trend: FaArrowTrendUp, cap: FaGraduationCap, presenter: FaChalkboardUser, mic: FaMicrophoneLines,
  chat: FaComments, personality: FaPersonArrowUpFromLine, individual: FaPersonRays, child: FaChild, user: FaUser, tie: FaUserTie,
  home: FaHouse, rocket: FaRocket, heart: FaHeart, laptop: FaLaptop, target: FaBullseye, calendar: FaCalendarDays, bolt: FaBolt, repeat: FaRepeat, gear: FaGear,
};

// Same footprint as PhotoTile (same navy-to-eggplant gradient, gold icon, original logo in the same corner) for verticals without a photograph.
export const IconTile = ({ icon, alt, className = "" }) => {
  const Icon = ICONS[icon] || FaPersonRays;
  return (
    <div role="img" aria-label={alt} className={`relative overflow-hidden bg-gradient-to-br from-navy to-eggplant flex items-center justify-center ${className}`}>
      <Icon className="w-16 h-16 md:w-20 md:h-20 text-gold" aria-hidden="true" />
      <Logo alt="Bhavi Craft" className="absolute left-3 top-3 h-12 w-12 shadow-md" />
    </div>
  );
};

// Photo when the programme has one, otherwise the icon tile.
export const ProgrammeVisual = ({ p, className = "", priority = false, pos = "center" }) =>
  p.image ? <PhotoTile src={p.image} alt={p.alt} className={className} priority={priority} pos={pos} /> : <IconTile icon={p.icon} alt={p.alt} className={className} />;

/* ---------- Motion helpers ---------- */
export const usePrefersReducedMotion = () => {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches); const h = (e) => setR(e.matches); m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);
  return r;
};

// Reveals `total` items one by one, `interval` ms apart, once, when the section enters view.
// Content stays in the DOM (visible to assistive tech) and keeps its space, so nothing shifts.
export const useSequence = (total, interval = 800) => {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (reduce || typeof IntersectionObserver === "undefined") { setCount(total); return; }
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, [reduce, total]);
  useEffect(() => {
    if (!started || reduce) return;
    let n = 1; setCount(1);
    const id = setInterval(() => { n += 1; setCount(n); if (n >= total) clearInterval(id); }, interval);
    return () => clearInterval(id);
  }, [started, reduce, total, interval]);
  return [ref, count];
};
export const seq = (on) => `transition-all duration-700 ease-out will-change-transform motion-reduce:transition-none ${on ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-[0.97]"}`;

export const Reveal = ({ children, delay = 0, className = "" }) => {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.3, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
};

/* ---------- Page meta ---------- */
export const usePageMeta = (title, description) => {
  useEffect(() => {
    document.title = title;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
};

/* ---------- UI ---------- */
export const Btn = ({ to, href, variant = "gold", children, className = "", ...p }) => {
  const v = {
    gold: "bg-gold text-navy shadow-lg shadow-gold/30 hover:bg-[#f6cb5a] hover:-translate-y-0.5",
    navy: "bg-navy text-ivory shadow-lg shadow-navy/30 hover:-translate-y-0.5",
    outline: "glass text-navy hover:bg-white/80 hover:-translate-y-0.5",
    light: "border border-gold/70 bg-white/5 text-ivory hover:bg-gold hover:text-navy",
  }[variant];
  const c = `inline-flex items-center justify-center text-center font-semibold px-6 py-3 rounded-full transition-all duration-300 ${v} ${className}`;
  return to ? <Link to={to} className={c} {...p}>{children}</Link> : <a href={href} className={c} {...p}>{children}</a>;
};

export const Heading = ({ children, sub, dark, as: Tag = "h2", center }) => (
  <Reveal className={center ? "text-center mx-auto" : ""}>
    <Tag className={`font-serif text-3xl md:text-4xl font-bold leading-tight ${center ? "max-w-3xl mx-auto" : "max-w-3xl"}`}>{children}</Tag>
    <div className={`flex items-center gap-2 mt-4 ${center ? "justify-center" : ""}`}><span className="w-14 h-1 rounded-full bg-gold" /><span className="w-3 h-1 rounded-full bg-eggplant" /></div>
    {sub && <p className={`mt-5 text-lg leading-relaxed ${center ? "max-w-2xl mx-auto" : "max-w-2xl"} ${dark ? "text-ivory/85" : "text-navy/75"}`}>{sub}</p>}
  </Reveal>
);

export const Section = ({ title, intro, children, dark, className = "", id, center }) => (
  <section id={id} className={`${dark ? "navy-band" : ""} ${className}`}>
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
      {title && <Heading dark={dark} sub={intro} center={center}>{title}</Heading>}
      {!title && intro && <Reveal><p className="text-lg text-navy/75 leading-relaxed max-w-3xl">{intro}</p></Reveal>}
      {children && <div className={title ? "mt-10" : ""}>{children}</div>}
    </div>
  </section>
);

export const CtaBand = ({
  title = "Let’s Craft Future-Ready Skills Together",
  text = "Every institution and organisation has distinct developmental aspirations. Let’s collaborate to design a training intervention aligned with yours.",
  primary = ["Request a Proposal", "/contact"], secondary = ["Explore Programmes", "/programmes"],
}) => (
  <section className="px-4 md:px-6 pb-12 md:pb-16">
    <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30 text-center">
      <div className="px-6 md:px-14 py-12 md:py-14 relative flex flex-col items-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold max-w-2xl leading-snug"><span className="gold-text">{title}</span></h2>
        <HexStar className="w-16 h-16 mt-5" />
        <p className="mt-5 max-w-2xl text-ivory/85 leading-relaxed">{text}</p>
        <div className="mt-7 flex flex-col sm:flex-row gap-4">
          <Btn to={primary[1]}>{primary[0]}</Btn>
          {secondary && <Btn to={secondary[1]} variant="light">{secondary[0]}</Btn>}
        </div>
      </div>
    </div>
  </section>
);
