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
  },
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
