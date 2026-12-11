import React from "react";
import { Link } from "react-router-dom";
import { FaPhone, FaEnvelope, FaGlobe, FaLocationDot, FaWhatsapp } from "react-icons/fa6";
import { Logo, Tri } from "./Shared";
import { CONTACT } from "../Data";

export const navLinks = [["Home", "/"], ["About Us", "/about"], ["Programmes", "/programmes"], ["For Institutions", "/institutions"], ["For Corporates", "/corporates"], ["For Individuals", "/individuals"], ["Contact Us", "/contact"]];
const ico = "w-8 h-8 shrink-0 rounded-full bg-gold/20 text-gold flex items-center justify-center text-xs";
const heading = "font-serif text-base font-bold text-gold mb-4 flex items-center gap-2 after:content-[''] after:w-6 after:h-0.5 after:rounded-full after:bg-gold";

const Footer = () => (
  <footer className="navy-band text-sm text-ivory/80 mt-6">
    <div className="max-w-6xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-8 items-stretch">
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <Logo className="h-14 w-14 shadow-lg" />
          <p className="font-serif font-bold text-ivory text-lg leading-tight">{CONTACT.company}</p>
        </div>
        <p className="mt-3 text-gold text-[11px] tracking-[0.18em] font-semibold">SKILLING<Tri />DEVELOPING<Tri />TRANSFORMING</p>
        <p className="mt-2 font-serif text-ivory/90">Crafting the Skills to Ignite Potential</p>
      </div>

      <div>
        <h2 className={heading}>Quick Links</h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
          {navLinks.map(([l, h]) => <li key={l}><Link className="hover:text-gold transition" to={h}>{l}</Link></li>)}
        </ul>
      </div>

      <div>
        <h2 className={heading}>Get in Touch</h2>
        <address className="not-italic space-y-2.5">
          <a className="flex items-center gap-3 hover:text-gold transition" href={`tel:+91${CONTACT.phone}`}><span className={ico}><FaPhone /></span>{CONTACT.phoneDisplay}</a>
          <a className="flex items-center gap-3 hover:text-gold transition break-all" href={`mailto:${CONTACT.email}`}><span className={ico}><FaEnvelope /></span>{CONTACT.email}</a>
          <a className="flex items-center gap-3 hover:text-gold transition" href={`https://wa.me/91${CONTACT.phone}`} target="_blank" rel="noreferrer"><span className={ico}><FaWhatsapp /></span>WhatsApp</a>
          <a className="flex items-center gap-3 hover:text-gold transition" href={`https://www.${CONTACT.site}`} target="_blank" rel="noreferrer"><span className={ico}><FaGlobe /></span>www.{CONTACT.site}</a>
          <p className="flex items-center gap-3"><span className={ico}><FaLocationDot /></span>{CONTACT.address}</p>
        </address>
      </div>
    </div>
    <div className="border-t border-white/15">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ivory/60">
        <p>© {new Date().getFullYear()} {CONTACT.company}. All Rights Reserved.</p>
        <Link to="/privacy" className="hover:text-gold transition">Privacy Policy</Link>
      </div>
    </div>
  </footer>
);
export default Footer;
