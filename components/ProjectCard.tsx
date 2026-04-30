"use client";
import { useRef } from "react";
import { Github, ExternalLink, Star } from "lucide-react";
import type { Project } from "@/lib/db";

export default function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    card.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 40px rgba(212,175,55,0.12)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0) rotateY(0) translateY(0)";
    card.style.boxShadow = "none";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative p-6 bg-[#111] border border-[#2a2a2a] rounded-sm shimmer flex flex-col"
      style={{ transition: "transform 0.15s ease, box-shadow 0.15s ease, border-color 0.3s ease" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(212,175,55,0.3)";
      }}
    >
      {/* Scan line on hover */}
      <div className="absolute inset-0 overflow-hidden rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="scan-line" />
      </div>

      {project.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-sm z-10">
          <Star size={9} className="text-[#D4AF37] fill-[#D4AF37]" />
          <span className="text-[#D4AF37] text-[10px] tracking-wider">Featured</span>
        </div>
      )}

      <span className="text-[#D4AF37]/50 text-[10px] tracking-[3px] uppercase mb-3">{project.category}</span>

      <h3 className="font-serif text-lg text-white mb-3 pr-16 group-hover:text-[#D4AF37] transition-colors duration-300 leading-snug">
        {project.title}
      </h3>

      <p className="text-white/40 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span key={tag} className="tag-pill">{tag}</span>
        ))}
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-[#2a2a2a]">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-white/40 hover:text-[#D4AF37] text-xs transition-colors duration-200"
          >
            <Github size={13} />
            <span>Source Code</span>
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-white/40 hover:text-[#D4AF37] text-xs transition-colors duration-200 ml-auto"
          >
            <ExternalLink size={13} />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </div>
  );
}
