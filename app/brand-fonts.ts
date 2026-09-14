import { Poppins, Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], variable: "--font-body" });
const poppins = Poppins({ subsets: ["latin"], weight: "700", variable: "--font-button" });

export const brandFonts = `${sora.variable} ${poppins.variable}`;
