import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "../globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from '@/components/adminDashboard/DashboardSidebar';
import { DashboardHeader } from '@/components/adminDashboard/DashboardHeader';
import { Toaster } from "sonner";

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
  title: "Login/Register",
  description: "Doctor Portal Website by gm it sollution",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
       {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
