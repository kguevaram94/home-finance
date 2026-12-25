import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home Finance",
  description: "Private household financial management for two co-owners",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}