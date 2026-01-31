import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Virtual Employee Hosting | Wibble Labs",
  description:
    "Get a virtual employee with Moltbot, OpenClaw, or Clawdbot. VM hosted, channels connected, top skills enabled, monitored. No lock-in, bring your own AI keys.",
  keywords: [
    "OpenClaw",
    "Moltbot",
    "Clawdbot",
    "virtual employee",
    "AI assistant",
    "managed hosting",
    "automation",
  ],
  openGraph: {
    title: "Virtual Employee Hosting | Wibble Labs",
    description:
      "Get a virtual employee with Moltbot, OpenClaw, or Clawdbot. We host it. We connect it. We keep it running.",
    type: "website",
    url: "https://thewibblelabs.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virtual Employee Hosting | Wibble Labs",
    description:
      "Get a virtual employee with Moltbot, OpenClaw, or Clawdbot. We host it. We connect it. We keep it running.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
