import type { Metadata, Viewport } from "next";
import "./globals.css";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shashi Ranjan Kumar",
  jobTitle: "Senior Software Engineer",
  description:
    "Product-minded software engineer with 5+ years of experience in logistics and supply-chain technology, moving toward AI/ML Technical Product Management.",
  email: "shashir160@gmail.com",
  telephone: "+91-6283671721",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gurgaon",
    addressCountry: "IN",
  },
  sameAs: ["https://linkedin.com/in/sranjan-s07"],
};

export const metadata: Metadata = {
  title: "Shashi Ranjan Kumar — AI/ML Product Management",
  description:
    "Shashi Ranjan Kumar combines engineering depth, product thinking and AI exploration to solve logistics and operational problems.",
  openGraph: {
    title: "Shashi Ranjan Kumar — AI/ML Product Management",
    description: "Engineering depth. Product thinking. AI innovation for real-world operations.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b14",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
