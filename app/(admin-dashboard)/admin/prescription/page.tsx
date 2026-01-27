import { Metadata } from "next";
import PrescriptionGenerator from "@/components/adminDashboard/prescription/PrescriptionGenerator";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Prescription Generator | Doctor Portal",
  description: "Generate and manage medical prescriptions",
};

export default function Prescription() {
  return (
    <div className="container mx-auto p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">
          Prescription Generator
        </h1>
        <p className="text-muted-foreground mt-2">
          Create, manage, and print medical prescriptions for your
          patients
        </p>
      </div>
      <Suspense fallback={<p>loading...</p>}>
        <PrescriptionGenerator />
      </Suspense>
    </div>
  );
}
