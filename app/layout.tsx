import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Los Angeles Personal Injury Attorneys | Insider Accident Lawyers",
  description: "Free consultation. No fee unless we win. Experienced LA car accident lawyers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
