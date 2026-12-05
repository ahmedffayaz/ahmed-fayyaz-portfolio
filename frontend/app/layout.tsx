import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Fayyaz | Senior Full Stack Developer",
  description:
    "Senior full-stack developer building reliable SaaS, ERP, e-commerce, SEO automation, banking, and logistics products.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

