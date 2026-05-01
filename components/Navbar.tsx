"use client";
import { useState, useEffect } from "react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[rgba(6,6,10,0.92)] backdrop-blur-xl border-b border-white/[0.04]" : ""}`}>
      <div className="max-w-7xl mx-auto px-8 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-display text-xl font-semibold tracking-widest">
          <span className="gold-text">Chris</span>
          <span style={{ color: "rgba(232,232,240,0.3)" }}>Dev</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setActive(l.href)}
              className="font-ui text-[10px] tracking-[3px] uppercase transition-colors duration-200"
              style={{ color: active === l.href ? "var(--gold)" : "var(--text-ghost)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={e => (e.currentTarget.style.color = active === l.href ? "var(--gold)" : "var(--text-ghost)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Menu"
          style={{ cursor: "none" }}
        >
          {[0,1,2].map(i => (
            <span key={i} className="block h-px w-5 bg-white/40 transition-all duration-300"
              style={{
                transform: open ? (i===0 ? "rotate(45deg) translateY(9px)" : i===2 ? "rotate(-45deg) translateY(-9px)" : "scaleX(0)") : "none",
                opacity: open && i===1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/[0.04] bg-[rgba(6,6,10,0.97)] backdrop-blur-2xl px-8 py-6 flex flex-col gap-5">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="font-ui text-[11px] tracking-[3px] uppercase"
              style={{ color: "var(--text-ghost)" }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
