import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learniee — Parent Dashboard",
  description: "A comprehensive parent dashboard for discovering and managing courses for your child. Search, filter, and find the perfect learning experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
