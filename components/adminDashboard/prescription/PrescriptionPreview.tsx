"use client";

import { PrescriptionFormData } from "./PrescriptionGenerator";
import { Card, CardContent } from "@/components/ui/card";
import { Pill, User, Calendar, Stethoscope } from "lucide-react";

interface PrescriptionPreviewProps {
  data: PrescriptionFormData;
}

export default function PrescriptionPreview({
  data,
}: PrescriptionPreviewProps) {
  return (
    <Card className="border-2 border-primary/20 print:border-none print:shadow-none">
      <CardContent className="p-8 print:p-6">
        {/* Header */}
        <div className="border-b-2 border-primary pb-4 mb-6 print:border-b print:pb-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary print:text-2xl">
                MEDICAL PRESCRIPTION
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Valid Medical Document
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 justify-end">
                <Pill className="h-8 w-8 text-primary" />
                <span className="text-lg font-semibold">Rx</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Serial:{" "}
                {crypto.randomUUID().slice(0, 8).toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Patient Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">
                Patient Information
              </h3>
            </div>
            <div className="space-y-2 pl-8">
              <div className="flex justify-between max-w-xs">
                <span className="font-medium">Name:</span>
                <span>{data.patientName}</span>
              </div>
              <div className="flex justify-between max-w-xs">
                <span className="font-medium">Age:</span>
                <span>{data.patientAge} years</span>
              </div>
              <div className="flex justify-between max-w-xs">
                <span className="font-medium">Gender:</span>
                <span className="capitalize">
                  {data.patientGender}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Stethoscope className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">
                Doctor Information
              </h3>
            </div>
            <div className="space-y-2 pl-8">
              <div className="flex justify-between max-w-xs">
                <span className="font-medium">Doctor:</span>
                <span>{data.doctorName}</span>
              </div>
              <div className="flex justify-between max-w-xs">
                <span className="font-medium">Date:</span>
                <span>
                  {new Date(data.date).toLocaleDateString()}
                </span>
              </div>
              {data.followUpDate && (
                <div className="flex justify-between max-w-xs">
                  <span className="font-medium">Follow-up:</span>
                  <span>
                    {new Date(data.followUpDate).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Diagnosis */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Diagnosis</h3>
          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-gray-700">{data.diagnosis}</p>
          </div>
        </div>

        {/* Medications */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Medications</h3>
          <div className="space-y-4">
            {data.medications.map((medication, index) => (
              <div
                key={index}
                className="border-l-4 border-primary pl-4 py-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h4 className="font-bold text-lg">
                    {medication.name}
                  </h4>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {medication.dosage}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">Frequency:</span>{" "}
                    {medication.frequency}
                  </div>
                  <div>
                    <span className="font-medium">Duration:</span>{" "}
                    {medication.duration}
                  </div>
                  {medication.instructions && (
                    <div>
                      <span className="font-medium">
                        Instructions:
                      </span>{" "}
                      {medication.instructions}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        {data.notes && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-3">
              Additional Notes
            </h3>
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <p className="text-gray-700">{data.notes}</p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="border-t pt-6 mt-8 print:border-t print:pt-4">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-muted-foreground mb-1">
                Prescribed by
              </div>
              <div className="font-bold text-lg">
                {data.doctorName}
              </div>
              {data.doctorSignature && (
                <div className="mt-4 pt-4 border-t">
                  <div className="text-sm text-muted-foreground mb-1">
                    Signature
                  </div>
                  <div className="font-signature text-2xl">
                    {data.doctorSignature}
                  </div>
                </div>
              )}
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 justify-end mb-2">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
              <div className="text-xs text-muted-foreground max-w-xs">
                This prescription is valid for 30 days from the date
                of issue. Keep out of reach of children.
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
