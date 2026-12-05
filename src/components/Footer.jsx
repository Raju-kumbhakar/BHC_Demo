import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaGlobe, FaMapMarkerAlt, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import { Logo } from "./Shared";
import { CONTACT } from "../Data";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Programs", "/programs"],
  ["For Institutions", "/for-institutions"],
  ["For Corporates", "/for-corporates"],
  ["Contact Us", "/contact"],
];

const socials = [
  [FaLinkedinIn, "LinkedIn", "#"],
  [FaInstagram, "Instagram", "#"],
  [FaYoutube, "YouTube", "#"],
];

const iconBox =
  "w-8 h-8 shrink-0 rounded-full bg-gold/20 text-gold flex items-center justify-center text-xs";
const heading =
  "font-serif text-base font-bold text-white mb-4 flex items-center gap-2 after:content-[''] after:w-6 after:h-0.5 after:rounded-full after:bg-gold";

const Footer = () => (
  <footer className="bg-navy border-t border-white/10 mt-10 text-sm text-white/70">
    <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-8 items-stretch">
      {/* Column 1: Brand */}
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <Logo variant="full" className="h-14 w-14 bg-white rounded-xl p-1" />
          <p className="font-serif font-bold text-white text-lg leading-tight">
            Bhavi <span className="text-gold">Craft</span>
          </p>
        </div>
        <p className="mt-3 font-serif text-white/90">Crafting the Skills to Ignite Potential</p>
        <p className="mt-1 text-gold text-[10px] tracking-[0.2em] font-semibold">
          SKILLING • DEVELOPING • TRANSFORMING
        </p>
        <div className="flex gap-3 mt-auto pt-4">
          {socials.map(([Icon, label, href]) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center hover:bg-gold hover:text-navy hover:border-gold transition"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      {/* Column 2: Quick links */}
      <div className="flex flex-col">
        <h3 className={heading}>Quick Links</h3>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
          {links.map(([l, h]) => (
            <li key={l}>
              <Link className="hover:text-gold transition" to={h}>
                {l}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Column 3: Contact */}
      <div className="flex flex-col">
        <h3 className={heading}>Get in Touch</h3>
        <address className="not-italic space-y-3">
          <a className="flex items-center gap-3 hover:text-gold transition" href={`tel:+91${CONTACT.phone}`}>
            <span className={iconBox}><FaPhoneAlt /></span>
            +91 {CONTACT.phone}
          </a>
          <a className="flex items-center gap-3 hover:text-gold transition break-all" href={`mailto:${CONTACT.email}`}>
            <span className={iconBox}><FaEnvelope /></span>
            {CONTACT.email}
          </a>
          <a className="flex items-center gap-3 hover:text-gold transition" href={`https://${CONTACT.site}`} target="_blank" rel="noreferrer">
            <span className={iconBox}><FaGlobe /></span>
            {CONTACT.site}
          </a>
          <p className="flex items-center gap-3">
            <span className={iconBox}><FaMapMarkerAlt /></span>
            Panvel, Maharashtra, India
          </p>
        </address>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
        <p>© {new Date().getFullYear()} Bhavi Craft. All rights reserved.</p>
        <Link to="/privacy" className="hover:text-gold transition">Privacy Policy</Link>
      </div>
    </div>
  </footer>
);

export default Footer;