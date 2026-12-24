import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharath Murugan | Product Engineer at Jenovate & Cyber Security Engineer",
  description:
    "Bharath Murugan's portfolio: product engineering at Jenovate, full stack projects, cyber security research, CTFs, and hands-on learning.",
  keywords: [
    "Bharath Murugan",
    "Cyber Security Engineer",
    "Full Stack Developer",
    "Ethical Hacker",
    "Portfolio",
    "Penetration Testing",
  ],
  openGraph: {
    title: "Bharath Murugan | Cyber Security Engineer",
    description:
      "Secure digital experiences, full stack systems, and cyber-security research.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
