"use client";
import { useEffect, useState } from "react";

export default function CursorLoader() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [percent, setPercent] = useState(0);

  /* Custom cursor */
  useEffect(() => {
    const dot = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    let ringX = -100, ringY = -100;
    let rafId: number;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const tick = () => {
      ringX = lerp(ringX, pos.x, 0.12);
      ringY = lerp(ringY, pos.y, 0.12);
      setRing({ x: ringX, y: ringY });
      rafId = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("mousemove", dot);

    const onEnter = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [data-hover]")) setHovering(true);
    };
    const onLeave = () => setHovering(false);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", dot);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [pos.x, pos.y]);

  /* Loading screen */
  useEffect(() => {
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 18;
      setPercent(Math.min(100, Math.round(p)));
      if (p >= 100) {
        clearInterval(t);
        setTimeout(() => setLoaded(true), 300);
      }
    }, 80);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* Loading screen */}
      {!loaded && (
        <div
          id="page-loader"
          style={{
            position: "fixed",
            inset: 0,
            background: "#080808",
            zIndex: 10000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: 20,
            transition: "opacity 0.6s ease",
          }}
        >
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#D4AF37", fontWeight: 700, letterSpacing: 2 }}>
            Chris<span style={{ color: "rgba(255,255,255,0.5)" }}>Dev</span>
          </div>
          <div style={{ width: 160, height: 1, background: "#1a1a1a", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${percent}%`, background: "linear-gradient(90deg,#D4AF37,#F0D060)", transition: "width 0.1s ease" }} />
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: "rgba(212,175,55,0.5)" }}>
            {percent}%
          </div>
        </div>
      )}

      {/* Custom cursor */}
      <div
        className="cursor-dot"
        style={{ left: pos.x, top: pos.y, transform: `translate(-50%,-50%) scale(${hovering ? 0 : 1})`, transition: "transform 0.2s ease" }}
      />
      <div
        className={`cursor-ring ${hovering ? "hovering" : ""}`}
        style={{ left: ring.x, top: ring.y }}
      />
    </>
  );
}
