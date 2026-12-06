import localFont from "next/font/local";
import { Inter } from "next/font/google";

export const openMonoNerd = localFont({
  src: "../public/fonts/OpenMonoNerd-Bold.ttf",
  weight: "700",
  variable: "--font-openmono-nerd",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
