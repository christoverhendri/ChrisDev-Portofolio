"use client";
import { useState, useEffect, useRef } from "react";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/db";

const CATEGORIES = ["All", "Computer Vision", "NLP", "Time Series", "Machine Learning", "Statistics"];

export default function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const ref = useRef<HTMLElement>(null);

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const featured = filtered.filter((p) => p.featured);
  const others = filtered.filter((p) => !p.featured);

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
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} className="py-28 bg-[#0d0d0d] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#D4AF37]/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 reveal">
          <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase mb-3">What I&apos;ve Built</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Projects</h2>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-12 reveal">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 text-xs tracking-wider uppercase rounded-sm border transition-all duration-200 ${
                filter === cat
                  ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                  : "border-[#2a2a2a] text-white/40 hover:border-[#D4AF37]/40 hover:text-[#D4AF37]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured */}
        {featured.length > 0 && (
          <>
            <p className="text-white/20 text-[10px] tracking-[4px] uppercase mb-6 reveal">Featured</p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {featured.map((p) => (
                <div key={p.id} className="reveal">
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Other projects */}
        {others.length > 0 && (
          <>
            <p className="text-white/20 text-[10px] tracking-[4px] uppercase mb-6 reveal">Other Projects</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.map((p) => (
                <div key={p.id} className="reveal">
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
          </>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/30 reveal">
            No projects in this category yet.
          </div>
        )}
      </div>
    </section>
  );
}
