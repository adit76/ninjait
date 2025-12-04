import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NinjaIT",
  description: "A Complete Solution for all Hospitality needs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body cz-shortcut-listen="true">{children}</body>
    </html>
  );
}
