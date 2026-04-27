"use client";
import { useEffect, useRef } from "react";
import { Github, Instagram, Linkedin, Phone } from "lucide-react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* ── Gold particle animation ─────────────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const PARTICLE_COUNT = 60;
    type Particle = {
      x: number; y: number; r: number;
      vx: number; vy: number; alpha: number; da: number;
    };

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.6 + 0.1,
      da: (Math.random() - 0.5) * 0.005,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.da;
        if (p.alpha <= 0.05 || p.alpha >= 0.7) p.da *= -1;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,175,55,${p.alpha.toFixed(2)})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* Decorative rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#D4AF37]/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-[#D4AF37]/[0.03] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 text-[#D4AF37] text-xs tracking-[3px] uppercase animate-fade-in">
          Data Scientist · AI Engineer
        </div>

        {/* Name */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-6 animate-fade-up">
          <span className="text-white">Christoper</span>
          <br />
          <span className="gold-text">Hendri</span>
          <span className="text-white"> Wijaya</span>
        </h1>

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-4 mb-8 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Tagline */}
        <p
          className="text-white/50 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          Data obsessed and AI focused. I believe the difference between a good
          product and a great one lies in the intelligence behind the data.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-[#D4AF37] text-black font-medium text-sm tracking-wider hover:bg-[#C9A227] transition-colors duration-200 rounded-sm"
          >
            VIEW PROJECTS
          </a>
          <a
            href="https://github.com/christoverhendri"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-[#D4AF37]/40 text-[#D4AF37] text-sm tracking-wider hover:bg-[#D4AF37]/10 transition-colors duration-200 rounded-sm"
          >
            GITHUB PROFILE
          </a>
        </div>

        {/* Social icons */}
        <div
          className="flex items-center justify-center gap-6 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          {[
            { href: "https://github.com/christoverhendri", icon: Github, label: "GitHub" },
            { href: "https://instagram.com/christoverhendri", icon: Instagram, label: "Instagram" },
            { href: "https://linkedin.com/in/christoverhendri", icon: Linkedin, label: "LinkedIn" },
            { href: "tel:+6287863785797", icon: Phone, label: "Phone" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("tel") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 flex items-center justify-center border border-white/10 rounded-full text-white/40 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all duration-200"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 animate-fade-in" style={{ animationDelay: "1s" }}>
        <span className="text-[10px] tracking-[3px] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#D4AF37]/40 to-transparent" />
      </div>
    </section>
  );
}
