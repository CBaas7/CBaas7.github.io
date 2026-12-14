"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ASSEMBLY, clamp01, segment } from "./assembly";

const LaptopScene = dynamic(() => import("./LaptopScene"), { ssr: false });

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2"));
  } catch {
    return false;
  }
}

export default function IntroStage() {
  const introRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [canRender, setCanRender] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const intro = introRef.current;
      if (!intro) return;
      const distance = Math.max(1, intro.offsetHeight - window.innerHeight);
      progressRef.current = media.matches ? 0.86 : clamp01(-intro.getBoundingClientRect().top / distance);
      stageRef.current?.style.setProperty("--transition-opacity", String(media.matches ? 0 : segment(progressRef.current, 0.94, 1)));
      setShowHint(!media.matches && progressRef.current < 0.015);
    };
    const initialFrame = window.requestAnimationFrame(() => {
      setCanRender(webglAvailable());
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!introRef.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(introRef.current);
    return () => observer.disconnect();
  }, []);

  const fallback = failed || canRender === false;
  return (
    <div className="intro" id="intro" ref={introRef} style={{ "--intro-vh": ASSEMBLY.introHeightVh } as React.CSSProperties}>
      <div className="intro-stage" ref={stageRef}>
        {canRender === true && !failed && <LaptopScene progressRef={progressRef} active={active} onError={() => setFailed(true)} />}
        {fallback && (
          <div className="intro-fallback" role="img" aria-label="Grafische weergave van een laptop">
            <div className="fallback-screen"><span>CALVIN BAAS<br /><small>SOFTWARE DEVELOPER</small></span></div>
            <div className="fallback-base" />
          </div>
        )}
        <h1 className="sr-only">Calvin Baas — Software Developer</h1>
        {showHint && canRender && !failed && <span className="scroll-hint" aria-hidden="true">SCROLL<span>⌄</span></span>}
      </div>
    </div>
  );
}
