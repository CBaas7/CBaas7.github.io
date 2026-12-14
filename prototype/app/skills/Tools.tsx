"use client";

import { useState } from "react";

const groups = [
  ["Frontend", "HTML5", "CSS3", "JavaScript", "Bootstrap", "TypeScript", "React", "Three.js"],
  ["Backend", "Go", "PHP", "Symfony"],
  ["Database", "MySQL", "phpMyAdmin"],
  ["DevOps & tools", "Git", "GitHub", "Docker", "VS Code", "VirtualBox"],
  ["Design", "Canva", "UX", "Wireframes"]
];
const symbols: Record<string,string> = {
  HTML5:"5", CSS3:"3", JavaScript:"JS", TypeScript:"TS", Bootstrap:"B",
  React:"⚛", "Three.js":"3D", MySQL:"SQL", phpMyAdmin:"DB", GitHub:"GH",
  Docker:"DK", "VS Code":"<>", VirtualBox:"VB", Canva:"C", Wireframes:"▦", Symfony:"sf"
};

export default function Tools() {
  const [filter, select] = useState("Alle");
  const tools = groups.filter(([name])=>filter==="Alle" || name===filter).flatMap(group=>group.slice(1));
  return <section aria-label="Talen en tools" className="tools">
    <div className="filters" role="group" aria-label="Kies een categorie">
      {["Alle", ...groups.map(([name])=>name)].map(name=>
        <button key={name} aria-pressed={name===filter} onClick={()=>select(name)}>{name}</button>)}
    </div>
    <ul aria-live="polite">{tools.map(tool=>
      <li key={tool}><span aria-hidden="true" data-tool={tool}>{symbols[tool] ?? tool}</span>{tool}</li>)}</ul>
  </section>;
}
