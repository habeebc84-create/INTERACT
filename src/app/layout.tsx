import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "InteractUp Nexus — The Stage Is Yours";
const description =
  "A reimagined InteractUp: India's free public speaking, debate and leadership community. Try the 30-Second Speaker Booth, find your pathway, launch a campus chapter, or partner with 6,000+ members across 45+ campuses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://habeebc84-create.github.io/INTERACT/"),
  title,
  description,
  keywords: [
    "InteractUp",
    "public speaking India",
    "debate community",
    "leadership community",
    "student community",
    "campus chapter",
    "speaker booth",
  ],
  authors: [{ name: "InteractUp Nexus hackathon team" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: "InteractUp Nexus",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0b14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
