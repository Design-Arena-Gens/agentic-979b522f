import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Field Parka Showcase",
  description: "3D field parka runway experience"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
