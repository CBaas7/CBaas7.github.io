"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  ["/", "Home"], ["/over-mij/", "Over mij"], ["/projecten/", "Projecten"],
  ["/skills/", "Skills"], ["/contact/", "Contact"],
];

export function Header() {
  const path = usePathname();
  return <header className="site-header">
    <a className="skip-link" href={path === "/" ? "#about" : "#inhoud"}>
      {path === "/" ? "Sla de 3D-intro over" : "Naar inhoud"}
    </a>
    <Link className="brand" href="/" aria-label="Calvin Baas, home">CB<span>.</span></Link>
    <nav aria-label="Hoofdnavigatie">{pages.map(([url,label]) =>
      <Link key={url} href={url} prefetch={false}
        aria-current={path === url ? "page" : url !== "/" && path.startsWith(url) ? "location" : undefined}>
        {label}
      </Link>)}</nav>
    <a href="/Calvin-Baas-CV.pdf" download aria-label="Download cv als pdf">CV ↓</a>
  </header>;
}

export function Footer() {
  return <footer className="site-end">
    <div><strong>Calvin Baas<span>.</span></strong><p>MBO 4 · Software Developer</p></div>
    <nav aria-label="Voetnavigatie"><b>Navigatie</b>{pages.map(([url,label]) =>
      <Link key={url} href={url} prefetch={false}>{label}</Link>)}</nav>
    <div><b>Contact</b><a href="mailto:calvinbaas15@gmail.com">calvinbaas15@gmail.com</a>
      <a href="https://github.com/cbaas7">GitHub ↗</a><a href="/Calvin-Baas-CV.pdf" download>Download cv (PDF) ↓</a></div>
    <small>© Calvin Baas <a href="#boven">Terug naar boven ↑</a></small>
  </footer>;
}
