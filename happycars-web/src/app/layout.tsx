import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "@/theme/ThemeRegistry";
import CarGenie from "@/components/chat/CarGenie";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Cars - Buy 100% Certified Pre-Owned Cars",
  description:
    "Buy quality-verified used vehicles backed by 30 years of trust intelligence. Happy Cars - your smarter way to buy certified pre-owned cars in Tamil Nadu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <ThemeRegistry>
          {children}
          <CarGenie />
        </ThemeRegistry>
      </body>
    </html>
  );
}
