import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Florenta Mulaku | Personal Portfolio",
  description: "Portfolio profesionale e Florenta Mulakut – mësuese, Full-Stack Engineer dhe Digital Educator."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sq"><body>{children}</body></html>;
}
