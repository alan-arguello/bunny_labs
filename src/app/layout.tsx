import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    {
      path: "./fonts/inter-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/inter-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bunny Labs | Scalable Data for Frontier AI",
  description:
    "Expert-driven Data Collection, Evals, and RL Environments for Large Language Models, Large World Models, robotics, and autonomous driving challenges.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
