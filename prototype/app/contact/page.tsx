import Image from "next/image";
export const metadata = {title:"Contact — Calvin Baas"};
export default function Contact() {
  return <main className="inside" id="inhoud">
    <div className="split personal">
      <div><p className="eyebrow">Contact / Calvin Baas</p><h1>Even kennismaken<span>?</span></h1>
        <p>Ik zoek een stage als softwareontwikkelaar bij een SBB-erkend leerbedrijf. Ik werk graag aan bedrijfssoftware en wil leren van een ervaren ontwikkelteam.</p>
        <a className="more" href="mailto:calvinbaas15@gmail.com">calvinbaas15@gmail.com ↗</a>
        <div className="contact-actions"><a href="https://github.com/cbaas7">GitHub ↗</a><a href="/Calvin-Baas-CV.pdf" download>Download cv (PDF) ↓</a></div>
      </div>
      <Image src="/calvin-portrait-cutout.png" alt="Calvin Baas" width={380} height={530} unoptimized />
    </div>
    <section className="line"><h2>Stageperiode</h2><p>Vanaf augustus of september 2027, vijf dagen per week in één aaneengesloten periode van minimaal 1.000 uur. Ik volg Software Developer op mbo-niveau 4 bij ROC Mondriaan.</p></section>
    <details className="demo"><summary>Even een rugbybal kicken?</summary>
      <iframe loading="lazy" src="/rugby/index.html" title="Rugbyspel met muis- en toetsenbordbediening" />
    </details>
  </main>;
}
