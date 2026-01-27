"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import PrescriptionForm from "./PrescriptionForm";
import PrescriptionPreview from "./PrescriptionPreview";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Plus,
  Printer,
  Download,
  Save,
  RotateCcw,
  Pill,
  User,
  Calendar,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useGetSession } from "./../../../hooks/auth/useGetSession";

const prescriptionSchema = z.object({
  patientName: z.string().min(1, "Patient name is required"),
  patientAge: z.string().min(1, "Age is required"),
  patientGender: z.string().min(1, "Gender is required"),
  diagnosis: z.string().min(1, "Diagnosis is required"),
  notes: z.string().optional(),
  medications: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1, "Medication name is required"),
      dosage: z.string().min(1, "Dosage is required"),
      frequency: z.string().min(1, "Frequency is required"),
      duration: z.string().min(1, "Duration is required"),
      instructions: z.string().optional(),
    }),
  ),
  doctorName: z.string().min(1, "Doctor name is required"),
  doctorSignature: z.string().optional(),
  date: z.string().min(1, "Date is required"),
  followUpDate: z.string().optional(),
});

export type PrescriptionFormData = z.infer<typeof prescriptionSchema>;

export default function PrescriptionGenerator() {
  const [activeTab, setActiveTab] = useState<"create" | "preview">(
    "create",
  );
  const [prescriptionHistory, setPrescriptionHistory] = useState<
    PrescriptionFormData[]
  >([]);
  const previewRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const { session } = useGetSession();

  const name = searchParams.get("name");
  const age = searchParams.get("age");
  const gender = searchParams.get("gender");
  const diagnosis = searchParams.get("diagnosis");

  const form = useForm<PrescriptionFormData>({
    resolver: zodResolver(prescriptionSchema),
    defaultValues: {
      patientName: "",
      patientAge: "",
      patientGender: "",
      diagnosis: "",
      notes: "",
      medications: [
        {
          id: crypto.randomUUID(),
          name: "",
          dosage: "",
          frequency: "",
          duration: "",
          instructions: "",
        },
      ],
      doctorName: "",
      doctorSignature: "",
      date: new Date().toISOString().split("T")[0],
      followUpDate: "",
    },
  });

  useEffect(() => {
    // Set form values from URL params if they exist
    if (name || age || gender || diagnosis) {
      const updates: Partial<PrescriptionFormData> = {};

      if (name) updates.patientName = name;
      if (age) updates.patientAge = age;
      if (gender) updates.patientGender = gender;
      if (diagnosis) updates.diagnosis = diagnosis;

      if (session) updates.doctorName = session?.name;

      form.reset({
        ...form.getValues(),
        ...updates,
      });
    }
  }, [name, age, gender, diagnosis, form, session]);

  const onSubmit = (data: PrescriptionFormData) => {
    setPrescriptionHistory([...prescriptionHistory, data]);
    setActiveTab("preview");
    console.log("Prescription saved:", data);
  };

  const handlePrint = () => {
    if (previewRef.current) {
      const printContent = previewRef.current.innerHTML;
      const originalContent = document.body.innerHTML;

      document.body.innerHTML = printContent;
      window.print();
      document.body.innerHTML = originalContent;
      window.location.reload();
    }
  };

  const handleSaveTemplate = () => {
    const data = form.getValues();
    localStorage.setItem(
      "lastPrescriptionTemplate",
      JSON.stringify(data),
    );
    alert("Template saved successfully!");
  };

  const handleLoadTemplate = () => {
    const saved = localStorage.getItem("lastPrescriptionTemplate");
    if (saved) {
      form.reset(JSON.parse(saved));
    }
  };

  const handleReset = () => {
    form.reset({
      patientName: "",
      patientAge: "",
      patientGender: "",
      diagnosis: "",
      notes: "",
      medications: [
        {
          id: crypto.randomUUID(),
          name: "",
          dosage: "",
          frequency: "",
          duration: "",
          instructions: "",
        },
      ],
      doctorName: "Dr. John Smith",
      doctorSignature: "",
      date: new Date().toISOString().split("T")[0],
      followUpDate: "",
    });
  };

  const stats = [
    {
      title: "Total Prescriptions",
      value: prescriptionHistory.length.toString(),
      icon: <Pill className="h-4 w-4" />,
      color: "bg-blue-500",
    },
    {
      title: "Today's Prescriptions",
      value: prescriptionHistory
        .filter(
          (p) => p.date === new Date().toISOString().split("T")[0],
        )
        .length.toString(),
      icon: <Calendar className="h-4 w-4" />,
      color: "bg-green-500",
    },
  ];

  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`p-2 rounded-full ${stat.color}`}>
                {stat.icon}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Pill className="h-5 w-5 sm:h-6 sm:w-6" />
              Prescription Generator
            </CardTitle>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <Button
                variant="outline"
                onClick={handleLoadTemplate}
                className="gap-2 text-paragraph-primary w-full sm:w-auto"
                size="sm"
              >
                <RotateCcw className="h-4 w-4" />
                Load Template
              </Button>
              <Button
                variant="outline"
                onClick={handleSaveTemplate}
                className="gap-2 text-paragraph-primary w-full sm:w-auto"
                size="sm"
              >
                <Save className="h-4 w-4" />
                Save Template
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs
            value={activeTab}
            onValueChange={(v: any) => setActiveTab(v)}
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="create">
                Create Prescription
              </TabsTrigger>
              <TabsTrigger value="preview">
                Preview & Print
              </TabsTrigger>
            </TabsList>

            <TabsContent value="create" className="space-y-6">
              <PrescriptionForm form={form} onSubmit={onSubmit} />
            </TabsContent>

            <TabsContent value="preview">
              <div className="space-y-4">
                <div ref={previewRef} className="overflow-x-auto">
                  <PrescriptionPreview data={form.watch()} />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    onClick={handlePrint}
                    className="gap-2 w-full sm:w-auto"
                  >
                    <Printer className="h-4 w-4" />
                    Print Prescription
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab("create")}
                    className="gap-2 w-full sm:w-auto"
                  >
                    <Plus className="h-4 w-4" />
                    Create Another
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2 w-full sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {prescriptionHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl sm:text-2xl">
              Recent Prescriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {prescriptionHistory
                .slice(-5)
                .map((prescription, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex items-center gap-4">
                        <User className="h-8 w-8 text-primary" />
                        <div>
                          <h4 className="font-semibold">
                            {prescription.patientName}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {prescription.diagnosis}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          form.reset(prescription);
                          setActiveTab("create");
                        }}
                        className="w-full sm:w-auto"
                      >
                        Reuse
                      </Button>
                    </div>
                  </Card>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
