import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KrishAI — Intelligence Without Limits",
  description: "Explore multiple AI models in one intelligent workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
