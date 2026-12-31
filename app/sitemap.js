export default function sitemap() {
  const base = "https://www.medicuality.com";
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/practical-journey`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
