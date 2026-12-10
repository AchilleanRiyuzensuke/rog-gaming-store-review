import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROG Store | Gaming Laptops",
  description: "Explore gaming laptops, specifications, and prices.",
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
