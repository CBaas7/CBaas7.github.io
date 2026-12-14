"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { clamp01 } from "./assembly";

const steps = [
  { number: "01", title: "Begrijpen", text: "Ik vertaal een vraag naar een duidelijke indeling en concrete functies.", detail: "Probleemanalyse · Ontwerp" },
  { number: "02", title: "Bouwen", text: "Ik verbind de interface met backendlogica en gegevens.", detail: "JavaScript · Go · MySQL" },
  { number: "03", title: "Verbeteren", text: "Ik controleer het resultaat en scherp de oplossing verder aan.", detail: "Testen · Git · Docker" },
];

function DashboardPreview() {
  return <div className="skills-preview" aria-hidden="true">
    <div className="skills-preview-top"><span className="skills-preview-dots"><i /><i /><i /></span><span>CONCEPT / PROJECTDASHBOARD</span><span className="skills-preview-top-line" /></div>
    <div className="skills-preview-body">
      <aside className="skills-preview-nav"><span className="skills-preview-logo">C.</span><span className="skills-preview-nav-item active" /><span className="skills-preview-nav-item" /><span className="skills-preview-nav-item" /></aside>
      <div className="skills-preview-main">
        <div className="skills-preview-heading"><div><span className="skills-preview-kicker">OVERZICHT</span><strong>Projectdashboard</strong></div><span className="skills-preview-action">+ Nieuw project</span></div>
        <div className="skills-preview-metrics"><div><small>Projecten</small><strong>08</strong><span>Actief overzicht</span></div><div><small>Taken</small><strong>24</strong><span>In behandeling</span></div><div><small>Voortgang</small><strong>76%</strong><span>Deze periode</span></div></div>
        <div className="skills-preview-lower"><div className="skills-preview-chart"><div className="skills-preview-chart-head"><strong>Voortgang</strong><small>Laatste 6 weken</small></div><div className="skills-preview-bars"><i /><i /><i /><i /><i /><i /></div></div><div className="skills-preview-list"><strong>Recente projecten</strong><span>Website <em>Actief</em></span><span>Applicatie <em>Actief</em></span><span>Dashboard <em>Actief</em></span></div></div>
      </div>
    </div>
    <div className="skills-blueprint"><span /><span /><span /><span /><span /><span /></div>
    <div className="skills-review"><span className="skills-review-before">Controle nodig</span><span className="skills-review-after">✓ Gecontroleerd</span></div>
  </div>;
}

export default function SkillsScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const rect = section.getBoundingClientRect();
      const progress = reducedMotion.matches ? 1 : clamp01(-rect.top / Math.max(1, rect.height - window.innerHeight));
      section.style.setProperty("--skills-progress", `${Math.round(progress * 100)}%`);
      section.style.setProperty("--skill-build", String(clamp01(progress * 3 - 0.6)));
      section.style.setProperty("--skill-improve", String(clamp01(progress * 3 - 1.8)));
      section.dataset.step = String(Math.min(3, Math.floor(progress * 3) + 1));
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

  return <section className="skills-section" id="skills" aria-labelledby="skills-title" ref={sectionRef} data-step="1">
    <div className="skills-stage">
      <div className="content-wrap skills-content">
        <div className="skills-copy">
          <p className="section-index">03 / SKILLS</p>
          <h2 id="skills-title">Van vraag naar<br />werkende software.</h2>
          <p className="skills-intro">Zo bouw ik stap voor stap aan een oplossing.</p>
          <ol className="skills-steps">{steps.map(step => <li className="skills-step" key={step.number}><span className="skills-step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p><small>{step.detail}</small></div></li>)}</ol>
          <Link className="more" href="/skills/">Bekijk mijn skills →</Link>
        </div>
        <div className="skills-showcase"><DashboardPreview /><p className="skills-caption">Conceptuele visualisatie van mijn werkwijze</p></div>
      </div>
    </div>
  </section>;
}
