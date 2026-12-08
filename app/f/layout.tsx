import type { Metadata } from "next";
import { DM_Serif_Display, Fira_Sans } from "next/font/google";

const display = DM_Serif_Display({ weight: "400", subsets: ["latin"], variable: "--vf-display", display: "swap" });
const body = Fira_Sans({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--vf-body", display: "swap" });

export const metadata: Metadata = {
  title: "Venture Forge",
  description: "Investing in innovation. Forging eternal impact.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${body.variable}`}>{children}</div>;
}
