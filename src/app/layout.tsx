import type { Metadata } from "next";
import { Doto, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AudioPlayer } from "@/components/AudioPlayer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const doto = Doto({
  variable: "--font-doto",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://avirooppal.github.io"
  ),
  title: "Aviroop Pal — AI Engineer",
  description:
    "AI Engineer specializing in real-time multimodal AI systems, LLM evaluation, and production-ready scalable backends.",
  openGraph: {
    title: "Aviroop Pal — AI Engineer",
    description:
      "AI Engineer designing and shipping real-time multimodal AI systems, LLM evaluation pipelines, and scalable backends.",
    url: "https://avirooppal.github.io",
    siteName: "Aviroop Pal",
    type: "website",
    images: [
      {
        url: "/header-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Aviroop Pal — AI Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aviroop Pal — AI Engineer",
    description:
      "AI Engineer specializing in real-time multimodal AI systems, LLM evaluation, and scalable backends.",
    site: "@obhisaysavi",
    creator: "@obhisaysavi",
    images: ["/header-banner.jpg"],
  },
  other: {
    "clave-site-verification": "f2u3frpy5yqpwjz8ezur",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${doto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col dark:bg-black dark:text-zinc-50 transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <AudioPlayer />
        </ThemeProvider>
      </body>
    </html>
  );
}
