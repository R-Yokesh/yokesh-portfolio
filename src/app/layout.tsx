import { Space_Mono, Syne } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-display",
});

export const metadata = {
  title: "Yokesh R — Full-Stack Software Engineer | Portfolio",
  description: "Full-Stack Software Engineer with 2+ years of experience in React.js, Node.js, and Firebase.",
  keywords: ["Full-Stack Engineer", "React Developer", "Node.js", "Web Developer", "RBAC", "Firebase"],
  authors: [{ name: "Yokesh R" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yokesh.dev",
    title: "Yokesh R — Full-Stack Software Engineer",
    description: "Portfolio showcasing full-stack web development projects",
    images: [{ url: "https://og-image.vercel.app/Yokesh%20R.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${syne.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90' fill='%236366f1'>Y</text></svg>" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}