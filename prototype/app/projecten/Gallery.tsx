"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectImage from "./ProjectImage";

export default function Gallery() {
  const [filter,setFilter] = useState("Alle");
  const matches = projects.filter(p=>filter === "Alle" || p.category === filter);
  return <>
    <div role="group" aria-label="Filter projecten" className="filters">
      {["Alle","Websites","Apps","Games","Overig"].map(name=>
        <button key={name} onClick={()=>setFilter(name)} aria-pressed={name===filter}>{name}</button>)}
    </div>
    <p role="status" className={matches.length ? "sr-only" : ""}>{matches.length ? matches.length+" resultaten" : "Er zijn nog geen overige projecten. Kies Alle om alles te zien."}</p>
    {matches.map(p=><article className="split entry" key={p.slug}>
      <div><p className="eyebrow">{p.image ? p.category : "Uitgelicht · SaaS in ontwikkeling"}</p>
        <h2>{p.title}<span>.</span></h2><p>{p.summary}</p>
        <p className="tech">{p.technologies.join(" · ")}</p>
        <Link className="more" href={"/projecten/"+p.slug+"/"} aria-label={"Bekijk projectcase "+p.title}>Bekijk projectcase →</Link>
      </div>
      <ProjectImage project={p} />
    </article>)}
  </>;
}
