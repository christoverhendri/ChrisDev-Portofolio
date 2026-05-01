"use client";
import { useEffect, useRef } from "react";
import { Github, Instagram, Linkedin, MessageCircle } from "lucide-react";

const SOCIALS = [
  { icon: Github, label: "GitHub", sub: "@christoverhendri", href: "https://github.com/christoverhendri" },
  { icon: Instagram, label: "Instagram", sub: "@christoverhendri", href: "https://instagram.com/christoverhendri" },
  { icon: Linkedin, label: "LinkedIn", sub: "Christoper Hendri Wijaya", href: "https://www.linkedin.com/in/christoperhendriwijaya?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  { icon: MessageCircle, label: "WhatsApp", sub: "0878-6378-5797", href: "https://wa.me/6287863785797" },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("vis"), i * 90);
          });
      });
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="contact" ref={ref} className="relative py-28" style={{ background: "var(--ink)" }}>
      <div className="sec-line" />
      <div className="max-w-3xl mx-auto px-8 text-center">
        <div className="reveal mb-3">
          <p className="font-mono text-[10px] tracking-[4px] uppercase mb-3" style={{ color: "rgba(212,175,55,0.5)" }}>06 — Contact</p>
          <h2 className="font-display" style={{ fontSize: "clamp(36px,4vw,60px)", color: "var(--text)", marginBottom: 12 }}>Let&apos;s Connect</h2>
          <p style={{ fontSize: 15, color: "var(--text-dim)", lineHeight: 1.8, maxWidth: 420, margin: "0 auto" }}>
            Interested in collaboration, research, or just want to say hello? I&apos;m always open for a conversation.
          </p>
        </div>

        <div className="reveal flex items-center justify-center gap-4 my-10">
          <div style={{ height: 1, width: 60, background: "linear-gradient(to right, transparent, var(--gold))" }} />
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)", boxShadow: "0 0 12px var(--gold)" }} />
          <div style={{ height: 1, width: 60, background: "linear-gradient(to left, transparent, var(--gold))" }} />
        </div>

        <div className="reveal grid sm:grid-cols-2 gap-3 mb-16">
          {SOCIALS.map(({ icon: Icon, label, sub, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="glass-card shimmer"
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", textDecoration: "none" }}
            >
              <div style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.06)", flexShrink: 0, transition: "border-color 0.3s ease, background 0.3s ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(212,175,55,0.4)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(212,175,55,0.05)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
              >
                <Icon size={15} style={{ color: "var(--text-ghost)" }} />
              </div>
              <div style={{ textAlign: "left" }}>
                <p className="font-mono" style={{ fontSize: 9, color: "var(--text-ghost)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 3 }}>{label}</p>
                <p className="font-ui" style={{ fontSize: 13, color: "var(--text)" }}>{sub}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="reveal" style={{ paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <p className="font-mono" style={{ fontSize: 10, color: "var(--text-ghost)", letterSpacing: 3 }}>
            © {new Date().getFullYear()} · Christoper Hendri Wijaya · Built with Next.js · Deployed on Vercel
          </p>
        </div>
      </div>
    </section>
  );
}
