import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { assetPath, siteUrl } from "@/lib/site";
import { ProjectImage } from "@/components/project-image";
import { ReportingSheet } from "@/components/reporting-sheet";
import { Arrow } from "@/components/icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    ...(siteUrl
      ? { alternates: { canonical: `${siteUrl}/work/${slug}/` } }
      : {}),
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      images: [
        {
          url: assetPath(project.image || "/images/social-preview.png"),
          alt: project.imageAlt || project.title,
        },
      ],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);
  if (!project) notFound();
  const nextProject =
    projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main" className="case-page container">
      <Link className="text-link case-back" href="/#work">
        <span aria-hidden="true">←</span> All selected work
      </Link>
      <header className="case-heading">
        <p className="project-category">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <p className="case-context">{project.context}</p>
        <ul className="tool-list">
          {project.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </header>
      {project.image ? (
        <ProjectImage
          src={project.image}
          alt={project.imageAlt!}
          caption={project.caption!}
          width={project.imageWidth!}
          height={project.imageHeight!}
        />
      ) : project.code ? (
        <figure className="case-code">
          <div>
            <p className="section-kicker">From the original learning SQL</p>
            <h2>
              Define the duplicate.
              <br />
              Keep the original.
            </h2>
          </div>
          <pre>
            <code>{project.code}</code>
          </pre>
          <figcaption>
            Source excerpt from the guided MySQL layoffs-cleaning project.
          </figcaption>
        </figure>
      ) : (
        <div className="case-automation">
          <div>
            <p className="section-kicker">A repeatable daily workflow</p>
            <h2>
              A few minutes.
              <br />A useful report.
              <br />A better morning.
            </h2>
            <ol>
              <li>Load daily snapshots</li>
              <li>Compare ticket movements</li>
              <li>Categorize new and existing records</li>
              <li>Generate pivot summaries & outputs</li>
            </ol>
          </div>
          <ReportingSheet />
        </div>
      )}
      {project.slug === "wwtt-reporting-automation" && (
        <section className="reporting-comparison" aria-label="Reporting time comparison">
          <ReportingSheet />
        </section>
      )}
      <div className="case-body">
        <aside className="case-sidebar">
          <div className="case-highlight">
            <strong>{project.highlight.value}</strong>
            <span>{project.highlight.label}</span>
          </div>
          <nav aria-label="Case study contents">
            <a href="#problem">The problem</a>
            <a href="#process">The process</a>
            <a href="#insights">What the work shows</a>
            <a href="#outcome">The outcome</a>
            <a href="#context">Context & limitations</a>
          </nav>
          {project.repository && (
            <a
              className="text-link"
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              View repository
            </a>
          )}
          {project.live && (
            <a
              className="text-link"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit public website
            </a>
          )}
          {project.report && (
            <a
              className="text-link"
              href={project.report}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open report PDF
            </a>
          )}
          {project.source && (
            <a
              className="text-link"
              href={assetPath(project.source)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Review source file
            </a>
          )}
          {project.presentation && (
            <a
              className="text-link"
              href={project.presentation}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Canva presentation
            </a>
          )}
        </aside>
        <div className="case-narrative">
          <section id="problem">
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section id="process">
            <h2>The process</h2>
            <ol className="process-list">
              {project.process.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="insights">
            <h2>What the work shows</h2>
            {project.insights.map((insight) => (
              <div className="insight" key={insight.title}>
                <h3>{insight.title}</h3>
                <p>{insight.text}</p>
              </div>
            ))}
          </section>
          {project.maps && (
            <section id="maps" className="map-gallery">
              <h2>Explore the geographic outputs</h2>
              <p>
                Original Folium exports from the project. Open a map to pan,
                zoom, and inspect area-level patterns. These are aggregated
                incident counts, not population-adjusted risk estimates.
                Demographic labels retain the source dataset’s codes.
              </p>
              <p className="map-dependency-note">
                Maps load external Leaflet scripts and OpenStreetMap tiles when
                opened. If they cannot load, the notebook and saved chart remain
                available above.
              </p>
              {project.maps.map((map) => (
                <details key={map.path}>
                  <summary>
                    {map.title}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <iframe
                    title={map.title}
                    src={assetPath(map.path)}
                    loading="lazy"
                    sandbox="allow-scripts"
                    referrerPolicy="no-referrer"
                  />
                  <a
                    className="text-link"
                    href={assetPath(map.path)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open full map
                  </a>
                </details>
              ))}
            </section>
          )}
          {project.gallery && (
            <section
              className="case-gallery"
              aria-label="Additional project visuals"
            >
              {project.gallery.map((figure) => (
                <ProjectImage
                  key={figure.src}
                  src={figure.src}
                  alt={figure.alt}
                  width={figure.width}
                  height={figure.height}
                  caption={figure.caption}
                />
              ))}
            </section>
          )}
          <section id="outcome">
            <h2>The outcome</h2>
            <p>{project.outcome}</p>
          </section>
          <section id="context" className="case-limitations">
            <h2>Context & limitations</h2>
            <p>{project.limitations}</p>
            {project.repository && (
              <p>
                Source:{" "}
                <a
                  href={
                    (project.source ? assetPath(project.source) : undefined) ||
                    `${project.repository}/blob/main/README.md`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  project documentation on GitHub
                </a>
                .
              </p>
            )}
          </section>
        </div>
      </div>
      <Link className="next-project" href={`/work/${nextProject.slug}`}>
        <span>
          <small>Next case study</small>
          <strong>{nextProject.title}</strong>
        </span>
        <Arrow />
      </Link>
    </main>
  );
}
