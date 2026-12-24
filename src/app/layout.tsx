import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { NameFromLink } from "@/components/NameFromLink";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Almaty Ride — vote for our car",
  description: "Rate the rental cars for our Almaty trip (8–16 January) and see which one wins.",
};

export const viewport: Viewport = {
  themeColor: "#1d2f1a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} antialiased`}>
      <body className="min-h-dvh sm:py-8">
        <div className="screen relative mx-auto min-h-dvh w-full max-w-[440px] overflow-hidden sm:min-h-[calc(100dvh-4rem)] sm:rounded-[44px] sm:shadow-2xl">
          <NameFromLink />
          {children}
        </div>
      </body>
    </html>
  );
}
