"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { clamp01, segment } from "./assembly";

const ContainerScene = dynamic(() => import("./ContainerScene"), { ssr: false });

export default function FeaturedContainer() {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [visible, setVisible] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = mountRef.current;
    if (!element) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const section = element.closest<HTMLElement>(".work-section");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      progressRef.current = media.matches ? 1 : clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
      section.style.setProperty("--work-title-opacity", String(media.matches ? 1 : segment(progressRef.current, 0.75, 0.91)));
      section.style.setProperty("--work-detail-opacity", String(media.matches ? 1 : segment(progressRef.current, 0.82, 0.96)));
    };
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "200px 0px" });
    observer.observe(element);
    const checkAvailability = () => {
      try { setAvailable(Boolean(document.createElement("canvas").getContext("webgl2")) && !media.matches); }
      catch { setAvailable(false); }
    };
    const initialFrame = window.requestAnimationFrame(checkAvailability);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    media.addEventListener("change", checkAvailability);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
      media.removeEventListener("change", checkAvailability);
    };
  }, []);

  const fallback = available === false || failed;
  return <div className="container-stage" ref={mountRef} role="img" aria-label="3D-visualisatie van een stalen zeecontainer">
    {visible && available && !failed && <ContainerScene progressRef={progressRef} onError={() => setFailed(true)} />}
    {fallback && <div className="container-fallback" aria-hidden="true"><div className="container-fallback-side" /><div className="container-fallback-door" /></div>}
  </div>;
}
