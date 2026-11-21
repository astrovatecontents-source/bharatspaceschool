import { useEffect, useRef } from "react";

/** Fixed Masai-style backdrop: faint grid plus a soft glow that trails the pointer. */
export function SiteBackdrop() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glow.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = `translate(${e.clientX - 310}px, ${e.clientY - 310}px)`;
      });
    };
    const onLeave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div className="site-grid" aria-hidden="true" />
      <div ref={glow} className="cursor-glow opacity-0" aria-hidden="true" />
    </>
  );
}
