import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-var",
  display: "swap",
});

const siteUrl = "https://omarmallat.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Omar Mallat — Full-Stack Software Engineer",
  description:
    "Freshly graduated software engineer from Tunis specialized in web development, backend systems, and AI integration (RAG, LLMs). I build web apps and AI-powered systems end to end.",
  keywords: [
    "Omar Mallat",
    "Full-Stack Engineer",
    "Next.js",
    "React",
    "FastAPI",
    "AI",
    "RAG",
    "LLMs",
    "Tunisia",
    "Software Engineer",
  ],
  authors: [{ name: "Omar Mallat", url: siteUrl }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Omar Mallat — Full-Stack Software Engineer",
    description: "I build web apps and AI-powered systems end to end.",
    siteName: "Omar Mallat Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Omar Mallat — Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omar Mallat — Full-Stack Software Engineer",
    description: "I build web apps and AI-powered systems end to end.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white antialiased font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
