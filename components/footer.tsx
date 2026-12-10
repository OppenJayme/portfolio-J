import Link from "next/link";
import { site } from "@/lib/site";
import { Arrow, Mark } from "./icons";

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="contact-top">
          <div>
            <p className="availability">
              <span /> Open to full-time & freelance work
            </p>
            <h2>
              Have data.
              <br />
              Need clarity?
            </h2>
          </div>
          <div className="contact-copy">
            <p>
              Looking for someone to simplify a reporting workflow, build a
              dashboard, or make sense of your data? Let’s talk.
            </p>
            <a className="email-link" href={`mailto:${site.email}`}>
              {site.email}
              <Arrow diagonal />
            </a>
            <p className="contact-location">
              Based in Cebu, Philippines. Open to remote opportunities
              worldwide.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <Link className="wordmark" href="/">
            <Mark />
            <span>Ivan Jayme.</span>
          </Link>
          <p>Data Analyst. Practical by design.</p>
          <nav aria-label="Social links">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <Arrow diagonal />
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub <Arrow diagonal />
            </a>
            {site.onlineJobs && (
              <a
                href={site.onlineJobs}
                target="_blank"
                rel="noopener noreferrer"
              >
                OnlineJobs.ph <Arrow diagonal />
              </a>
            )}
          </nav>
          <a className="back-top" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
