import "./globals.css";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://www.medicuality.com"),
  title: {
    default: "Medicuality — Quality that protects every life",
    template: "%s | Medicuality",
  },
  description: "Healthcare quality consulting, accreditation support and training for safer care.",
  openGraph: {
    title: "Medicuality — Quality that protects every life",
    description: "Healthcare quality consulting, accreditation support and training for safer care.",
    type: "website",
    images: [{ url: "/assets/images/og-home.png", width: 1200, height: 630, alt: "Medicuality Healthcare Services" }],
  },
  twitter: { card: "summary_large_image", images: ["/assets/images/og-home.png"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src="/portal.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
