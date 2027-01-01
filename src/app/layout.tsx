import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedMate KMTC",
  description: "AI-powered medical education platform for KMTC students.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
