"use client";
import { useRef } from "react";
import { Github, ExternalLink, Star } from "lucide-react";
import type { Project } from "@/lib/db";

export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) translateY(-5px)`;
    el.style.boxShadow = `${x * -16}px ${y * -16}px 40px rgba(212,175,55,0.08)`;
    el.style.borderColor = "rgba(212,175,55,0.3)";
  };
  const onLeave = () => {
    const el = ref.current; if (!el) return;
    el.style.transform = "perspective(800px) rotateX(0) rotateY(0) translateY(0)";
    el.style.boxShadow = "none";
    el.style.borderColor = "rgba(255,255,255,0.06)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="shimmer flex flex-col"
      style={{
        padding: 24, background: "var(--ink-card)",
        border: "1px solid var(--border)",
        transition: "transform 0.12s ease, box-shadow 0.12s ease, border-color 0.3s ease",
        position: "relative", height: "100%",
      }}
    >
      {/* Scan on hover */}
      <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 pointer-events-none" style={{ transition: "opacity 0.4s ease" }}>
        <div className="scan-line" />
      </div>

      {project.featured && (
        <div style={{
          position: "absolute", top: 14, right: 14,
          display: "flex", alignItems: "center", gap: 4,
          padding: "3px 8px",
          background: "rgba(212,175,55,0.08)",
          border: "1px solid rgba(212,175,55,0.25)",
        }}>
          <Star size={8} style={{ color: "var(--gold)", fill: "var(--gold)" }} />
          <span className="font-mono" style={{ fontSize: 9, color: "var(--gold)", letterSpacing: 2 }}>Featured</span>
        </div>
      )}

      <p className="font-mono" style={{ fontSize: 9, color: "rgba(0,212,255,0.5)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>
        {project.category}
      </p>

      <h3 className="font-display" style={{ fontSize: 18, color: "var(--text)", lineHeight: 1.3, marginBottom: 10, paddingRight: project.featured ? 60 : 0, transition: "color 0.3s ease" }}
        onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
        onMouseLeave={e => (e.currentTarget.style.color = "var(--text)")}
      >
        {project.title}
      </h3>

      <p style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.75, marginBottom: 16, flex: 1 }}>
        {project.description}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
        {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-ghost)", fontSize: 12, textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-ghost)")}
          >
            <Github size={12} /><span className="font-mono">Source</span>
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-ghost)", fontSize: 12, textDecoration: "none", transition: "color 0.2s", marginLeft: "auto" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--cyan)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-ghost)")}
          >
            <ExternalLink size={12} /><span className="font-mono">Live Demo</span>
          </a>
        )}
      </div>
    </div>
  );
}
