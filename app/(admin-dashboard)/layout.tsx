import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "../globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/adminDashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/adminDashboard/DashboardHeader";
import { Toaster } from "sonner";
import { requireAuth } from "@/lib/requireAuth";
import { AuthGuard } from "@/components/AuthGurd";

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

export default async function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // await requireAuth(["ADMIN"]);

  return (
    <>
      <html lang="en">
        <body className={`${poppins.className} antialiased`}>
          <AuthGuard>
            <SidebarProvider>
              <div className="flex min-h-screen w-full">
                <DashboardSidebar />
                <div className="flex flex-1 flex-col">
                  <DashboardHeader />
                  <main className="flex-1 overflow-auto bg-background p-4 lg:p-6">
                    {children}
                  </main>
                </div>
              </div>
            </SidebarProvider>
            <Toaster position="top-right" richColors closeButton />
          </AuthGuard>
        </body>
      </html>
    </>
  );
}
