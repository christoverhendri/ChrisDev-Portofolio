"use client";
import { useState, useEffect, useRef } from "react";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/db";

const CATS = ["All", "Computer Vision", "NLP", "Time Series", "Machine Learning", "Statistics"];

export default function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const ref = useRef<HTMLElement>(null);

  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);
  const featured = filtered.filter(p => p.featured);
  const others = filtered.filter(p => !p.featured);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("vis"), i * 70);
          });
        }
      });
    }, { threshold: 0.05 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} className="relative py-28" style={{ background: "var(--ink-3)" }}>
      <div className="sec-line" />
      <div className="max-w-7xl mx-auto px-8">
        <div className="reveal mb-12">
          <p className="font-mono text-[10px] tracking-[4px] uppercase mb-3" style={{ color: "rgba(212,175,55,0.5)" }}>02 — Projects</p>
          <h2 className="font-display" style={{ fontSize: "clamp(36px,4vw,60px)", color: "var(--text)" }}>What I&apos;ve Built</h2>
        </div>

        {/* Filter */}
        <div className="reveal flex flex-wrap gap-2 mb-12">
          {CATS.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className="font-mono text-[10px] tracking-[2px] uppercase transition-all duration-200"
              style={{
                padding: "8px 16px",
                border: `1px solid ${filter === cat ? "var(--gold)" : "rgba(255,255,255,0.06)"}`,
                background: filter === cat ? "rgba(212,175,55,0.1)" : "transparent",
                color: filter === cat ? "var(--gold)" : "var(--text-ghost)",
                cursor: "none",
              }}
              onMouseEnter={e => { if (filter !== cat) { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(212,175,55,0.3)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--gold)"; } }}
              onMouseLeave={e => { if (filter !== cat) { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--text-ghost)"; } }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured */}
        {featured.length > 0 && (
          <>
            <p className="reveal font-mono text-[9px] tracking-[4px] uppercase mb-5" style={{ color: "var(--text-ghost)" }}>// featured</p>
            <div className="grid md:grid-cols-3 gap-5 mb-10">
              {featured.map((p, i) => (
                <div key={p.id} className="reveal group" style={{ transitionDelay: `${i * 60}ms` }}>
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Others */}
        {others.length > 0 && (
          <>
            <p className="reveal font-mono text-[9px] tracking-[4px] uppercase mb-5" style={{ color: "var(--text-ghost)" }}>// other projects</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {others.map((p, i) => (
                <div key={p.id} className="reveal group" style={{ transitionDelay: `${i * 50}ms` }}>
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
