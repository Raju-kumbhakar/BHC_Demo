import React, { useState } from "react";
import { PrimaryBtn } from "./Shared";

const links = [["About", "#about"], ["CRAFT Framework", "#framework"], ["Programme", "#programme"],
  ["Journey", "#journey"], ["Outcomes", "#outcomes"], ["Contact", "#contact"]];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-bold text-lg text-white">Bhavi <span className="text-[#165dfc]">Craft</span></a>
        <ul className="hidden lg:flex gap-8 text-sm text-white/70">
          {links.map(([l, h]) => <li key={l}><a href={h} className="hover:text-white transition">{l}</a></li>)}
        </ul>
        <div className="hidden lg:flex gap-3">
          <a href="#" className="text-sm text-white/70 hover:text-white px-4 py-2">Download Proposal (PDF)</a>
          <PrimaryBtn href="#contact" className="!py-2 !px-5 text-sm">Book a Conversation</PrimaryBtn>
        </div>
        <button className="lg:hidden text-white" aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="lg:hidden px-6 pb-6 flex flex-col gap-4 text-white/80">
          {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <PrimaryBtn href="#contact">Book a Conversation</PrimaryBtn>
        </div>
      )}
    </header>
  );
};
export default Navbar;
