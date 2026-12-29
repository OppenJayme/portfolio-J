"use client";

import Link from "next/link";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#expertise" },
  { label: "About", href: "/#about" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" href="/" aria-label="Ivan Jayme, home">
          Ivan Jayme
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link className="header-contact text-link" href="/#contact">
          Email me
        </Link>
        <details className="mobile-nav">
          <summary>
            Menu <span aria-hidden="true">+</span>
          </summary>
          <nav aria-label="Mobile navigation">
            {[...links, { label: "Contact", href: "/#contact" }].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={(event) =>
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open")
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
