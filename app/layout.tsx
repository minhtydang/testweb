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
  title: "Trietdpm Portfolio",
  description: "Explore my portfolio showcasing Full Stack development projects, skills, and experience with React, Next.js, and modern web technologies.",
  keywords: ["Portfolio", "Developer", "React", "Next.js", "Web Development"],
  openGraph: {
    title: "Minh Triet - Portfolio",
    description: "Frontend Developer Portfolio",
    url: "https://yourportfolio.com",
    siteName: "Portfolio",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
