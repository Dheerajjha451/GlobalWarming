import type { Metadata } from "next";
import "./globals.css";
import "./styles/meadow.css";
import "./styles/valley.css";
import "./styles/chapter-reveal.css";

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL && {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL),
  }),
  title: "Earth in Time — A climate story",
  description:
    "Explore the story of our changing planet, from the industrial era to today.",
  openGraph: {
    type: "website",
    siteName: "Earth in Time",
    title: "Earth in Time — A climate story",
    description:
      "Explore the story of our changing planet, from the industrial era to today.",
    images: [
      {
        url: "/images/banner-share-wide.png",
        width: 1200,
        height: 630,
        alt: "Earth in Time landing page: Our planet is changing. So is our story.",
      },
      {
        url: "/images/banner-share-square.png",
        width: 1200,
        height: 1200,
        alt: "Earth in Time landing page: Our planet is changing. So is our story.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Earth in Time — A climate story",
    description:
      "Explore the story of our changing planet, from the industrial era to today.",
    images: [
      {
        url: "/images/banner-share-wide.png",
        alt: "Earth in Time landing page: Our planet is changing. So is our story.",
      },
    ],
  },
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
