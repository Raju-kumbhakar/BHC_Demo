import React, { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Logo, Btn } from "./components/Shared";
import { CONTACT, services } from "./Data";

const progs = [services.student, services.ttt, services.corporate];
const nav = [["Home", "/"], ["About Us", "/about"], ["Programs", "/programs"], ["For Institutions", "/for-institutions"], ["For Corporates", "/for-corporates"], ["Contact Us", "/contact"]];
const lc = ({ isActive }) => `relative py-2 transition-colors hover:text-green ${isActive ? "text-green font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold" : ""}`;

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  return (
    <header className="sticky top-3 z-50 px-3 md:px-6">
      <div className="glass max-w-6xl mx-auto rounded-full">
        <div className="px-4 md:px-6 h-[4.5rem] flex items-center justify-between">
          <Link to="/" aria-label="Bhavi Craft home" className="flex items-center gap-3">
            <Logo className="h-12 w-12 shadow-md" />
            <span className="font-serif text-xl font-bold leading-none hidden sm:block">Bhavi Craft<span className="block font-sans text-[9px] tracking-[0.2em] text-gold font-semibold mt-1">SKILLING • DEVELOPING • TRANSFORMING</span></span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium" aria-label="Main">
            {nav.map(([l, h]) => h === "/programs" ? (
              <div key={l} className="relative group">
                <NavLink to={h} className={lc}>{l} ▾</NavLink>
                <div className="absolute left-0 top-full pt-3 hidden group-hover:block group-focus-within:block">
                  <div className="glass rounded-2xl w-72 p-2 bg-white/80">
                    {progs.map((s) => <Link key={s.path} to={s.path} className="block px-4 py-2.5 rounded-xl hover:bg-gold/20 text-sm">{s.title}</Link>)}
                  </div>
                </div>
              </div>
            ) : <NavLink key={l} to={h} end={h === "/"} className={lc}>{l}</NavLink>)}
          </nav>
          <Btn to="/contact" className="hidden lg:inline-flex !py-2.5 text-sm">Enquire Now</Btn>
          <button className="lg:hidden p-2" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
        </div>
        {open && (
          <div className="lg:hidden px-6 pb-6 flex flex-col text-sm font-medium border-t border-white/60">
            {nav.map(([l, h]) => <NavLink key={l} to={h} end={h === "/"} className={`${lc} py-3`}>{l}</NavLink>)}
            {progs.map((s) => <Link key={s.path} to={s.path} className="py-2 pl-4 text-navy/70">{s.title}</Link>)}
            <Btn to="/contact" className="mt-4">Enquire Now</Btn>
          </div>
        )}
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="navy-band text-white/80 text-sm mt-8">
    <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10 relative">
      <div>
        <Logo variant="full" className="h-32 w-auto bg-white rounded-2xl p-2" />
        <p className="mt-5 font-serif text-white text-lg">Crafting the Skills to Ignite Potential</p>
        <p className="mt-1 text-gold text-xs tracking-widest">SKILLING • DEVELOPING • TRANSFORMING</p>
      </div>
      <ul className="space-y-2.5">{nav.map(([l, h]) => <li key={l}><Link className="hover:text-gold transition" to={h}>{l}</Link></li>)}<li><Link className="hover:text-gold transition" to="/privacy">Privacy Policy</Link></li></ul>
      <address className="not-italic space-y-2.5 glass-dark rounded-2xl p-6">
        <p className="text-white font-semibold">{CONTACT.name}</p>
        <p><a className="hover:text-gold" href={`tel:+91${CONTACT.phone}`}>{CONTACT.phone}</a></p>
        <p><a className="hover:text-gold break-all" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
        <p><a className="hover:text-gold" href={`https://${CONTACT.site}`} target="_blank" rel="noreferrer">{CONTACT.site}</a></p>
      </address>
    </div>
    <p className="text-center text-xs text-white/50 pb-8">© {new Date().getFullYear()} Bhavi Craft. All rights reserved.</p>
  </footer>
);

const Layout = () => (
  <>
    <div className="page-bg" aria-hidden="true"><i /></div>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3 focus:bg-gold">Skip to content</a>
    <Header />
    <main id="main"><Outlet /></main>
    <Footer />
    <a href={`https://wa.me/91${CONTACT.phone}`} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 bg-green/90 backdrop-blur text-white font-semibold text-sm px-5 py-3 rounded-full shadow-xl border border-white/30 hover:-translate-y-0.5 transition">WhatsApp Us</a>
  </>
);
export default Layout;
