import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { site } from "@/content/site";
import "./globals.css";

const title = "Spravato For Depression | Greenville, SC";
const description =
  "FDA-approved Spravato nasal spray for treatment-resistant depression, given under medical supervision in Greenville, SC. Find out if you qualify or call (864) 528-1634.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, locale: "en_US", type: "website" },
};

export const viewport: Viewport = { themeColor: "#B0C1CA" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href={site.ghl.origin} />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lora:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Script src={site.ghl.embedScriptSrc} strategy="afterInteractive" />
      </body>
    </html>
  );
}
