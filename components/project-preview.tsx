import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { assetPath } from "@/lib/site";
import { Arrow } from "./icons";

export function ProjectPreview({ project }: { project: Project }) {
  return (
    <article
      className={`project-preview ${project.slug === "la-crime-demographics" ? "project-preview-wide" : ""}`}
    >
      <Link
        className={`project-visual ${project.slug}`}
        href={`/work/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        {project.image && (
          <Image
            src={assetPath(project.image)}
            alt=""
            width={project.imageWidth}
            height={project.imageHeight}
            sizes="(max-width: 620px) 100vw, 580px"
          />
        )}
        <span className="visual-link">
          <Arrow diagonal />
        </span>
      </Link>
      <div className="project-description">
        <p className="project-category">{project.category}</p>
        <h3>
          <Link href={`/work/${project.slug}`}>
            {project.title}
            <Arrow diagonal />
          </Link>
        </h3>
        <p>{project.summary}</p>
        <ul className="tool-list" aria-label="Project tools">
          {project.tools.slice(0, 3).map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <p className="project-context">{project.context}</p>
      </div>
    </article>
  );
}
