"use client";
import { useEffect, useRef } from "react";
import { Award, ExternalLink, FolderOpen } from "lucide-react";
import type { Certification } from "@/lib/db";

const DRIVE = "https://drive.google.com/drive/folders/1KTJ1MpOlYNmHqu5CQb0iC7ooFYwv75F6?usp=sharing";

const CAT_STYLE: Record<string, { color: string; border: string; bg: string }> = {
  AI: { color: "#60A5FA", border: "rgba(96,165,250,0.2)", bg: "rgba(96,165,250,0.05)" },
  Competition: { color: "var(--gold)", border: "rgba(212,175,55,0.25)", bg: "rgba(212,175,55,0.05)" },
  "Data Science": { color: "#34D399", border: "rgba(52,211,153,0.2)", bg: "rgba(52,211,153,0.05)" },
  Academic: { color: "var(--cyan)", border: "rgba(0,212,255,0.2)", bg: "rgba(0,212,255,0.05)" },
  Other: { color: "var(--text-ghost)", border: "var(--border)", bg: "transparent" },
};

export default function Certifications({ certifications }: { certifications: Certification[] }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("vis"), i * 70);
          });
      });
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="certifications" ref={ref} className="relative py-28" style={{ background: "var(--ink-3)" }}>
      <div className="sec-line" />
      <div className="max-w-7xl mx-auto px-8">
        <div className="reveal mb-12">
          <p className="font-mono text-[10px] tracking-[4px] uppercase mb-3" style={{ color: "rgba(212,175,55,0.5)" }}>05 — Recognition</p>
          <h2 className="font-display" style={{ fontSize: "clamp(36px,4vw,60px)", color: "var(--text)" }}>Certifications & Awards</h2>
        </div>

        {/* Drive banner */}
        <a href={DRIVE} target="_blank" rel="noopener noreferrer"
          className="reveal shimmer"
          style={{
            display: "flex", alignItems: "center", gap: 16, padding: "20px 24px",
            background: "rgba(14,14,22,0.7)", border: "1px solid rgba(212,175,55,0.2)",
            marginBottom: 24, textDecoration: "none", transition: "border-color 0.3s ease, background 0.3s ease",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,175,55,0.5)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(212,175,55,0.04)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,175,55,0.2)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(14,14,22,0.7)"; }}
        >
          <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(212,175,55,0.3)", background: "rgba(212,175,55,0.06)", flexShrink: 0 }}>
            <FolderOpen size={17} style={{ color: "var(--gold)" }} />
          </div>
          <div style={{ flex: 1 }}>
            <p className="font-ui" style={{ fontSize: 14, color: "var(--text)", marginBottom: 3 }}>View All Certificates on Google Drive</p>
            <p className="font-mono" style={{ fontSize: 10, color: "var(--text-ghost)", letterSpacing: 1 }}>Semua sertifikat lomba, pelatihan, dan penghargaan tersedia di sini</p>
          </div>
          <ExternalLink size={15} style={{ color: "rgba(212,175,55,0.4)", flexShrink: 0 }} />
        </a>

        {/* Cert grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => {
            const s = CAT_STYLE[cert.category] ?? CAT_STYLE.Other;
            return (
              <div key={cert.id} className="reveal glass-card shimmer flex flex-col" style={{ padding: 22, transitionDelay: `${i * 50}ms` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(212,175,55,0.2)", background: "rgba(212,175,55,0.05)" }}>
                    <Award size={15} style={{ color: "var(--gold)" }} />
                  </div>
                  <span className="font-mono" style={{ fontSize: 9, padding: "3px 8px", border: `1px solid ${s.border}`, color: s.color, background: s.bg, letterSpacing: 2, textTransform: "uppercase" }}>
                    {cert.category}
                  </span>
                </div>

                <h3 className="font-display" style={{ fontSize: 15, color: "var(--text)", lineHeight: 1.4, marginBottom: 10, flex: 1, transition: "color 0.3s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text)")}
                >
                  {cert.title}
                </h3>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                  <div>
                    <p className="font-mono" style={{ fontSize: 10, color: "rgba(212,175,55,0.5)", letterSpacing: 1 }}>{cert.issuer}</p>
                    <p className="font-mono" style={{ fontSize: 10, color: "var(--text-ghost)", letterSpacing: 1 }}>{cert.date}</p>
                  </div>
                  <a href={cert.credential || DRIVE} target="_blank" rel="noopener noreferrer"
                    style={{ color: "var(--text-ghost)", transition: "color 0.2s ease" }}
                    onMouseEnter={e => (e.currentTarget.style.color = cert.credential ? "var(--gold)" : "var(--cyan)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--text-ghost)")}
                  >
                    {cert.credential ? <ExternalLink size={13} /> : <FolderOpen size={13} />}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
