import Image from "next/image";
import Link from "next/link";
export const metadata = {title:"Over mij — Calvin Baas"};
export default function About() {
  return <main className="inside" id="inhoud">
    <div className="split personal">
      <div><p className="eyebrow">Calvin Baas / Maassluis</p>
        <h1>Van de kade naar code<span>.</span></h1>
        <p>Hoe weet je of alle goederen in een container passen voordat je begint te laden? Die vraag uit mijn werk nam ik mee toen ik software leerde bouwen.</p>
        <Link className="more" href="/projecten/container-loader/">Ontdek Container Loader →</Link>
      </div>
      <Image src="/images/rugby-about.png" alt="Calvin op het rugbyveld met zijn teamgenoten" width={382} height={637} unoptimized />
    </div>
    <section className="line"><h2>Op het veld</h2><p>Bij rugby moet ik snel beslissen wanneer ik zelf doorga en wanneer ik de bal beter kan afspelen. Die afweging herken ik in programmeren. Zelf uitzoeken brengt me ver, maar soms helpt één goede vraag aan een teamgenoot me verder.</p></section>
    <section className="line"><h2>2016 – 2023</h2><p>Ik begon als hovenier in een werkleertraject. Later werkte ik in magazijnen en bij Beekenkamp Plants. Daar controleerde ik goederen en maakte ik stapel- en orderlijsten. Ik merkte hoeveel verschil een duidelijke volgorde maakt op de werkvloer.</p></section>
    <section className="line"><h2>Vanaf 2023</h2><p>Bij Hooymeijer laadde ik containers en werkte ik aan boord van schepen. Bij Florca coördineerde ik zendingen. Nu begeleid ik als shiftleider in opleiding bij Albert Heijn nieuwe collega’s en werk ik op oproepbasis in de haven bij Westdijk.</p></section>
    <section className="line"><h2>2025 – 2028</h2><div><p>Ik volg de opleiding Software Developer op mbo-niveau 4 bij ROC Mondriaan. Ik wil tijdens mijn stage leren hoe een team samen bedrijfssoftware ontwikkelt, code beoordeelt en keuzes maakt over onderhoud.</p><Link className="more" href="/contact/">Kennismaken →</Link></div></section>
  </main>;
}
