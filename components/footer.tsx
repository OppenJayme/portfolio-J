import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="contact-top">
          <div>
            <p className="availability">
              Seeking junior data analytics opportunities
            </p>
            <h2>Get in touch</h2>
          </div>
          <div className="contact-copy">
            <a className="email-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="contact-options">
              <a
                className="text-link"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=Portfolio%20inquiry`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Write in Gmail
              </a>
              <a
                className="text-link"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
              </a>
            </div>
            <p className="contact-location">
              Based in Cebu, Philippines. Open to remote opportunities
              worldwide.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <Link className="wordmark" href="/">
            Ivan Jayme
          </Link>
          <nav aria-label="Social links">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            {site.onlineJobs && (
              <a
                href={site.onlineJobs}
                target="_blank"
                rel="noopener noreferrer"
              >
                OnlineJobs.ph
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
