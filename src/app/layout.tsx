import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Loading Animation | Delightful Motion Design",
  description: "Experience a beautifully animated AI loading sequence with fluid transitions, dynamic shadows, and mesmerizing color effects. Watch as the interface comes alive with elegant motion design that makes waiting for AI responses truly delightful.",
  keywords: ["AI loading", "motion design", "animation", "user experience", "loading states", "interactive design", "cyberpunk", "neon effects"],
  metadataBase: new URL("https://ai-loading.vercel.app"),
  openGraph: {
    title: "AI Loading Animation | Delightful Motion Design",
    description: "Experience a beautifully animated AI loading sequence with fluid transitions, dynamic shadows, and mesmerizing color effects.",
    url: "https://ai-loading.vercel.app",
    siteName: "AI Loading Animation",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Loading Animation Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Loading Animation | Delightful Motion Design",
    description: "Experience a beautifully animated AI loading sequence with fluid transitions, dynamic shadows, and mesmerizing color effects.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased grid min-h-svh`}
      >
        {children}
      </body>
    </html>
  );
}
