import Image from "next/image";
import ContainerStudy from "../ontwerp/ContainerStudy";

export default function ProjectImage({project}:{project:{image:string;title:string}}) {
  return project.image ? <div className="screen"><Image unoptimized fill sizes="(max-width: 800px) 90vw, 48vw" src={"/images/"+project.image+".png"} alt={"Schermbeeld van "+project.title} /></div> :
    <figure className="cargo"><ContainerStudy /><figcaption>3D-illustratie van de belading</figcaption></figure>;
}
