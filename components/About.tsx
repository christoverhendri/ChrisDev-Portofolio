"use client";
import { useEffect, useRef } from "react";

const skills = [
  "Python", "TensorFlow", "PyTorch", "Scikit-learn",
  "NLP", "Deep Learning", "Time Series", "ARIMA",
  "XGBoost", "Random Forest", "CNN", "Transformers",
  "MediaPipe", "OpenCV", "Pandas", "NumPy",
  "Statistical Modeling", "Data Visualization", "R", "SQL",
];

const stats = [
  { value: "3.85", label: "GPA / 4.00", suffix: "" },
  { value: "10+", label: "Data Mining Competitions", suffix: "" },
  { value: "10", label: "Projects Built", suffix: "+" },
  { value: "2", label: "Years in AI Research", suffix: "+" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-28 bg-[#0A0A0A] relative">
      {/* Subtle top border accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#D4AF37]/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16 reveal">
          <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase mb-3">Who I Am</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white">About Me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <div>
            <p className="text-white/60 leading-relaxed mb-6 reveal">
              I&apos;m a Data Science student at Universitas Airlangga with a strong
              foundation in mathematics, machine learning, and AI. Passionate
              about data-driven problem-solving and statistical modeling.
            </p>
            <p className="text-white/60 leading-relaxed mb-6 reveal">
              Currently serving as <span className="text-white">Project Manager</span> at{" "}
              <span className="text-[#D4AF37]">I.R.I.S AI & Machine Learning Organization</span>,
              leading cross-functional teams to deliver end-to-end ML solutions.
              I&apos;m leveling up my statistical skills for data-heavy applications
              while mastering the art of AI Engineering.
            </p>
            <p className="text-white/60 leading-relaxed reveal">
              I believe the difference between a good product and a great one lies
              in the intelligence behind the data — by focusing on rigorous analysis
              and sophisticated machine learning workflows, I transform raw
              information into strategic assets.
            </p>
          </div>

          {/* Stats + Skills */}
          <div>
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-8 reveal">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-5 border border-[#2a2a2a] rounded-sm bg-[#111] hover:border-[#D4AF37]/30 transition-colors duration-300"
                >
                  <div className="font-serif text-3xl font-bold gold-text mb-1">
                    {s.value}{s.suffix}
                  </div>
                  <div className="text-white/40 text-xs tracking-wide">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="reveal">
              <p className="text-white/30 text-xs tracking-[3px] uppercase mb-4">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="tag-pill">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
