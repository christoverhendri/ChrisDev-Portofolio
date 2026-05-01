"use client";
import { useEffect, useRef } from "react";
import type { Experience } from "@/lib/db";

export default function ExperienceSection({ experience }: { experience: Experience[] }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("vis"), i * 100);
          });
      });
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="experience" ref={ref} className="relative py-28" style={{ background: "var(--ink)" }}>
      <div className="sec-line" />
      <div className="max-w-4xl mx-auto px-8">
        <div className="reveal mb-14">
          <p className="font-mono text-[10px] tracking-[4px] uppercase mb-3" style={{ color: "rgba(212,175,55,0.5)" }}>03 — Experience</p>
          <h2 className="font-display" style={{ fontSize: "clamp(36px,4vw,60px)", color: "var(--text)" }}>Work History</h2>
        </div>

        <div style={{ position: "relative", paddingLeft: 32 }}>
          <div className="tl-line" />
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {experience.map((exp, idx) => (
              <div key={exp.id} className="reveal" style={{ position: "relative" }}>
                {/* Dot */}
                <div className="tl-dot pring" style={{ position: "absolute", left: -38, top: 4 }} />

                <p className="font-mono" style={{ fontSize: 10, color: "var(--gold)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>{exp.period}</p>
                <h3 className="font-display" style={{ fontSize: 24, color: "var(--text)", marginBottom: 4 }}>{exp.role}</h3>
                <p className="font-ui" style={{ fontSize: 13, color: "rgba(212,175,55,0.6)", marginBottom: 16 }}>{exp.organization}</p>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {exp.description.split(". ").filter(Boolean).map((line, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <span className="font-mono" style={{ color: "rgba(0,212,255,0.4)", fontSize: 10, marginTop: 3, flexShrink: 0 }}>▸</span>
                      <p style={{ fontSize: 14, color: "var(--text-dim)", lineHeight: 1.7 }}>
                        {line.endsWith(".") ? line : line + "."}
                      </p>
                    </div>
                  ))}
                </div>

                {idx === 0 && (
                  <div style={{ marginTop: 14 }}>
                    <span style={{ padding: "4px 12px", background: "rgba(0,212,255,0.05)", border: "1px solid rgba(0,212,255,0.2)", fontSize: 10, color: "var(--cyan)", fontFamily: "DM Mono, monospace", letterSpacing: 2 }}>
                      CURRENT
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
