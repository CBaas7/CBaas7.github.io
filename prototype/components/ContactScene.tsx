"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { clamp01 } from "./assembly";

const Laptop = dynamic(() => import("./LaptopScene"), { ssr: false });

export default function ContactScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0.86);
  const [stage, setStage] = useState<"initial" | "active" | "paused">("initial");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const rect = section.getBoundingClientRect();
      const top = rect.top / window.innerHeight;
      const exit = clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
      const overlap = Math.max(0, window.innerHeight - rect.bottom);
      section.style.setProperty("--footer-lift", motion.matches ? "0px" : `${overlap * .65}px`);
      progressRef.current = motion.matches ? .86 : .86 - Math.max(0, exit - .14);
      const active = top < 1.3 && rect.bottom > 0;
      // Keep the WebGL context across visits. Disposing it fires contextlost.
      setStage(previous => active ? "active" : previous === "initial" ? previous : "paused");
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

  return (
    <section id="contact" aria-labelledby="contact-title" ref={sectionRef} data-ready={!failed}>
      <div className="contact-stage">
        {stage !== "initial" && !failed && (
          <div className="contact-room" aria-hidden="true">
            <Laptop contact active={stage === "active"} progressRef={progressRef} onError={() => setFailed(true)} />
          </div>
        )}
        <h2 id="contact-title" className={failed ? "contact-fallback" : "sr-only"}>Laten we samen iets bouwen.</h2>
      </div>
    </section>
  );
}
