import Tools from "./Tools";
import Link from "next/link";
export const metadata = {title:"Skills — Calvin Baas"};
const layers = [
  ["Interface","HTML · CSS · JavaScript · Bootstrap","Bij Code & Quizz koppelden we de antwoordknoppen aan de score. In mijn eerste portfolio gebruikte ik Bootstrap om de navigatie op kleine schermen in te klappen.","quiz","Code & Quizz"],
  ["Backend","Go · PHP · Symfony","In Container Loader verwerk ik de invoer in Go. De backend berekent de plaatsing en geeft het resultaat via de API terug aan de interface. Daarnaast werk ik tijdens mijn opleiding met PHP en Symfony.","container-loader","Container Loader"],
  ["Database","MySQL","In MySQL bewaar ik de projectgegevens van de planner. Ik moet daarbij bepalen welke containers en goederen bij hetzelfde project horen.","container-loader","Container Loader"],
  ["Ontwikkelomgeving","Git · GitHub · Docker","Ik gebruik Git om wijzigingen apart te ontwikkelen. Voor Container Loader gebruik ik Docker lokaal voor de database. Ik wil tijdens mijn stage meer ervaring opdoen met Docker en API’s.","container-loader","Container Loader"],
  ["Interactie","TypeScript · React · Three.js","Bij de laptop bepaalt dezelfde scrollpositie zowel de stand van het scherm als de positie van de camera. Daardoor kun je ook achteruit door de montage bewegen.","portfolio","Portfolio"]
];
export default function Skills() {
  return <main id="inhoud" className="inside">
    <p className="eyebrow">Skills / In de praktijk</p><h1>Mijn skills<span>.</span></h1>
    <Tools />
    <h2>In de praktijk<span>.</span></h2>
    <div className="layers">{layers.map(([title,tools,text,slug,name],i)=>
      <details key={title} name="laag" open={i===0}>
        <summary><span className="eyebrow">0{i+1}</span><strong>{title}</strong><span>{tools}</span></summary>
        <div><p>{text}</p><Link className="more" href={"/projecten/"+slug+"/"}>Bekijk {name} →</Link></div>
      </details>)}</div>
  </main>;
}
