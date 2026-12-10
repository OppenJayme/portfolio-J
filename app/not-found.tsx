import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="not-found container">
      <p className="section-kicker">Page not found</p>
      <h1>
        Let’s find a<br />
        better starting point.
      </h1>
      <p>
        This page doesn’t exist. Explore the selected projects or get in touch
        from the home page.
      </p>
      <Link className="button button-primary" href="/">
        Back to the portfolio
      </Link>
    </main>
  );
}
