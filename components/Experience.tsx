"use client";
import { useEffect, useRef } from "react";
import type { Experience } from "@/lib/db";

export default function ExperienceSection({ experience }: { experience: Experience[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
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
    <section id="experience" ref={ref} className="py-28 bg-[#0A0A0A] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#D4AF37]/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16 reveal">
          <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase mb-3">Work History</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Experience</h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-0 bottom-0 w-px bg-gradient-to-b from-[#D4AF37]/40 via-[#D4AF37]/20 to-transparent" />

          <div className="space-y-12">
            {experience.map((exp) => (
              <div key={exp.id} className="relative pl-10 reveal">
                {/* Dot */}
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-[#D4AF37] bg-[#0A0A0A] timeline-dot" />

                {/* Period */}
                <span className="text-[#D4AF37]/60 text-xs tracking-widest uppercase">
                  {exp.period}
                </span>

                {/* Role */}
                <h3 className="font-serif text-xl text-white mt-1 mb-0.5">{exp.role}</h3>

                {/* Org */}
                <p className="text-[#D4AF37] text-sm mb-4">{exp.organization}</p>

                {/* Description — split on period for bullet-like feel */}
                <div className="space-y-2">
                  {exp.description
                    .split(". ")
                    .filter(Boolean)
                    .map((line, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="text-[#D4AF37]/40 mt-1.5 text-xs">◆</span>
                        <p className="text-white/50 text-sm leading-relaxed">
                          {line.endsWith(".") ? line : line + "."}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
