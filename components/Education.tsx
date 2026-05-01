"use client";
import { useEffect, useRef } from "react";
import { GraduationCap } from "lucide-react";
import type { Education } from "@/lib/db";

export default function EducationSection({ education }: { education: Education[] }) {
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
    <section id="education" ref={ref} className="relative py-28" style={{ background: "var(--ink-2)" }}>
      <div className="sec-line" />
      <div className="max-w-4xl mx-auto px-8">
        <div className="reveal mb-14">
          <p className="font-mono text-[10px] tracking-[4px] uppercase mb-3" style={{ color: "rgba(212,175,55,0.5)" }}>04 — Education</p>
          <h2 className="font-display" style={{ fontSize: "clamp(36px,4vw,60px)", color: "var(--text)" }}>Academic Background</h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {education.map(edu => (
            <div key={edu.id} className="reveal glass-card shimmer" style={{ padding: 32 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
                <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{
                    width: 42, height: 42, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    border: "1px solid rgba(212,175,55,0.25)",
                    background: "rgba(212,175,55,0.05)"
                  }}>
                    <GraduationCap size={18} style={{ color: "var(--gold)" }} />
                  </div>
                  <div>
                    <p className="font-mono" style={{ fontSize: 10, color: "rgba(212,175,55,0.5)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>{edu.period}</p>
                    <h3 className="font-display" style={{ fontSize: 22, color: "var(--text)", marginBottom: 3 }}>{edu.institution}</h3>
                    <p className="font-ui" style={{ fontSize: 13, color: "rgba(212,175,55,0.55)", marginBottom: 12 }}>{edu.degree}</p>
                    <p style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.7, marginBottom: 14 }}>{edu.description}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {edu.achievements.map(a => (
                        <span key={a} className="font-mono" style={{ fontSize: 10, padding: "4px 10px", border: "1px solid rgba(212,175,55,0.2)", color: "rgba(212,175,55,0.7)", background: "rgba(212,175,55,0.04)", letterSpacing: 1 }}>
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {edu.gpa && (
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div className="font-display gold-text" style={{ fontSize: 32, fontWeight: 600, lineHeight: 1 }}>
                      {edu.gpa.split(" ")[0]}
                    </div>
                    <div className="font-mono" style={{ fontSize: 9, color: "var(--text-ghost)", letterSpacing: 2, marginTop: 4 }}>
                      {edu.gpa.split(" ").slice(1).join(" ")}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
