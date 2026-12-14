import Gallery from "./Gallery";
export const metadata = { title:"Projecten — Calvin Baas" };
export default function Projects() {
  return <main className="inside" id="inhoud">
    <p className="eyebrow">01 — 04 / Geselecteerd werk</p>
    <h1>Projecten<span>.</span></h1>
    <Gallery />
  </main>;
}
