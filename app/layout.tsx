import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AvatarStudio — AI Video Generator",
  description: "Create stunning AI avatar videos in minutes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
