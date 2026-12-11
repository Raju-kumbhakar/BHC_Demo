import React, { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa6";
import { Logo, Btn } from "./components/Shared";
import Footer, { navLinks } from "./components/Footer";
import { CONTACT, programmes } from "./Data";

const linkCls = ({ isActive }) =>
  `inline-flex items-center h-10 whitespace-nowrap border-b-2 transition-colors hover:text-eggplant ${
    isActive ? "text-eggplant font-semibold border-gold" : "border-transparent"
  }`;

const mobileLink = ({ isActive }) =>
  `block px-4 py-3 rounded-xl transition-colors ${
    isActive ? "bg-gold/25 text-eggplant font-semibold" : "hover:bg-navy/5"
  }`;

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-2 md:top-3 z-50 px-3 md:px-6">
      {/* Original width (max-w-6xl) */}
      <div
        className={`glass max-w-6xl mx-auto backdrop-blur-[30px] bg-white/90 border border-white/50 shadow-lg ${
          open ? "rounded-3xl overflow-hidden" : "rounded-full"
        }`}
      >
        <div className="h-[4.25rem] px-3 md:px-4 flex items-center gap-3 xl:gap-4">
          {/* Logo + name + tagline (left) */}
          <Link to="/" aria-label="Bhavi Craft home" className="flex items-center gap-2.5 shrink-0">
            <Logo className="h-11 w-11 shadow-md" />
            <span className="hidden sm:flex flex-col justify-center leading-none whitespace-nowrap">
              <span className="font-serif text-[19px] font-bold">Bhavi Craft</span>
              <span className="hidden 2xl:block font-sans text-[8.5px] tracking-[0.1em] text-eggplant font-semibold mt-1">
                SKILLING ▴ DEVELOPING ▴ TRANSFORMING
              </span>
            </span>
          </Link>

          {/* Links (centre): smaller text and gaps so everything fits inside the pill */}
          <nav
            className="hidden xl:flex flex-1 min-w-0 items-center justify-center gap-3 2xl:gap-4 text-sm font-medium"
            aria-label="Main"
          >
            {navLinks.map(([label, href]) =>
              href === "/programmes" ? (
                <div key={label} className="relative group">
                  <NavLink to={href} className={linkCls}>
                    {label}
                    <span className="ml-1 text-[9px]" aria-hidden="true">▼</span>
                  </NavLink>
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 hidden group-hover:block group-focus-within:block">
                    <div className="w-80 rounded-2xl p-2 bg-white shadow-xl border border-navy/10">
                      {programmes.map((s) => (
                        <Link
                          key={s.path}
                          to={s.path}
                          className="block px-4 py-2.5 rounded-xl text-sm hover:bg-gold/25"
                        >
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={label} to={href} end={href === "/"} className={linkCls}>
                  {label}
                </NavLink>
              )
            )}
          </nav>

          {/* Button (right) */}
          <Btn
          to="/contact"
          className="hidden xl:inline-flex shrink-0 !py-2.5 !px-5 text-[13.5px] font-semibold whitespace-nowrap"
          >
          Request a Proposal
          </Btn>

          {/* Mobile / tablet menu button */}
          <button
            className="xl:hidden ml-auto w-10 h-10 shrink-0 rounded-full flex items-center justify-center hover:bg-navy/5"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile / tablet panel */}
        {open && (
          <div
            id="mobile-menu"
            className="xl:hidden border-t border-navy/10 px-3 pb-4 pt-2 max-h-[calc(100vh-6.5rem)] overflow-y-auto text-sm font-medium"
          >
            {navLinks.map(([label, href]) => (
              <div key={label}>
                <NavLink to={href} end={href === "/"} className={mobileLink}>
                  {label}
                </NavLink>
                {href === "/programmes" && (
                  <div className="ml-6 mb-1 pl-3 border-l-2 border-gold/60">
                    {programmes.map((s) => (
                      <Link
                        key={s.path}
                        to={s.path}
                        className="block px-3 py-2 rounded-lg text-navy/75 hover:bg-navy/5"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Btn to="/contact" className="mt-3 w-full">Request a Proposal</Btn>
          </div>
        )}
      </div>
    </header>
  );
};
const Layout = () => {
  const { pathname, hash } = useLocation();
  // Scroll to top on page change, or to a section when the link has a #hash (e.g. /#craft).
  useEffect(() => {
    if (hash) { const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60); return () => clearTimeout(t); }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <div className="page-bg" aria-hidden="true"><i /></div>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:p-3 focus:bg-gold focus:text-navy">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      <a href={`https://wa.me/91${CONTACT.phone}`} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"
        className="fixed bottom-5 right-5 z-40 bg-eggplant text-ivory font-semibold text-sm pl-4 pr-5 py-3 rounded-full shadow-xl border border-gold/60 hover:-translate-y-0.5 transition flex items-center gap-2"><FaWhatsapp className="text-gold text-lg" aria-hidden="true" />WhatsApp</a>
    </>
  );
};
export default Layout;
