import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import ProjectImage from "../ProjectImage";

type Props = {params:Promise<{slug:string}>};
export const generateStaticParams = () => projects.map(({slug})=>({slug}));
export async function generateMetadata({params}:Props) {
  const {slug} = await params;
  return {title:projects.find(p=>p.slug===slug)?.title+" — Calvin Baas"};
}
export default async function Case({params}:Props) {
  const {slug} = await params;
  const p = projects.find(item=>item.slug===slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p)+1)%projects.length];
  return <main id="inhoud" className="inside">
    <Link href="/projecten/" className="eyebrow">← Alle projecten</Link>
    <div className="split">
      <div><h1>{p.title}<span>.</span></h1><p>{p.summary}</p>
        <p className="tech">{p.technologies.join(" · ")}</p>
        {slug==="container-loader" && <Link className="more" href="/#work">Bekijk de laadanimatie ↗</Link>}
        {slug==="quiz" && <a className="more" href="https://github.com/CBaas7/P01-project">Broncode op GitHub ↗</a>}
      </div>
      <ProjectImage project={p} />
    </div>
    {p.details.map(part=><section className="line" key={part.label}><h2>{part.label}</h2><p>{part.text}</p></section>)}
    <Link className="more" href={"/projecten/"+next.slug+"/"}>Volgende project · {next.title} →</Link>
  </main>;
}
