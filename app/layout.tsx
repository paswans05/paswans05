import type { Metadata } from "next";
import "/public/assets/css/vendors/bootstrap.min.css";
import "/public/assets/css/vendors/swiper-bundle.min.css";
import "/public/assets/css/vendors/carouselTicker.css";
import "/public/assets/css/vendors/magnific-popup.css";
import "/public/assets/fonts/remixicon/remixicon.css";
import "/public/assets/css/main.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanjay-paswan.vercel.app"),
  title: "Sanjay Paswan — Software Engineer & Full-Stack Developer",
  description:
    "I build modern web applications, developer tools, and AI-powered products. Software Engineer & Full-Stack Developer based in India.",
  keywords: [
    "Sanjay Paswan",
    "Software Engineer",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Developer Tools",
    "AI",
    "Laravel",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Sanjay Paswan — Software Engineer & Full-Stack Developer",
    description:
      "I build modern web applications, developer tools, and AI-powered products.",
    type: "website",
    locale: "en_US",
    url: "https://sanjay-paswan.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjay Paswan — Software Engineer & Full-Stack Developer",
    description: "I build modern web applications, developer tools, and AI-powered products.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sanjay Paswan",
  url: "https://sanjay-paswan.vercel.app",
  jobTitle: "Software Engineer & Full-Stack Developer",
  description: "Software Engineer and Full-Stack Developer based in India.",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  email: "mailto:paswans05@gmail.com",
  sameAs: [
    "https://github.com/paswans05",
    "https://www.linkedin.com/in/unofficialsanju/",
  ],
  knowsAbout: [
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Redux",
    "PHP",
    "Laravel",
    "MySQL",
    "MongoDB",
    "REST APIs",
    "AI integrations",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
