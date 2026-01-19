import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Toaster } from "sonner";
import "../globals.css";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import CallToAction from "@/components/reusable/CallToAction";

const poppins = Poppins({
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
  variable: "--font-poppins",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Doctor Portal",
  description: "Doctor Portal Website by gm it sollution",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <Header />
        {children}
        <CallToAction />
        <Footer />
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
