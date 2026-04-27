"use client";
import { useEffect, useRef } from "react";
import { Award, ExternalLink } from "lucide-react";
import type { Certification } from "@/lib/db";

const categoryColors: Record<string, string> = {
  AI: "text-blue-400 border-blue-400/20 bg-blue-400/5",
  Competition: "text-[#D4AF37] border-[#D4AF37]/20 bg-[#D4AF37]/5",
  "Data Science": "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  Other: "text-white/40 border-white/10 bg-white/5",
};

export default function Certifications({ certifications }: { certifications: Certification[] }) {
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
    <section id="certifications" ref={ref} className="py-28 bg-[#0A0A0A] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#D4AF37]/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 reveal">
          <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase mb-3">Recognition</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Certifications & Awards</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => {
            const colorClass = categoryColors[cert.category] ?? categoryColors.Other;
            return (
              <div
                key={cert.id}
                className="group p-6 bg-[#111] border border-[#2a2a2a] rounded-sm card-hover reveal flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-9 h-9 flex items-center justify-center border border-[#D4AF37]/20 rounded-sm bg-[#D4AF37]/5">
                    <Award size={16} className="text-[#D4AF37]" />
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-sm border tracking-wider ${colorClass}`}>
                    {cert.category}
                  </span>
                </div>

                <h3 className="font-serif text-base text-white mb-2 leading-snug group-hover:text-[#D4AF37] transition-colors flex-1">
                  {cert.title}
                </h3>

                <div className="flex items-center justify-between pt-3 border-t border-[#2a2a2a]">
                  <div>
                    <p className="text-[#D4AF37]/60 text-xs">{cert.issuer}</p>
                    <p className="text-white/30 text-xs">{cert.date}</p>
                  </div>
                  {cert.credential && (
                    <a
                      href={cert.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-[#D4AF37] transition-colors"
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
