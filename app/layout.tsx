import type { Metadata } from "next";
import "./globals.css";
import { WWW_ORIGIN } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(WWW_ORIGIN),
  // "./" is the page's own address, so every page names itself.
  alternates: { canonical: "./" },
  title: "Quantum Follis — Solana Wallet with Guardian Recovery",
  description:
    "A Solana wallet for Android. Your keys stay on your phone, every send is approved in QSEL Authenticator, and guardians can help you recover your vault.",
  icons: { icon: "/qf-logo.png" },
  // Title and description of a shared link come from the page itself.
  openGraph: {
    type: "website",
    url: "./",
    siteName: "Quantum Follis",
    images: [{ url: "/landing-phone.jpg", width: 1280, height: 720, alt: "Quantum Follis on a phone" }],
  },
  twitter: { card: "summary_large_image", creator: "@qselenterprise" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ background: "rgba(0, 0, 10, 1)" }}>
      <body style={{ background: "rgba(0, 0, 10, 1)" }}>{children}</body>
    </html>
  );
}
