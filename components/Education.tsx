"use client";
import { useEffect, useRef } from "react";
import { GraduationCap } from "lucide-react";
import type { Education } from "@/lib/db";

export default function EducationSection({ education }: { education: Education[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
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
    <section id="education" ref={ref} className="py-28 bg-[#0d0d0d] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#D4AF37]/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16 reveal">
          <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase mb-3">Academic Background</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Education</h2>
        </div>

        <div className="space-y-8">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="p-8 bg-[#111] border border-[#2a2a2a] rounded-sm card-hover reveal"
            >
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center border border-[#D4AF37]/30 rounded-sm bg-[#D4AF37]/5 flex-shrink-0 mt-0.5">
                    <GraduationCap size={18} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-[#D4AF37]/60 text-xs tracking-widest uppercase">{edu.period}</span>
                    <h3 className="font-serif text-xl text-white mt-0.5 mb-0.5">{edu.institution}</h3>
                    <p className="text-[#D4AF37] text-sm mb-3">{edu.degree}</p>
                    <p className="text-white/45 text-sm leading-relaxed mb-4">{edu.description}</p>

                    {/* Achievements */}
                    <div className="flex flex-wrap gap-2">
                      {edu.achievements.map((a) => (
                        <span
                          key={a}
                          className="px-3 py-1 text-xs border border-[#D4AF37]/20 bg-[#D4AF37]/5 text-[#D4AF37]/80 rounded-sm"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* GPA badge */}
                {edu.gpa && (
                  <div className="text-right flex-shrink-0">
                    <div className="font-serif text-2xl font-bold gold-text">{edu.gpa.split(" ")[0]}</div>
                    <div className="text-white/30 text-xs">{edu.gpa.split(" ").slice(1).join(" ")}</div>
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
