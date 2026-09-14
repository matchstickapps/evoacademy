import type { Metadata } from "next";
import { Bricolage_Grotesque, Google_Sans_Flex } from "next/font/google";
import "./globals.css";

const googleSans = Google_Sans_Flex({
  variable: "--font-display",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-accent",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Create. Build. Launch. | Evo Academy",
  description: "A five-day work experience programme from Evo Academy, Futures For All and Clarks.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${googleSans.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <noscript>
          {/* Scroll reveals start hidden, so show everything when JS never arrives. */}
          <style>{`[data-reveal],[data-stagger]>*{clip-path:none!important;opacity:1!important;transform:rotate(var(--rot,0deg))!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
