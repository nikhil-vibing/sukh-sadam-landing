import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sukh Sadam · A home for hard days",
  description:
    "Private gambling-recovery support, built for India. Verified counselors, anonymous tools, no real name required. Hindi and English.",
  metadataBase: new URL("https://sukhsadam.in"),
  openGraph: {
    title: "Sukh Sadam · A home for hard days",
    description:
      "Private gambling-recovery support, built for India. Verified counselors, anonymous tools, no real name required.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sukh Sadam",
    description:
      "Private gambling-recovery support, built for India. No real name required.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6EDDD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
