"use client";
import { useEffect, useRef } from "react";
import { Award, ExternalLink, FolderOpen } from "lucide-react";
import type { Certification } from "@/lib/db";

const DRIVE_URL = "https://drive.google.com/drive/folders/1KTJ1MpOlYNmHqu5CQb0iC7ooFYwv75F6?usp=sharing";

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
      <div className="section-line" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10 reveal">
          <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase mb-3">Recognition</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Certifications & Awards</h2>
        </div>

        {/* Google Drive banner */}
        <a
          href={DRIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-5 bg-[#111] border border-[#D4AF37]/20 rounded-sm mb-8 group hover:border-[#D4AF37]/50 transition-all duration-300 shimmer reveal"
        >
          <div className="w-10 h-10 flex items-center justify-center border border-[#D4AF37]/30 rounded-sm bg-[#D4AF37]/5 flex-shrink-0 group-hover:bg-[#D4AF37]/10 transition-colors">
            <FolderOpen size={18} className="text-[#D4AF37]" />
          </div>
          <div className="flex-1">
            <p className="text-white text-sm font-medium group-hover:text-[#D4AF37] transition-colors">
              View All Certificates on Google Drive
            </p>
            <p className="text-white/30 text-xs mt-0.5">
              Klik untuk lihat semua sertifikat lomba, pelatihan, dan penghargaan
            </p>
          </div>
          <ExternalLink size={16} className="text-white/20 group-hover:text-[#D4AF37] transition-colors flex-shrink-0" />
        </a>

        {/* Cert cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => {
            const colorClass = categoryColors[cert.category] ?? categoryColors.Other;
            return (
              <div
                key={cert.id}
                className="group p-6 bg-[#111] border border-[#2a2a2a] rounded-sm card-hover shimmer reveal flex flex-col"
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
                  {cert.credential ? (
                    <a
                      href={cert.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-[#D4AF37] transition-colors"
                    >
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <a
                      href={DRIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/20 hover:text-[#D4AF37]/60 transition-colors"
                      title="View in Drive"
                    >
                      <FolderOpen size={13} />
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
