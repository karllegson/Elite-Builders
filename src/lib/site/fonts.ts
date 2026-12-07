import { Archivo, Inter } from "next/font/google";

/** Inter body + Archivo headings, nav & buttons. Shared by the site and /links layouts. */
export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const headingFont = Archivo({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});
