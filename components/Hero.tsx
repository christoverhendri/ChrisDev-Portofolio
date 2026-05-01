"use client";
import { useEffect, useRef, useState } from "react";
import { Github, Instagram, Linkedin, MessageCircle, ChevronDown } from "lucide-react";

/* ── Spline viewer loaded via CDN script ─────────────────────────── */
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { url?: string; "loading-anim-type"?: string }, HTMLElement>;
    }
  }
}

const TICKER = ["Statistical Modeling", "AI Engineering", "Deep Learning", "Natural Language Processing", "Time Series Forecasting"];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const [tickIdx, setTickIdx] = useState(0);
  const [tickVisible, setTickVisible] = useState(true);

  /* ── Neural net canvas ────────────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf: number;

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    type N = { x: number; y: number; vx: number; vy: number; r: number; a: number; p: number };
    const N = 65;
    const nodes: N[] = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.8 + 0.5,
      a: Math.random() * 0.4 + 0.15,
      p: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const draw = () => {
      t += 0.01;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 150) {
            const base = (1 - d / 150) * 0.18;
            const pulse = Math.sin(t * 1.8 + nodes[i].p) > 0.9 ? 0.5 : base;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = pulse > 0.25
              ? `rgba(0,212,255,${pulse * 0.6})`
              : `rgba(212,175,55,${base})`;
            ctx.lineWidth = pulse > 0.25 ? 0.8 : 0.3;
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        const p = 0.3 + 0.7 * Math.abs(Math.sin(t + n.p));
        const isCyan = Math.sin(n.p * 3) > 0.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = isCyan
          ? `rgba(0,212,255,${n.a * p * 0.6})`
          : `rgba(212,175,55,${n.a * p})`;
        ctx.fill();
        if (n.r > 1.5) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 3, 0, Math.PI * 2);
          ctx.strokeStyle = isCyan ? `rgba(0,212,255,${0.05 * p})` : `rgba(212,175,55,${0.07 * p})`;
          ctx.lineWidth = 0.4; ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    setTimeout(() => setLoaded(true), 100);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  /* ── Mouse parallax ───────────────────────────────────────────── */
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const r = heroRef.current.getBoundingClientRect();
      setMouse({
        x: (e.clientX - r.left - r.width / 2) / r.width,
        y: (e.clientY - r.top - r.height / 2) / r.height,
      });
    };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  /* ── Ticker ───────────────────────────────────────────────────── */
  useEffect(() => {
    const id = setInterval(() => {
      setTickVisible(false);
      setTimeout(() => { setTickIdx(p => (p + 1) % TICKER.length); setTickVisible(true); }, 350);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen overflow-hidden" style={{ background: "var(--ink)" }}>
      {/* Script for Spline */}
      <script type="module" src="https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js" async />

      {/* Neural net bg */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: 0.5 }} />

      {/* Gold + Cyan ambient orbs */}
      <div className="orb" style={{ width: 600, height: 600, top: "-10%", right: "-5%", background: "radial-gradient(circle, rgba(212,175,55,0.06), transparent 70%)" }} />
      <div className="orb" style={{ width: 500, height: 500, bottom: "-5%", left: "-10%", background: "radial-gradient(circle, rgba(0,212,255,0.04), transparent 70%)" }} />
      <div className="orb" style={{ width: 300, height: 300, top: "30%", left: "40%", background: "radial-gradient(circle, rgba(212,175,55,0.03), transparent 70%)" }} />

      {/* Main grid */}
      <div className="relative z-10 min-h-screen max-w-7xl mx-auto px-8 flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-center w-full pt-24 pb-16">

          {/* ── LEFT: Text ──────────────────────────────────────────── */}
          <div style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? `translate(${mouse.x * 5}px, ${mouse.y * 3}px)` : "translateY(24px)",
            transition: "opacity 1s ease, transform 0.2s ease-out",
          }}>
            {/* Status badge */}
            <div className="fiup-1 inline-flex items-center gap-2.5 mb-8 px-4 py-2 border" style={{ borderColor: "rgba(212,175,55,0.2)", background: "rgba(212,175,55,0.04)" }}>
              <span className="w-1.5 h-1.5 rounded-full flt" style={{ background: "var(--gold)", boxShadow: "0 0 8px var(--gold)" }} />
              <span className="font-mono text-[10px] tracking-[2px] uppercase" style={{ color: "var(--gold)" }}>Available for Collaboration</span>
            </div>

            {/* Name */}
            <div className="fiup-2 mb-5">
              <p className="font-mono text-xs tracking-[5px] uppercase mb-4" style={{ color: "var(--text-ghost)" }}>Hello, I&apos;m</p>
              <h1 className="font-display leading-[0.95]" style={{ fontSize: "clamp(52px, 6vw, 88px)" }}>
                <span style={{ display: "block", color: "var(--text)" }}>Christoper</span>
                <span className="gold-text" style={{ display: "block" }}>Hendri</span>
                <span style={{ display: "block", color: "rgba(232,232,240,0.5)" }}>Wijaya</span>
              </h1>
            </div>

            {/* Rule */}
            <div className="fiup-3 flex items-center gap-4 mb-6">
              <div style={{ height: 1, width: 40, background: "var(--gold)" }} />
              <span className="font-ui text-[10px] tracking-[4px] uppercase" style={{ color: "rgba(212,175,55,0.55)" }}>Data Scientist · AI Engineer</span>
            </div>

            {/* Bio */}
            <p className="fiup-3 mb-7 max-w-md leading-relaxed" style={{ color: "var(--text-dim)", fontSize: 15 }}>
              Data obsessed and AI focused — transforming raw information into strategic assets through rigorous analysis and sophisticated ML workflows.
            </p>

            {/* Ticker */}
            <div className="fiup-4 flex items-center gap-3 mb-9" style={{ height: 24 }}>
              <span className="font-mono text-[10px] uppercase tracking-[2px]" style={{ color: "var(--text-ghost)" }}>mastering</span>
              <div style={{ position: "relative", overflow: "hidden", flex: 1, height: 20 }}>
                <span
                  className="font-mono text-[11px] absolute"
                  style={{
                    color: "var(--cyan)",
                    opacity: tickVisible ? 1 : 0,
                    transform: tickVisible ? "translateY(0)" : "translateY(8px)",
                    transition: "opacity 0.35s ease, transform 0.35s ease",
                  }}
                >
                  {TICKER[tickIdx]}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="fiup-4 flex flex-wrap gap-3 mb-10">
              <a href="#projects" className="btn-gold"><span>View Projects</span></a>
              <a href="https://github.com/christoverhendri" target="_blank" rel="noopener noreferrer" className="btn-ghost">GitHub</a>
            </div>

            {/* Socials */}
            <div className="fiup-5 flex gap-3">
              {[
                { href: "https://github.com/christoverhendri", Icon: Github, label: "GitHub" },
                { href: "https://instagram.com/christoverhendri", Icon: Instagram, label: "Instagram" },
                { href: "https://www.linkedin.com/in/christoperhendriwijaya?utm_source=share_via&utm_content=profile&utm_medium=member_android", Icon: Linkedin, label: "LinkedIn" },
                { href: "https://wa.me/6287863785797", Icon: MessageCircle, label: "WhatsApp" },
              ].map(({ href, Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-10 h-10 flex items-center justify-center border transition-all duration-300 hover:scale-110"
                  style={{ borderColor: "rgba(255,255,255,0.08)", borderRadius: 0, color: "var(--text-ghost)" }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--gold)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--gold)";
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(212,175,55,0.05)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-ghost)";
                    (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Holographic 3D Avatar via Spline ──────────── */}
          <div
            className="relative flex items-center justify-center"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded
                ? `translate(${mouse.x * -14}px, ${mouse.y * -9}px)`
                : "translateY(32px)",
              transition: "opacity 1.2s ease 0.3s, transform 0.18s ease-out",
            }}
          >
            {/* Spline 3D Scene — robot/AI hologram */}
            <div className="relative w-full" style={{ maxWidth: 520, aspectRatio: "1/1" }}>

              {/* Outer rotating ring */}
              <div className="absolute inset-0 rounded-full" style={{ border: "1px solid rgba(212,175,55,0.12)", animation: "spin 25s linear infinite" }}>
                {/* Ring notch markers */}
                {[0,60,120,180,240,300].map(deg => (
                  <div key={deg} className="absolute" style={{
                    width: 4, height: 4, borderRadius: "50%", background: "rgba(212,175,55,0.4)",
                    top: "50%", left: "50%",
                    transform: `rotate(${deg}deg) translateX(calc(50vmin * 0.48)) translate(-50%,-50%)`,
                  }} />
                ))}
              </div>

              {/* Mid ring (cyan) */}
              <div className="absolute" style={{ inset: "8%", borderRadius: "50%", border: "1px solid rgba(0,212,255,0.08)", animation: "spin 16s linear infinite reverse" }}>
                {[45,135,225,315].map(deg => (
                  <div key={deg} className="absolute" style={{
                    width: 6, height: 1, background: "rgba(0,212,255,0.5)",
                    top: "50%", left: "50%",
                    transform: `rotate(${deg}deg) translateX(40%) translate(-50%,-50%)`,
                  }} />
                ))}
              </div>

              {/* Inner ring */}
              <div className="absolute" style={{ inset: "18%", borderRadius: "50%", border: "1px solid rgba(212,175,55,0.08)", animation: "spin 10s linear infinite" }} />

              {/* Spline 3D scene — embedded */}
              <div className="absolute holo" style={{ inset: "12%", borderRadius: "50%", overflow: "hidden", position: "relative" }}>
                {/* Scan line */}
                <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 10, pointerEvents: "none" }}>
                  <div className="scan-line" />
                </div>

                {/* Spline viewer — AI robot scene */}
                <spline-viewer
                  url="https://app.spline.design/community/file/8e45b398-58c1-4f44-af92-20166e6daf1b"
                  loading-anim-type="none"
                  style={{ width: "100%", height: "100%", borderRadius: "50%" }}
                />

                {/* Holographic overlay */}
                <div style={{
                  position: "absolute", inset: 0, borderRadius: "50%",
                  background: "radial-gradient(ellipse at 35% 30%, rgba(212,175,55,0.06), rgba(0,212,255,0.03), transparent 65%)",
                  pointerEvents: "none", zIndex: 5,
                }} />
              </div>

              {/* Corner accent lines */}
              {[
                { top: "10%", left: "5%", w: 24, h: 1, transform: "rotate(-45deg)", bg: "var(--gold)" },
                { top: "10%", right: "5%", w: 24, h: 1, transform: "rotate(45deg)", bg: "var(--gold)" },
                { bottom: "10%", left: "5%", w: 24, h: 1, transform: "rotate(45deg)", bg: "var(--cyan)" },
                { bottom: "10%", right: "5%", w: 24, h: 1, transform: "rotate(-45deg)", bg: "var(--cyan)" },
              ].map((s, i) => (
                <div key={i} className="absolute" style={{ ...s, width: s.w, height: s.h, background: s.bg, opacity: 0.5 }} />
              ))}

              {/* Floating data badges */}
              <div className="flt absolute hidden lg:flex flex-col" style={{ right: "-18%", top: "15%", alignItems: "flex-start" }}>
                <div style={{
                  padding: "10px 16px", background: "rgba(10,10,18,0.9)",
                  border: "1px solid rgba(212,175,55,0.25)", backdropFilter: "blur(12px)"
                }}>
                  <div className="font-display" style={{ fontSize: 26, color: "var(--gold)", fontWeight: 600 }}>3.85</div>
                  <div className="font-mono" style={{ fontSize: 9, color: "var(--text-ghost)", letterSpacing: 2 }}>GPA / 4.00</div>
                </div>
              </div>

              <div className="flt-2 absolute hidden lg:flex flex-col" style={{ left: "-18%", bottom: "20%" }}>
                <div style={{
                  padding: "10px 16px", background: "rgba(10,10,18,0.9)",
                  border: "1px solid rgba(0,212,255,0.2)", backdropFilter: "blur(12px)"
                }}>
                  <div className="font-display" style={{ fontSize: 26, color: "var(--cyan)", fontWeight: 600 }}>10+</div>
                  <div className="font-mono" style={{ fontSize: 9, color: "var(--text-ghost)", letterSpacing: 2 }}>Competitions</div>
                </div>
              </div>

              <div className="flt-3 absolute hidden lg:flex flex-col" style={{ right: "-16%", bottom: "15%" }}>
                <div style={{
                  padding: "10px 16px", background: "rgba(10,10,18,0.9)",
                  border: "1px solid rgba(212,175,55,0.2)", backdropFilter: "blur(12px)"
                }}>
                  <div className="font-display" style={{ fontSize: 26, color: "var(--gold)", fontWeight: 600 }}>10+</div>
                  <div className="font-mono" style={{ fontSize: 9, color: "var(--text-ghost)", letterSpacing: 2 }}>Projects</div>
                </div>
              </div>

              {/* Data stream text (left side) */}
              <div className="hidden lg:flex flex-col absolute" style={{ left: "-22%", top: "20%", gap: 6 }}>
                {["CNN_ACCURACY: 0.94", "NLP_F1: 0.91", "TS_RMSE: 0.12", "ML_AUC: 0.97"].map((txt, i) => (
                  <div key={i} className="font-mono" style={{
                    fontSize: 9, color: "rgba(0,212,255,0.35)", letterSpacing: 1,
                    opacity: 0, animation: `fiup 0.5s ease ${0.8 + i * 0.2}s forwards`,
                  }}>
                    &gt; {txt}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ color: "var(--text-ghost)" }}>
        <span className="font-mono text-[9px] tracking-[3px] uppercase">Scroll</span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, var(--gold), transparent)", animation: "flt 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}
