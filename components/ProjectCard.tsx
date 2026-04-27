import { Github, ExternalLink, Star } from "lucide-react";
import type { Project } from "@/lib/db";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative p-6 bg-[#111] border border-[#2a2a2a] rounded-sm card-hover flex flex-col">
      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-sm">
          <Star size={9} className="text-[#D4AF37] fill-[#D4AF37]" />
          <span className="text-[#D4AF37] text-[10px] tracking-wider">Featured</span>
        </div>
      )}

      {/* Category */}
      <span className="text-[#D4AF37]/60 text-[10px] tracking-[3px] uppercase mb-3">
        {project.category}
      </span>

      {/* Title */}
      <h3 className="font-serif text-lg text-white mb-3 pr-16 group-hover:text-[#D4AF37] transition-colors duration-300 leading-snug">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-white/40 text-sm leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <span key={tag} className="tag-pill">{tag}</span>
        ))}
      </div>

      {/* Links */}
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
