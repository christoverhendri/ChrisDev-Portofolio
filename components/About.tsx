"use client";
import { useEffect, useRef } from "react";

const SKILLS = [
  { name: "Deep Learning / CNN", pct: 92 },
  { name: "Natural Language Processing", pct: 88 },
  { name: "Time Series Forecasting", pct: 85 },
  { name: "Statistical Modeling", pct: 87 },
  { name: "Machine Learning (sklearn/XGBoost)", pct: 90 },
  { name: "Computer Vision / MediaPipe", pct: 82 },
];

const TECH = [
  "Python", "TensorFlow", "PyTorch", "Scikit-learn",
  "Transformers", "OpenCV", "MediaPipe", "ARIMA",
  "XGBoost", "Pandas", "NumPy", "R", "SQL",
];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("vis"), i * 80);
          });
          e.target.querySelectorAll<HTMLElement>(".prog-fill").forEach(el => {
            setTimeout(() => el.classList.add("vis"), 400);
          });
        }
      });
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="relative py-28" style={{ background: "var(--ink-2)" }}>
      <div className="sec-line" />
      <div className="max-w-7xl mx-auto px-8">
        <div className="reveal mb-14">
          <p className="font-mono text-[10px] tracking-[4px] uppercase mb-3" style={{ color: "rgba(212,175,55,0.5)" }}>01 — About</p>
          <h2 className="font-display" style={{ fontSize: "clamp(36px,4vw,60px)", color: "var(--text)" }}>Who I Am</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio side */}
          <div>
            <div className="reveal mb-6">
              <p style={{ color: "var(--text-dim)", lineHeight: 1.85, fontSize: 15 }}>
                I&apos;m a Data Science student at <span style={{ color: "var(--text)" }}>Universitas Airlangga</span> with a passion for building intelligent systems that solve real-world problems. I specialize in deep learning, NLP, and time series — and I&apos;ve competed in 10+ data mining competitions.
              </p>
            </div>
            <div className="reveal mb-6">
              <p style={{ color: "var(--text-dim)", lineHeight: 1.85, fontSize: 15 }}>
                Currently serving as <span style={{ color: "var(--gold)" }}>Project Manager</span> at <span style={{ color: "var(--text)" }}>I.R.I.S AI & ML Organization</span>, leading cross-functional teams from data acquisition to model deployment. I bridge technical research and practical implementation.
              </p>
            </div>

            {/* Tech tags */}
            <div className="reveal">
              <p className="font-mono text-[10px] tracking-[3px] uppercase mb-4" style={{ color: "var(--text-ghost)" }}>Stack</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {TECH.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          </div>

          {/* Skill bars */}
          <div>
            <p className="reveal font-mono text-[10px] tracking-[3px] uppercase mb-8" style={{ color: "var(--text-ghost)" }}>Proficiency</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {SKILLS.map(({ name, pct }, i) => (
                <div key={name} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span className="font-ui" style={{ fontSize: 13, color: "var(--text-dim)" }}>{name}</span>
                    <span className="font-mono" style={{ fontSize: 11, color: "var(--gold)" }}>{pct}%</span>
                  </div>
                  <div className="prog-track">
                    <div className="prog-fill" style={{ "--w": `${pct}%` } as React.CSSProperties} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
