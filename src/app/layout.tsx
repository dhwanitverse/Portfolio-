import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhwanit Prajapati | Full Stack Developer & AI Engineering Enthusiast",
  description:
    "Portfolio of Dhwanit Prajapati — CSE (Data Science) student at SAL College of Engineering, Ahmedabad. Building full-stack web and mobile apps, AI-powered systems, and digital content.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Onest:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
