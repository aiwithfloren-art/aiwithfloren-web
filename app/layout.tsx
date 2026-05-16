import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIwithFloren — AI Implementation Studio",
  description:
    "We turn repetitive work into AI agents. Audit your workflow, build custom agents, train your team — in weeks, not quarters.",
  openGraph: {
    title: "AIwithFloren — AI Implementation Studio",
    description: "We turn repetitive work into AI agents.",
    siteName: "AIwithFloren",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
