import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bluebook-Style SAT Practice",
  description:
    "A Bluebook-inspired SAT practice platform with adaptive diagnostics and targeted drills.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
