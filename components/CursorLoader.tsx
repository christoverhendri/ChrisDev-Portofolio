"use client";
import { useEffect, useState, useRef } from "react";

export default function CursorLoader() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [pct, setPct] = useState(0);
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });

  /* cursor */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", onMove);

    let raf: number;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const tick = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.1);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.1);
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top = ring.current.y + "px";
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onEnter = (e: Event) => {
      const el = e.target as HTMLElement;
      if (el.closest("a,button,[data-hover]") && ringRef.current) {
        ringRef.current.classList.add("active");
      }
    };
    const onLeave = () => ringRef.current?.classList.remove("active");
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  /* loader */
  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 15 + 5;
      setPct(Math.min(100, Math.round(p)));
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setLoaded(true), 500);
      }
    }, 90);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Cursor */}
      <div ref={dotRef} className="cur-dot" />
      <div ref={ringRef} className="cur-ring" />

      {/* Loader */}
      {!loaded && (
        <div id="loader" className={loaded ? "out" : ""}>
          <div className="ld-logo">ChrisDev</div>
          <div className="ld-track"><div className="ld-fill" /></div>
          <div className="ld-pct">{pct}%</div>
        </div>
      )}
    </>
  );
}
