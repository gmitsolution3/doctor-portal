import { Metadata } from "next";
import PrescriptionGenerator from "@/components/adminDashboard/prescription/PrescriptionGenerator";
import { Suspense } from "react";
import Container from "@/components/reusable/Container";

export const metadata: Metadata = {
  title: "Prescription Generator | Doctor Portal",
  description: "Generate and manage medical prescriptions",
};

export default function Prescription() {
  return (
    <main>
      <div className="container mx-auto">
        <div className="mb-6">
          <h1 className="text-xl text-3xl font-bold tracking-tight">  
            Prescription Generator
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2">
            Create, manage, and print medical prescriptions for your
            patients
          </p>
        </div>
        <Suspense fallback={<p>loading...</p>}>
          <PrescriptionGenerator />
        </Suspense>
      </div>
    </main>
  );
}
