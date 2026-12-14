import Link from "next/link";

export default function Missing() {
  return <main className="inside" id="inhoud">
    <p className="eyebrow">404</p><h1>Pagina niet gevonden<span>.</span></h1>
    <Link href="/projecten/" className="more">Bekijk mijn projecten →</Link>
  </main>;
}
