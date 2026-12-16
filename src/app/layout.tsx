import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { profile } from "@/data/profile";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Haider Ali | AI Engineer, Business Intelligence & Full-Stack Developer",
    template: "%s | Haider Ali",
  },
  description: "Portfolio of Haider Ali — AI Automation Engineer, Business Intelligence specialist, and Full-Stack Developer building practical digital products.",
  applicationName: "Haider Ali Portfolio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Haider Ali",
    title: "Haider Ali | AI Engineer & Full-Stack Developer",
    description: profile.summary,
  },
  twitter: {
    card: "summary_large_image",
    title: "Haider Ali | AI Engineer & Full-Stack Developer",
    description: profile.summary,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0d10",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "AI Automation Engineer",
    url: siteUrl,
    email: profile.email,
    sameAs: [profile.linkedin, profile.github],
    address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  };

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </body>
    </html>
  );
}
