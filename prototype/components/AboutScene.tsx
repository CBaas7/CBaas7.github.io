"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { clamp01, segment } from "./assembly";

export default function AboutScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const rect = section.getBoundingClientRect();
      const progress = reducedMotion.matches ? 1 : clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
      section.style.setProperty("--about-arrive", String(segment(progress, 0, 0.42)));
      section.style.setProperty("--about-story-1", String(segment(progress, 0.18, 0.38)));
      section.style.setProperty("--about-story-2", String(segment(progress, 0.36, 0.58)));
      section.style.setProperty("--about-story-3", String(segment(progress, 0.54, 0.76)));
      section.style.setProperty("--about-exit", String(segment(progress, 0.76, 1)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return <section className="about-section" id="about" aria-labelledby="about-title" ref={sectionRef}>
    <div className="about-stage">
      <div className="content-wrap about-layout">
        <div className="pitch" aria-hidden="true" />
        <div className="about-portrait">
          <Image src="/calvin-portrait-cutout.png" alt="Calvin Baas" fill unoptimized />
        </div>
        <div className="about-content">
          <p className="section-index">01 / ABOUT ME</p>
          <h2 id="about-title">Meer dan<br />alleen code<span>.</span></h2>
          <div className="about-story">
            <p><strong>Teamspeler</strong>Op het rugbyveld leer ik snel schakelen en op mijn team vertrouwen.</p>
            <p><strong>Doorzetter</strong>Als iets vastloopt, probeer ik een andere aanpak en test ik opnieuw.</p>
            <p><strong>Developer</strong>In de haven laadde ik zelf containers. Nu bouw ik software om die belading te plannen.</p>
          </div>
          <Link className="more" href="/over-mij/">Mijn verhaal →</Link>
        </div>
      </div>
    </div>
  </section>;
}
