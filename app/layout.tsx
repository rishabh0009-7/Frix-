import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frix Studio - Bringing Your Dream Into Reality",
  description: "We innovate products and ensure sustainable long-term growth for your business through powerful Webflow websites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}