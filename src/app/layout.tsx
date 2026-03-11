import type { Metadata } from "next";
import { Preahvihear, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";

const preahvihear = Preahvihear({
  subsets: ["latin"],
  weight: ["400"], // Preahvihear only has 400 (regular)
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-poppins",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moutaz Mahmoud",
  description: "Frontend Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${preahvihear.className} ${poppins.variable} ${plusJakarta.variable}`}>
        {children}
      </body>
    </html>
  );
}
