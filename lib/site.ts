export const site = {
  name: "Ivan Jayme",
  fullName: "Kyer Ivan Jayme",
  title: "Data Analyst | Business Intelligence & Reporting Automation",
  email: "jaymekyerivan@gmail.com",
  github: "https://github.com/OppenJayme",
  linkedin: "https://www.linkedin.com/in/kyer-ivan-jayme-a41286318/",
  location: "Cebu, Philippines",
  // Add a verified profile URL and a real PDF path when available.
  onlineJobs: null as string | null,
  resume: null as string | null,
};

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string) {
  return path.startsWith("/") ? `${basePath}${path}` : path;
}

// No invented deployment URL: canonical metadata appears once a real URL is set.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);
