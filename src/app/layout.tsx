import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANDI — Interactive 3D Portfolio",
  description: "Andi — Frontend Developer & Creative Developer. Floating island portfolio visual prototype.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
