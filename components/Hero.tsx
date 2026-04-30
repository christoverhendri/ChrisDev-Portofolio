"use client";
import { useEffect, useRef, useState } from "react";
import { Github, Instagram, Linkedin, Phone, ChevronDown } from "lucide-react";
import Image from "next/image";

const PHOTOS = [
  { src: "/photos/photo1.png", label: "Creative" },
  { src: "/photos/photo2.png", label: "Elemental" },
  { src: "/photos/photo3.png", label: "Focus" },
  { src: "/photos/photo4.png", label: "Professional" },
  { src: "/photos/photo5.png", label: "Academic" },
];

const SKILLS_TICKER = ["Statistical Modeling", "AI Engineering", "Deep Learning", "NLP", "Time Series"];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [activePhoto, setActivePhoto] = useState(3);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [tickerIdx, setTickerIdx] = useState(0);

  /* ── Neural network canvas ──────────────────────────────────────────── */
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

    type Node = {
      x: number; y: number; vx: number; vy: number;
      r: number; alpha: number; pulseOffset: number;
    };

    const nodeCount = 55;
    const nodes: Node[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2 + 1,
      alpha: Math.random() * 0.5 + 0.2,
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      t += 0.012;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const base = (1 - dist / 140) * 0.22;
            const pulse = Math.sin(t * 2 + nodes[i].pulseOffset) > 0.88 ? 0.55 : base;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(212,175,55,${pulse})`;
            ctx.lineWidth = pulse > 0.3 ? 0.9 : 0.35;
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        const pulse = 0.4 + 0.6 * Math.abs(Math.sin(t + node.pulseOffset));
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,175,55,${node.alpha * pulse})`;
        ctx.fill();

        if (node.r > 2) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r * 2.8, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(212,175,55,${0.08 * pulse})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();
    setTimeout(() => setIsLoaded(true), 80);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  /* ── Mouse parallax ─────────────────────────────────────────────────── */
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left - rect.width / 2) / rect.width,
        y: (e.clientY - rect.top - rect.height / 2) / rect.height,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  /* ── Auto-cycle photos ──────────────────────────────────────────────── */
  useEffect(() => {
    const t = setInterval(() => setActivePhoto((p) => (p + 1) % PHOTOS.length), 4200);
    return () => clearInterval(t);
  }, []);

  /* ── Skill ticker ────────────────────────────────────────────────────── */
  useEffect(() => {
    const t = setInterval(() => setTickerIdx((p) => (p + 1) % SKILLS_TICKER.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen overflow-hidden bg-[#080808]">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_30%_50%,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 min-h-screen max-w-7xl mx-auto px-6 flex items-center">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center w-full pt-24 pb-12">

          {/* LEFT — text */}
          <div
            className="transition-all duration-1000"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded
                ? `translate(${mousePos.x * 6}px, ${mousePos.y * 4}px)`
                : "translateY(32px)",
              transition: "opacity 1s ease, transform 0.2s ease-out",
            }}
          >
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-[#D4AF37] text-xs tracking-[3px] uppercase">Available for collaboration</span>
            </div>

            <h1 className="font-serif leading-none mb-4">
              <span className="block text-white/30 text-sm tracking-[6px] uppercase mb-3">Hello, I&apos;m</span>
              <span className="block text-5xl md:text-6xl lg:text-7xl font-bold text-white">Christoper</span>
              <span className="block text-5xl md:text-6xl lg:text-7xl font-bold gold-text">Hendri</span>
              <span className="block text-5xl md:text-6xl lg:text-7xl font-bold text-white/80">Wijaya</span>
            </h1>

            <div className="flex items-center gap-3 my-6">
              <div className="h-px w-10 bg-[#D4AF37]" />
              <span className="text-[#D4AF37]/60 text-xs tracking-[4px] uppercase">Data Scientist · AI Engineer</span>
            </div>

            <p className="text-white/45 text-base leading-relaxed max-w-md mb-6">
              Data obsessed and AI focused. Transforming raw information into strategic assets
              through rigorous analysis and sophisticated ML workflows.
            </p>

            {/* Skill ticker */}
            <div className="flex items-center gap-3 mb-9 h-6 overflow-hidden">
              <span className="text-white/20 text-xs shrink-0">Currently mastering</span>
              <div className="relative overflow-hidden h-5 flex-1">
                <span
                  key={tickerIdx}
                  className="absolute text-xs text-[#D4AF37] tracking-wide"
                  style={{ animation: "tickIn 0.4s ease forwards" }}
                >
                  {SKILLS_TICKER[tickerIdx]}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-9">
              <a
                href="#projects"
                className="group relative px-7 py-3 bg-[#D4AF37] text-black font-medium text-sm tracking-wider overflow-hidden rounded-sm"
                style={{ transition: "box-shadow 0.3s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 30px rgba(212,175,55,0.4)")}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
              >
                VIEW PROJECTS
              </a>
              <a
                href="https://github.com/christoverhendri"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 border border-[#D4AF37]/40 text-[#D4AF37] text-sm tracking-wider hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all duration-300 rounded-sm"
              >
                GITHUB
              </a>
            </div>

            <div className="flex items-center gap-3">
              {[
                { href: "https://github.com/christoverhendri", icon: Github, label: "GitHub" },
                { href: "https://instagram.com/christoverhendri", icon: Instagram, label: "Instagram" },
                { href: "https://www.linkedin.com/in/christoperhendriwijaya?utm_source=share_via&utm_content=profile&utm_medium=member_android", icon: Linkedin, label: "LinkedIn" },
                { href: "https://wa.me/6287863785797", icon: Phone, label: "WhatsApp" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-white/30 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all duration-300 hover:scale-110"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — photo gallery */}
          <div
            className="relative transition-all duration-1000"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded
                ? `translate(${mousePos.x * -12}px, ${mousePos.y * -8}px)`
                : "translateY(40px)",
              transition: "opacity 1.2s ease 0.2s, transform 0.15s ease-out",
            }}
          >
            <div className="relative mx-auto" style={{ maxWidth: 400 }}>
              {/* Corner accents */}
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-[#D4AF37]/70 z-20" />
              <div className="absolute -top-3 -right-3 w-10 h-10 border-t-2 border-r-2 border-[#D4AF37]/70 z-20" />
              <div className="absolute -bottom-3 -left-3 w-10 h-10 border-b-2 border-l-2 border-[#D4AF37]/70 z-20" />
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-[#D4AF37]/70 z-20" />

              {/* Gold glow */}
              <div className="absolute inset-0 bg-[#D4AF37]/5 rounded-sm blur-2xl scale-110 pointer-events-none" />

              {/* Photo frame */}
              <div className="relative overflow-hidden rounded-sm aspect-[3/4] bg-[#111] border border-[#2a2a2a]">
                {PHOTOS.map((photo, i) => (
                  <div
                    key={i}
                    className="absolute inset-0"
                    style={{
                      opacity: activePhoto === i ? 1 : 0,
                      transform: activePhoto === i ? "scale(1)" : "scale(1.04)",
                      transition: "opacity 0.7s ease, transform 0.7s ease",
                      zIndex: activePhoto === i ? 2 : 1,
                    }}
                  >
                    <Image
                      src={photo.src}
                      alt={`Chris — ${photo.label}`}
                      fill
                      className="object-cover object-top"
                      priority={i === 3}
                    />
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/70 via-transparent to-transparent z-10" />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="text-[#D4AF37] text-[10px] tracking-[3px] uppercase">{PHOTOS[activePhoto].label}</span>
                </div>
              </div>

              {/* Dot selector */}
              <div className="flex items-center justify-center gap-2 mt-5">
                {PHOTOS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(i)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: activePhoto === i ? 24 : 6,
                      height: 6,
                      background: activePhoto === i ? "#D4AF37" : "rgba(255,255,255,0.2)",
                    }}
                    aria-label={`Photo ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Floating stat cards */}
            {[
              { value: "3.85", label: "GPA / 4.00", x: -28, y: 60, delay: "0s" },
              { value: "10+", label: "Competitions", x: -12, y: "auto", delay: "1.5s", bottom: 90 },
              { value: "10+", label: "Projects", x: -12, y: 24, delay: "3s", right: true },
            ].map(({ value, label, delay }) => (
              <div
                key={label}
                className={`absolute hidden lg:block ${label === "GPA / 4.00" ? "-left-7 top-14" : label === "Competitions" ? "-left-7 bottom-20" : "-right-4 top-8"}`}
                style={{
                  transform: `translate(${label === "Projects" ? mousePos.x * -8 : mousePos.x * 14}px, ${label === "Projects" ? mousePos.y * -5 : mousePos.y * 10}px)`,
                  transition: "transform 0.3s ease-out",
                }}
              >
                <div
                  className="px-4 py-3 bg-[#111]/90 border border-[#D4AF37]/30 rounded-sm backdrop-blur-sm animate-float"
                  style={{ animationDelay: delay }}
                >
                  <div className="font-serif text-2xl gold-text font-bold">{value}</div>
                  <div className="text-white/40 text-[10px] tracking-wider">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/20 animate-bounce">
        <ChevronDown size={16} />
      </div>

      <style>{`
        @keyframes tickIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
