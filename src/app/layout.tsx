import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "UPSC DNA — Train for Uncertainty",
  description:
    "India's most intelligent UPSC preparation platform. Train for elimination ability, analytical thinking, conceptual clarity, real exam pressure, and UPSC-level uncertainty.",
  keywords: [
    "UPSC", "UPSC Preparation", "PYQ", "Previous Year Questions",
    "UPSC DNA", "Adaptive Test Series", "Current Affairs", "UPSC CSE", "IAS",
  ],
  openGraph: {
    title: "UPSC DNA — Train for Uncertainty",
    description: "UPSC cannot always be predicted. But uncertainty can be trained for.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
