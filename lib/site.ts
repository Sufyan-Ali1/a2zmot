// Set SITE_URL to the public origin when deploying the website.
export const siteUrl = new URL(
  process.env.SITE_URL || "http://localhost:3000",
).origin;
