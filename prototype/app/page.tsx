import IntroStage from "@/components/IntroStage";
import FeaturedContainer from "@/components/FeaturedContainer";
import AboutScene from "@/components/AboutScene";
import SkillsScene from "@/components/SkillsScene";
import ContactScene from "@/components/ContactScene";

import Link from "next/link";

export default function Home() {
  return (
    <>
      <main id="inhoud">
        <IntroStage />
        <AboutScene />

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="work-stage">
            <FeaturedContainer />
            <div className="content-wrap work-content">
              <p className="section-index">02 / SELECTED WORK</p>
              <div className="work-bottom">
                <h2 className="work-title" id="work-title">Container Loader<span>.</span></h2>
                <div className="work-detail">
                  <p>Past alles in één container? In de haven puzzelde ik daar zelf op. Nu bouw ik software die het laadplan in 3D laat zien.</p>
                  <p className="work-stack">Go · MySQL · Docker · JavaScript</p>
                  <Link className="more" href="/projecten/container-loader/">Ontdek het project →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SkillsScene />
        <ContactScene />
      </main>
    </>
  );
}
