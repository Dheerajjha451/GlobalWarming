import type { Metadata } from "next";
import "./globals.css";
import "./styles/meadow.css";
import "./styles/valley.css";
import "./styles/chapter-reveal.css";

export const metadata: Metadata = {
  title: "Earth in Time — A climate story",
  description:
    "Explore the story of our changing planet, from the industrial era to today.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-motion="full">
      <body>{children}</body>
    </html>
  );
}
