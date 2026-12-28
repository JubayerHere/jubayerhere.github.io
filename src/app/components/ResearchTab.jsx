import Image from "next/image";
import { PROJECTS, PUBLICATIONS, RESEARCH_INTRO } from "@/data/site";
import { Paper } from "./PublicationsTab";
import RichText from "./RichText";
import FixSketch from "./room/FixSketch";
import MapSketch from "./room/MapSketch";
import ShareSketch from "./room/ShareSketch";

const SKETCHES = { map: MapSketch, fix: FixSketch, share: ShareSketch };

const Project = ({ project }) => {
  const Sketch = SKETCHES[project.sketch];
  return (
    <article id={project.id}>
      <h2>
        {project.name} <small>({project.status})</small>
      </h2>
      {project.text.map((paragraph) => (
        <p key={paragraph}>
          <RichText text={paragraph} />
        </p>
      ))}
      {project.label && <p className="sketch-label">{project.label}</p>}
      {Sketch ? (
        <Sketch />
      ) : (
        <Image
          {...project.image}
          alt={project.image.alt}
          className="figure"
          unoptimized
        />
      )}
      {project.papers && (
        <ul className="papers">
          {project.papers.map((id) => (
            <li key={id}>
              <Paper paper={PUBLICATIONS.find((paper) => paper.id === id)} />
            </li>
          ))}
        </ul>
      )}
    </article>
  );
};

export default function ResearchTab() {
  return (
    <>
      <h1>Research</h1>
      <p>{RESEARCH_INTRO}</p>
      {PROJECTS.map((project) => (
        <Project key={project.id} project={project} />
      ))}
    </>
  );
}
