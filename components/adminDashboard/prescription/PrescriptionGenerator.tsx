"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { jsPDF } from "jspdf";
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
  FileText,
  Mail,
  Stethoscope,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import useGetDoctorProfile from "./../../../hooks/adminDashboard/settings/useGetDoctorProfile";
import { sendPrescriptionPdfByEmail } from "@/lib/services/sendPdfByEmail";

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

const generatePrescriptionPDF = (
  data: PrescriptionFormData,
): Blob => {
  // Create PDF document (A4 size: 210x297mm, portrait orientation)
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // Set margins
  const marginLeft = 20;
  const marginRight = 20;
  const marginTop = 20;
  let yPos = marginTop;
  const pageWidth = 210;
  const pageHeight = 297;
  const contentWidth = pageWidth - marginLeft - marginRight;

  // Generate serial number
  const serialNumber = `RX-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  // Add watermark (subtle)
  doc.setFontSize(60);
  doc.setTextColor(240, 240, 240);
  doc.setFont("helvetica", "bold");
  doc.text("PRESCRIPTION", pageWidth / 2, pageHeight / 2, {
    align: "center",
    angle: 45,
  });
  doc.setTextColor(0, 0, 0); // Reset color

  // Header Section
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 102, 204); // Primary color
  doc.text("MEDICAL PRESCRIPTION", marginLeft, yPos);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 100, 100);
  doc.text("Valid Medical Document", marginLeft, yPos + 6);

  // Serial number on right
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text(`${serialNumber}`, pageWidth - marginRight, yPos, {
    align: "right",
  });

  // Add Rx symbol
  // doc.setFontSize(16);
  // doc.text("Rx", pageWidth - marginRight - 20, yPos - 2);

  yPos += 20;

  // Horizontal line
  doc.setDrawColor(0, 102, 204);
  doc.setLineWidth(0.5);
  doc.line(marginLeft, yPos, pageWidth - marginRight, yPos);
  yPos += 10;

  // Patient and Doctor Information in two columns
  const columnWidth = contentWidth / 2 - 10;

  // Patient Information Column
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text("PATIENT INFORMATION", marginLeft, yPos);
  yPos += 8;

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");

  // Patient details
  doc.text(`Name: ${data.patientName}`, marginLeft, yPos);
  yPos += 7;
  doc.text(`Age: ${data.patientAge} years`, marginLeft, yPos);
  yPos += 7;
  doc.text(`Gender: ${data.patientGender}`, marginLeft, yPos);
  yPos += 7;

  // Save Y position for second column
  const secondColumnY = yPos - 21; // Backtrack to align with header

  // Doctor Information Column
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(
    "DOCTOR INFORMATION",
    marginLeft + columnWidth + 20,
    secondColumnY - 10,
  );
  yPos = secondColumnY - 2;

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(
    `Doctor: ${data.doctorName}`,
    marginLeft + columnWidth + 20,
    yPos,
  );
  yPos += 7;
  doc.text(
    `Date: ${new Date(data.date).toLocaleDateString()}`,
    marginLeft + columnWidth + 20,
    yPos,
  );
  yPos += 7;

  if (data.followUpDate) {
    doc.text(
      `Follow-up: ${new Date(data.followUpDate).toLocaleDateString()}`,
      marginLeft + columnWidth + 20,
      yPos,
    );
    yPos += 7;
  }

  // Reset Y position to the bottom of the first column
  yPos = secondColumnY + 21;
  yPos += 10;

  // Diagnosis Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("DIAGNOSIS", marginLeft, yPos);
  yPos += 8;

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");

  // Diagnosis text with background
  doc.setFillColor(245, 245, 245);
  doc.roundedRect(marginLeft, yPos, contentWidth, 12, 2, 2, "F");
  doc.text(data.diagnosis, marginLeft + 5, yPos + 7, {
    maxWidth: contentWidth - 10,
  });
  yPos += 30;

  // Medications Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("MEDICATIONS", marginLeft, yPos);
  yPos += 10;

  data.medications.forEach((medication, index) => {
    // Check if we need a new page
    if (yPos > pageHeight - 50) {
      doc.addPage();
      yPos = marginTop;
    }

    // Medication card-like design
    doc.setDrawColor(211, 211, 211);
    doc.setLineWidth(1);
    doc.line(marginLeft, yPos, marginLeft + 3, yPos);
    doc.line(marginLeft, yPos, pageWidth - marginRight, yPos);
    yPos += 5;

    // Medication name and dosage
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text(
      `${index + 1}. ${medication.name}`,
      marginLeft + 8,
      yPos + 5,
    );

    // Dosage badge
    const dosageText = medication.dosage;
    const dosageWidth = doc.getTextWidth(dosageText) + 8;
    doc.setFillColor(230, 240, 255);
    doc.roundedRect(
      pageWidth - marginRight - dosageWidth,
      yPos - 2,
      dosageWidth,
      8,
      4,
      4,
      "F",
    );
    doc.setFontSize(10);
    doc.setTextColor(0, 102, 204);
    doc.text(
      dosageText,
      pageWidth - marginRight - dosageWidth / 2,
      yPos + 3,
      {
        align: "center",
      },
    );
    doc.setTextColor(0, 0, 0);

    yPos += 8;

    // Medication details
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Frequency: ${medication.frequency}`,
      marginLeft + 8,
      yPos + 5,
    );
    doc.text(
      `Duration: ${medication.duration}`,
      marginLeft + 8,
      yPos + 12,
    );

    if (medication.instructions) {
      doc.text(
        `Instructions: ${medication.instructions}`,
        marginLeft + 8,
        yPos + 19,
      );
      yPos += 10;
    }

    yPos += 25;
  });

  // Additional Notes (if exists)
  if (data.notes && data.notes.trim()) {
    // Check if we need a new page
    if (yPos > pageHeight - 40) {
      doc.addPage();
      yPos = marginTop;
    }

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("ADDITIONAL NOTES", marginLeft, yPos);
    yPos += 8;

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setFillColor(255, 253, 230);
    doc.setDrawColor(255, 204, 0);
    doc.setLineWidth(0.5);
    doc.roundedRect(marginLeft, yPos, contentWidth, 15, 2, 2, "FD");
    doc.text(data.notes, marginLeft + 5, yPos + 7, {
      maxWidth: contentWidth - 10,
    });
    yPos += 25;
  }

  // Footer Section with doctor signature and date
  // Add horizontal line
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.line(
    marginLeft,
    pageHeight - 40,
    pageWidth - marginRight,
    pageHeight - 40,
  );

  // Doctor signature on left
  doc.setFontSize(11);
  doc.setTextColor(100, 100, 100);
  doc.text("Prescribed by", marginLeft, pageHeight - 35);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text(data.doctorName, marginLeft, pageHeight - 25);

  if (data.doctorSignature) {
    doc.setFontSize(12);
    doc.setFont("times", "italic");
    doc.text(
      `Signature: ${data.doctorSignature}`,
      marginLeft,
      pageHeight - 15,
    );
  }

  // Date and footer text on right
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 100, 100);
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  doc.text(
    `Date: ${currentDate}`,
    pageWidth - marginRight,
    pageHeight - 35,
    {
      align: "right",
    },
  );

  doc.setFontSize(9);
  const footerText =
    "This prescription is valid for 30 days from the date of issue. Keep out of reach of children.";
  doc.text(footerText, pageWidth - marginRight, pageHeight - 25, {
    align: "right",
    maxWidth: columnWidth,
  });

  // Add page number if multi-page
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `Page ${i} of ${pageCount}`,
      pageWidth / 2,
      pageHeight - 10,
      {
        align: "center",
      },
    );
  }

  // Generate filename and save
  const fileName = `Prescription_${data.patientName.replace(/\s+/g, "_")}_${serialNumber}_${new Date().toISOString().slice(0, 10)}.pdf`;

  // Save the PDF
  doc.save(fileName);

  // Return the pdf blob
  return doc.output("blob");
};

// Email PDF Function
const emailPrescription = async (
  data: PrescriptionFormData,
  email: string,
) => {
  const pdfBlob = generatePrescriptionPDF(data);

  sendPrescriptionPdfByEmail(pdfBlob, { email });
};

export default function PrescriptionGenerator() {
  const [activeTab, setActiveTab] = useState<"create" | "preview">(
    "create",
  );
  const [prescriptionHistory, setPrescriptionHistory] = useState<
    PrescriptionFormData[]
  >([]);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const { data, isLoading } = useGetDoctorProfile();

  const doctorInformation = data?.[0];

  const searchParams = useSearchParams();

  const name = searchParams.get("name");
  const age = searchParams.get("age");
  const gender = searchParams.get("gender");
  const diagnosis = searchParams.get("diagnosis");
  const email = searchParams.get("email");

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
      doctorName: doctorInformation?.name,
      doctorSignature: "",
      date: new Date().toISOString().split("T")[0],
      followUpDate: "",
    },
  });

  useEffect(() => {
    // Set form values from URL params if they exist
    if (name || age || gender || diagnosis || !isLoading) {
      const updates: Partial<PrescriptionFormData> = {};

      if (name) updates.patientName = name;
      if (age) updates.patientAge = age;
      if (gender) updates.patientGender = gender;
      if (diagnosis) updates.diagnosis = diagnosis;

      if (doctorInformation)
        updates.doctorName = doctorInformation?.name;

      form.reset({
        ...form.getValues(),
        ...updates,
      });
    }
  }, [name, age, gender, diagnosis, form, doctorInformation]);

  const onSubmit = (data: PrescriptionFormData) => {
    const prescriptionWithId = {
      ...data,
      id: crypto.randomUUID(),
      serial: crypto.randomUUID().slice(0, 8).toUpperCase(),
    };
    setPrescriptionHistory([
      ...prescriptionHistory,
      prescriptionWithId,
    ]);
    setActiveTab("preview");
  };

  const handleDownloadPDF = () => {
    setIsGeneratingPDF(true);
    try {
      const data = form.getValues();
      generatePrescriptionPDF(data);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleEmailPrescription = () => {
    const data = form.getValues();
    emailPrescription(data, email as string);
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

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Pill className="h-5 w-5 sm:h-6 sm:w-6" />
              Prescription Generator
            </CardTitle>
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
                Preview & Export
              </TabsTrigger>
            </TabsList>

            <TabsContent value="create" className="space-y-6">
              <PrescriptionForm form={form} onSubmit={onSubmit} />
            </TabsContent>

            <TabsContent value="preview">
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">
                    Export Options
                  </h3>
                  <p className="text-sm text-blue-700">
                    Generate a professional PDF that matches the
                    preview exactly
                  </p>
                </div>

                <div ref={previewRef} className="overflow-x-auto">
                  <PrescriptionPreview data={form.watch()} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <Button
                    onClick={handleDownloadPDF}
                    disabled={isGeneratingPDF}
                    className="gap-2 h-auto py-3 bg-blue-600 hover:bg-blue-700"
                  >
                    <Download className="h-4 w-4" />
                    <div className="text-left">
                      <div className="font-semibold">
                        {isGeneratingPDF
                          ? "Generating..."
                          : "Download PDF"}
                      </div>
                      <div className="text-xs font-normal opacity-90">
                        Professional format
                      </div>
                    </div>
                  </Button>

                  <Button
                    onClick={handleEmailPrescription}
                    variant="outline"
                    className="gap-2 h-auto py-3 text-paragraph-primary"
                  >
                    <Mail className="h-4 w-4" />
                    <div className="text-left">
                      <div className="font-semibold">Email</div>
                      <div className="text-xs font-normal opacity-90">
                        Send to patient
                      </div>
                    </div>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setActiveTab("create")}
                    className="gap-2 h-auto py-3 text-paragraph-primary"
                  >
                    <Plus className="h-4 w-4" />
                    <div className="text-left">
                      <div className="font-semibold">New</div>
                      <div className="text-xs font-normal opacity-90">
                        Create another
                      </div>
                    </div>
                  </Button>
                </div>

                <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-100">
                  <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    PDF Features:
                  </h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>
                      • Exact match to preview layout and styling
                    </li>
                    <li>
                      • Professional medical prescription format
                    </li>
                    <li>• Serial number for tracking</li>
                    <li>• Watermark for authenticity</li>
                    <li>• Auto-generated filename</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {prescriptionHistory.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle className="text-xl sm:text-2xl">
                Recent Prescriptions
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (prescriptionHistory.length > 0) {
                    generatePrescriptionPDF(
                      prescriptionHistory[
                        prescriptionHistory.length - 1
                      ],
                    );
                  }
                }}
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                Download Last
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {prescriptionHistory
                .slice(-5)
                .reverse()
                .map((prescription: any, index) => (
                  <Card
                    key={index}
                    className="p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <User className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">
                              {prescription.patientName}
                            </h4>
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                              Serial:{" "}
                              {prescription.serial ||
                                "RX-" +
                                  prescription.id
                                    ?.slice(0, 8)
                                    .toUpperCase()}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-1">
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                              Age: {prescription.patientAge}
                            </span>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded capitalize">
                              {prescription.patientGender}
                            </span>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {prescription.date}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2 line-clamp-1">
                            Diagnosis: {prescription.diagnosis}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            form.reset(prescription);
                            setActiveTab("create");
                          }}
                          className="gap-1"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reuse
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            generatePrescriptionPDF(prescription)
                          }
                          className="gap-1"
                        >
                          <Download className="h-3 w-3" />
                          PDF
                        </Button>
                      </div>
                    </div>
                    {prescription.medications.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                          <Pill className="h-3 w-3 text-primary" />
                          <p className="text-sm font-medium">
                            Medications (
                            {prescription.medications.length})
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {prescription.medications
                            .slice(0, 2)
                            .map((med: any, i: number) => (
                              <span
                                key={i}
                                className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
                              >
                                {med.name} - {med.dosage}
                              </span>
                            ))}
                          {prescription.medications.length > 2 && (
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                              +{prescription.medications.length - 2}{" "}
                              more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
