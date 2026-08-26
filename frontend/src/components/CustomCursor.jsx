import { useEffect, useRef, useState } from "react";

// Subtle custom cursor. Auto-disables on touch/mobile devices.
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) {
      setEnabled(false);
      return undefined;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    let ringX = 0;
    let ringY = 0;

    const onMove = (e) => {
      if (dot) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }
      ringX = e.clientX;
      ringY = e.clientY;
    };

    let raf;
    const animateRing = () => {
      if (ring) {
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
      }
      raf = requestAnimationFrame(animateRing);
    };

    const onOver = (e) => {
      const interactive = e.target.closest("a, button, [role='button']");
      if (dot) dot.style.width = dot.style.height = interactive ? "12px" : "8px";
      if (ring) ring.style.opacity = interactive ? "0" : "1";
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  );
}
