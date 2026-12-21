import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Backdrop from "@/components/backdrop";
import { JsonLd } from "@/components/json-ld";
import Navbar from "@/components/navbar";
import SmoothScroll from "@/components/smooth-scroll";
import Swarm from "@/components/swarm";
import ThemeProvider from "@/components/theme-provider";
import { ViewerProvider } from "@/components/viewer";
import { site } from "@/content/site";
import { graph, person, website } from "@/lib/schema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    site.name,
    site.role,
    "Forward-deployed engineer",
    "AI deployment engineer",
    "Custom software development",
    "Freelance software engineer",
    "Agentic AI",
    "LLM applications",
    "RAG",
    "Speech AI",
    "Vision AI",
    "Claude Code",
    "Sub-agent-driven development",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_IN",
    firstName: "Divyansh",
    lastName: "Maewal",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  // Bing Webmaster Tools ownership, alongside /BingSiteAuth.xml. The same
  // account code; keep both, or Bing stops treating the site as verified.
  verification: { other: { "msvalidate.01": "D26177E9E3178D4A7511298FF60F8049" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      id="top"
      data-scroll-behavior="smooth"
      className={inter.variable}
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={graph(person, website)} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main"
            className="tap fixed left-4 top-[-4rem] z-[60] inline-flex items-center rounded-md bg-foreground px-3 py-2 text-xs font-medium text-background transition-[top] focus:top-4"
          >
            Skip to content
          </a>
          <Navbar />
          <ViewerProvider>{children}</ViewerProvider>
          <Backdrop />
          <Swarm />
          <SmoothScroll />
        </ThemeProvider>
      </body>
    </html>
  );
}
