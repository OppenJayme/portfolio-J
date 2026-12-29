import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DataField } from "@/components/data-field";
import { ProjectPreview } from "@/components/project-preview";
import { projects } from "@/lib/projects";
import { assetPath, site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/` } } : {}),
};

export default function Home() {
  return (
    <main id="main">
      <section className="cover" aria-labelledby="hero-title">
        <div className="container cover-layout">
          <div className="cover-copy">
            <h1 id="hero-title">Ivan Jayme</h1>
            <p className="cover-role">Data analyst based in Cebu, Philippines</p>
            <p>I build dashboards and automate reporting. I’m looking for a junior analytics role and learning the data engineering behind reliable reports.</p>
            <div className="cover-links">
              <a className="text-link" href="#work">See my work</a>
              <a className="text-link" href={assetPath(site.resume)} download>Download CV</a>
            </div>
          </div>
          <DataField />
        </div>
      </section>

      <section
        className="work-section container"
        id="work"
        aria-labelledby="work-title"
      >
        <h2 id="work-title">Selected work</h2>
        <article className="automation-feature">
          <div className="automation-copy">
            <h3>{projects[0].title}</h3>
            <p className="feature-context">Lexmark/Xerox internship</p>
            <p>{projects[0].summary}</p>
            <ul className="tool-list">
              <li>Excel</li>
              <li>Power Query</li>
              <li>VBA</li>
            </ul>
            <Link
              className="text-link"
              href="/work/wwtt-reporting-automation"
            >
              Read the case study
            </Link>
          </div>
          <div className="automation-evidence">
            <Link
              href="/work/wwtt-reporting-automation"
              aria-label="View the name-redacted WWTT dashboard case study"
            >
              <Image
                src={assetPath(projects[0].image!)}
                alt={projects[0].imageAlt!}
                width={projects[0].imageWidth}
                height={projects[0].imageHeight}
                sizes="(max-width: 620px) 100vw, 780px"
              />
            </Link>
            <p>Dashboard preview · Employee names redacted</p>
          </div>
        </article>
        <div className="project-grid">
          {projects
            .slice(1)
            .filter((project) => project.featured !== false)
            .map((project) => (
              <ProjectPreview key={project.slug} project={project} />
            ))}
        </div>
        <div className="more-work">
          <div className="more-work-intro">
            <h3>More projects</h3>
            <p>
              Data cleaning, customer analytics, and the projects that built the
              foundation.
            </p>
          </div>
          <div className="supporting-projects">
            {projects
              .filter((project) => project.featured === false)
              .map((project) => (
                <Link key={project.slug} href={`/work/${project.slug}`}>
                  <span className="supporting-visual" aria-hidden="true">
                    {project.image ? (
                      <Image
                        src={assetPath(project.image)}
                        alt=""
                        width={project.imageWidth}
                        height={project.imageHeight}
                        sizes="(max-width: 620px) 100vw, 180px"
                      />
                    ) : (
                      <code>{project.code}</code>
                    )}
                  </span>
                  <span>
                    <small className="supporting-category">
                      {project.category}
                    </small>
                    <strong>{project.title}</strong>
                    <span className="supporting-summary">
                      {project.summary}
                    </span>
                    <small>{project.context}</small>
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section
        className="expertise-section"
        id="expertise"
        aria-labelledby="expertise-title"
      >
        <div className="container expertise-layout">
          <div>
            <h2 id="expertise-title">Skills</h2>
          </div>
          <div className="expertise-list">
            <article>
              <div>
                <h3>Reporting & automation</h3>
                <p>
                  Replace repetitive spreadsheet work with repeatable reporting
                  workflows. Clean, merge, compare, and summarize data with
                  fewer manual steps.
                </p>
                <p className="expertise-tools">
                  Excel / Power Query / Power Apps
                </p>
              </div>
            </article>
            <article>
              <div>
                <h3>Business intelligence</h3>
                <p>
                  Bring the right metrics into focus with data models, clear
                  KPIs, and interactive dashboards designed around business
                  questions.
                </p>
                <p className="expertise-tools">
                  Power BI / DAX / Data modeling
                </p>
              </div>
            </article>
            <article>
              <div>
                <h3>Data preparation & analysis</h3>
                <p>
                  Turn inconsistent source data into a foundation for analysis.
                  Query patterns, investigate differences, and communicate what
                  the evidence supports.
                </p>
                <p className="expertise-tools">SQL / Python / Pandas / ETL</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="about-section container"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="about-intro">
          <h2 id="about-title">About me</h2>
          <p>
            I’m a BS Information Technology student at the University of San
            Carlos in Cebu, graduating in January 2027. I’m seeking junior and
            graduate-entry data analytics roles where I can build on real
            reporting and automation experience.
          </p>
          <p>
            During my Business Operations internship at Lexmark/Xerox, I worked
            with Global Services Support and Customer Data Management. That’s
            where reporting became more than a dashboard exercise: it was work
            people needed to get done, every day.
          </p>
          <p>
            I built a reporting automation solution with Excel and Power Query,
            and an attendance and activity tracking app with Power Apps. I bring
            that same practical mindset to learning Power BI, SQL, and Python.
          </p>
          <p>
            My longer-term goal is data engineering. I’m building toward it
            through SQL, Python, ETL, dimensional modeling, and the data
            workflows behind reliable reporting.
          </p>
          <div className="about-actions">
            <a
              className="text-link"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Meet me on LinkedIn
            </a>
          </div>
        </div>
        <div className="about-details">
          <Image
            className="about-portrait"
            src={assetPath("/images/ivan-jayme.png")}
            alt="Ivan Jayme"
            width={1080}
            height={1289}
            sizes="144px"
          />
          <div className="background-item">
            <div className="background-label">
              <p>Experience</p>
              <Image
                className="brand-logo lexmark-logo"
                src={assetPath("/logos/lexmark.svg")}
                alt="Lexmark"
                width={1200}
                height={237}
              />
            </div>
            <h3>Business Operations Intern</h3>
            <span>Lexmark/Xerox</span>
            <p>Global Services Support & Customer Data Management</p>
          </div>
          <div className="background-item">
            <div className="background-label">
              <p>Education</p>
              <Image
                className="brand-logo usc-logo"
                src={assetPath("/logos/usc.png")}
                alt="University of San Carlos"
                width={586}
                height={151}
              />
            </div>
            <h3>BS Information Technology</h3>
            <span>University of San Carlos</span>
            <p>Expected graduation: January 2027</p>
          </div>
          <div className="background-item">
            <div className="background-label">
              <p>Certifications</p>
              <Image
                className="brand-logo datacamp-logo"
                src={assetPath("/logos/datacamp.svg")}
                alt="DataCamp"
                width={27}
                height={36}
              />
            </div>
            <h3>DataCamp</h3>
            <ul>
              <li>Data Analyst Associate</li>
              <li>SQL Associate</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
