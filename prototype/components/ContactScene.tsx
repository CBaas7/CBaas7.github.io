"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { clamp01, segment } from "./assembly";

const Laptop = dynamic(() => import("./LaptopScene"), { ssr: false });

export default function ContactScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0.86);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const rect = section.getBoundingClientRect();
      const top = rect.top / window.innerHeight;
      const progress = segment(1 - top, 0.12, 0.95);
      const exit = clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
      const footerHeight = Math.max(0, window.innerHeight - rect.bottom);
      section.style.setProperty("--footer-lift", `${footerHeight * 0.65}px`);
      progressRef.current = motion.matches ? 0.86 : 0.91 - 0.05 * progress - 0.86 * clamp01((exit - 0.14) / 0.86);
      setVisible(top < 1.3);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return <>
  <section id="contact" aria-labelledby="contact-title" ref={sectionRef} data-ready={!failed}>
    <div className="contact-stage">
    {visible && !failed && <div className="contact-room" aria-hidden="true">
      <Laptop contact active progressRef={progressRef} onError={() => setFailed(true)} />
    </div>}
      <h2 id="contact-title" className={failed ? "contact-fallback" : "sr-only"}>Laten we samen iets bouwen.</h2>
    </div>
  </section>

  </>;
}
