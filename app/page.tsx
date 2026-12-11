import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { ReportingSheet } from "@/components/reporting-sheet";
import { ProjectPreview } from "@/components/project-preview";
import { projects } from "@/lib/projects";
import { assetPath, site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/` } } : {}),
};

export default function Home() {
  return (
    <main id="main">
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-intro">
            <span className="status-dot" /> Data Analyst · Cebu, Philippines
          </p>
          <h1 id="hero-title">
            Good decisions
            <br />
            start with
            <br />
            clear data.
          </h1>
          <p className="hero-description">
            I’m Ivan. I build reports, dashboards, and automated workflows that
            make business data easier to work with—and act on.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <Arrow />
            </a>
            <a className="text-link" href="#contact">
              Get in touch <Arrow diagonal />
            </a>
          </div>
          <p className="hero-footnote">
            Seeking junior data analytics roles · Graduating January 2027
          </p>
        </div>
        <div className="hero-evidence">
          <div className="sheet-backdrop" aria-hidden="true" />
          <ReportingSheet />
          <p className="hero-evidence-caption">
            <span className="caption-line" /> Less time preparing. More time
            understanding.
          </p>
        </div>
      </section>

      <div className="capability-strip">
        <div className="container">
          <p>From raw data to a useful answer.</p>
          <ul>
            <li>Excel & Power Query</li>
            <li>Power BI & DAX</li>
            <li>SQL</li>
            <li>Python & Pandas</li>
          </ul>
        </div>
      </div>

      <section
        className="work-section container"
        id="work"
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <div>
            <p className="section-kicker">The work</p>
            <h2 id="work-title">A closer look.</h2>
          </div>
          <p>
            Real reporting experience.
            <br />
            Thoughtful analytics projects.
            <br />
            The thinking behind both.
          </p>
        </div>
        <article className="automation-feature">
          <div className="automation-copy">
            <p className="feature-context">From my Lexmark/Xerox internship</p>
            <h3>{projects[0].title}</h3>
            <p>{projects[0].summary}</p>
            <ul className="tool-list">
              <li>Excel</li>
              <li>Power Query</li>
              <li>VBA</li>
            </ul>
            <Link
              className="button button-light"
              href="/work/wwtt-reporting-automation"
            >
              Read the case study <Arrow />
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
                sizes="(max-width: 620px) 100vw, 520px"
              />
            </Link>
            <p>Dashboard preview · Employee names redacted</p>
            <div className="automation-result">
              <strong>3 hours → 5 min</strong>
              <span>Approximate daily reporting time</span>
            </div>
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
            <h3>More from my notebook</h3>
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
                  <Arrow diagonal />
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
            <p className="section-kicker">How I can help</p>
            <h2 id="expertise-title">
              Make your data
              <br />
              earn its place.
            </h2>
            <p className="section-intro">
              Practical support from the first messy spreadsheet to the report
              your team relies on.
            </p>
          </div>
          <div className="expertise-list">
            <article>
              <span className="expertise-symbol" aria-hidden="true">
                ↳
              </span>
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
              <span className="expertise-symbol" aria-hidden="true">
                ▥
              </span>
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
              <span className="expertise-symbol" aria-hidden="true">
                ⌕
              </span>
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
          <p className="section-kicker">The person behind the reports</p>
          <h2 id="about-title">Hi, I’m Ivan.</h2>
          <p className="about-lead">
            I like making complicated work a little more straightforward.
          </p>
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
              Meet me on LinkedIn <Arrow diagonal />
            </a>
            <a className="text-link" href={assetPath(site.resume)} download>
              Download CV <Arrow />
            </a>
          </div>
        </div>
        <div className="about-details">
          <div className="personal-note">
            <Image
              className="personal-portrait"
              src={assetPath("/images/ivan-jayme.png")}
              alt="Ivan Jayme"
              width={1080}
              height={1289}
              sizes="(max-width: 620px) 104px, 132px"
            />
            <div>
              <strong>Ivan Jayme</strong>
              <span>Cebu, Philippines</span>
              <span>
                Junior data analytics · Building toward data engineering
              </span>
            </div>
          </div>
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
