"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useGetPaymentDetail } from "@/hooks/payment/useGetPaymentDetail";
import { useEffect, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import { Button } from "@/components/ui/button";
import { sendPdfByEmail } from "@/lib/services/sendPdfByEmail";

export default function PaymentConfirmed() {
  const router = useRouter();
  const params = useSearchParams();
  const paymentID = params.get("paymentID") as string;
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);
  const downloadAttempted = useRef(false);

  const { data, isLoading } = useGetPaymentDetail({ paymentID });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(`1970-01-01T${timeString}`).toLocaleTimeString(
      "en-US",
      {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      },
    );
  };

  const generatePDF = async () => {
    if (
      !data ||
      isDownloading ||
      downloadComplete ||
      downloadAttempted.current
    )
      return;

    try {
      setIsDownloading(true);
      downloadAttempted.current = true;

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a5",
        compress: true,
      });

      // Margins
      const marginLeft = 15;
      const marginRight = 15;
      const pageWidth = pdf.internal.pageSize.getWidth();
      const contentWidth = pageWidth - marginLeft - marginRight;

      // Colors
      const primaryColor: [number, number, number] = [0, 89, 84]; // Professional blue
      const secondaryColor: [number, number, number] = [52, 152, 219]; // Light blue
      const successColor: [number, number, number] = [46, 204, 113]; // Green
      const darkColor: [number, number, number] = [44, 62, 80]; // Dark gray/blue
      const lightColor: [number, number, number] = [236, 240, 241]; // Light gray
      const textColor: [number, number, number] = [52, 73, 94]; // Dark text

      // Set initial y position
      let yPos = 15;

      // Professional Header with colored bar
      pdf.setFillColor(...primaryColor);
      pdf.rect(0, 0, pageWidth, 25, "F");

      pdf.setFontSize(22);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(255, 255, 255);
      pdf.text("PAYMENT RECEIPT", pageWidth / 2, 18, {
        align: "center",
      });

      pdf.setFontSize(9);
      pdf.setFont("helvetica", "normal");
      pdf.text("Official Transaction Document", pageWidth / 2, 23, {
        align: "center",
      });

      // Reset color and position
      pdf.setTextColor(...textColor);
      yPos = 35;

      // Transaction ID & Status in a box
      pdf.setDrawColor(...lightColor);
      pdf.setFillColor(255, 255, 255);
      pdf.setLineWidth(0.2);
      pdf.roundedRect(marginLeft, yPos, contentWidth, 18, 2, 2, "FD");

      pdf.setFontSize(10);
      pdf.setFont("helvetica", "bold");
      pdf.text("Transaction ID:", marginLeft + 5, yPos + 8);
      pdf.setFont("helvetica", "normal");
      pdf.text(data.trxID, marginLeft + 40, yPos + 8);

      pdf.setFont("helvetica", "bold");
      pdf.text("Status:", pageWidth - marginRight - 50, yPos + 8);
      pdf.setTextColor(...successColor);
      pdf.setFont("helvetica", "bold");
      pdf.text(
        data.status.toUpperCase(),
        pageWidth - marginRight - 25,
        yPos + 8,
      );

      pdf.setTextColor(...textColor);
      pdf.setFont("helvetica", "normal");
      pdf.text(
        `Paid on: ${formatDate(data.createdAt)}`,
        marginLeft + 5,
        yPos + 14,
      );

      yPos += 25;

      // Two-column layout for patient and appointment info
      const columnWidth = contentWidth / 2 - 5;

      // Patient Information Box
      pdf.setFontSize(11);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...darkColor);
      pdf.text("PATIENT INFORMATION", marginLeft, yPos);

      pdf.setDrawColor(...lightColor);
      pdf.line(marginLeft, yPos + 1, marginLeft + 30, yPos + 1);

      yPos += 8;

      pdf.setFontSize(9);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(...textColor);

      const patientDetails = [
        { label: "Name", value: data.appointmentId.patientName },
        { label: "Email", value: data.appointmentId.patientEmail },
        { label: "Phone", value: data.appointmentId.patientPhone },
        { label: "Gender", value: data.appointmentId.patientGender },
        {
          label: "Date of Birth",
          value: formatDate(data.appointmentId.patientDateOfBirth),
        },
      ];

      patientDetails.forEach((detail) => {
        pdf.setFont("helvetica", "bold");
        pdf.text(`${detail.label}:`, marginLeft, yPos);
        pdf.setFont("helvetica", "normal");
        const valueLines = pdf.splitTextToSize(
          detail.value,
          columnWidth - 20,
        );
        pdf.text(valueLines, marginLeft + 25, yPos);
        yPos += valueLines.length * 4 + 2;
      });

      // Reset for second column
      yPos = 60;
      const secondColX = marginLeft + columnWidth + 10;

      // Appointment Details Box
      pdf.setFontSize(11);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...darkColor);
      pdf.text("APPOINTMENT DETAILS", secondColX, yPos);

      pdf.setDrawColor(...lightColor);
      pdf.line(secondColX, yPos + 1, secondColX + 35, yPos + 1);

      yPos += 8;

      pdf.setFontSize(9);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(...textColor);

      const appointmentDetails = [
        { label: "Date", value: formatDate(data.appointmentId.date) },
        {
          label: "Time",
          value: `${formatTime(data.appointmentId.startTime)} - ${formatTime(data.appointmentId.endTime)}`,
        },
        { label: "Type", value: data.appointmentId.type },
      ];

      appointmentDetails.forEach((detail) => {
        pdf.setFont("helvetica", "bold");
        pdf.text(`${detail.label}:`, secondColX, yPos);
        pdf.setFont("helvetica", "normal");
        pdf.text(detail.value, secondColX + 15, yPos);
        yPos += 6;
      });

      // Problem/Notes section
      yPos += 2;
      pdf.setFont("helvetica", "bold");
      pdf.text("Notes:", secondColX, yPos);
      yPos += 4;

      const problemText = data.appointmentId.patientProblem;
      const splitProblem = pdf.splitTextToSize(
        problemText,
        columnWidth - 5,
      );
      pdf.setFont("helvetica", "normal");
      pdf.text(splitProblem, secondColX, yPos);

      // Get the maximum y position from both columns
      const patientColEnd = 60 + patientDetails.length * 6 + 10;
      const appointmentColEnd = yPos + splitProblem.length * 4 + 10;
      yPos = Math.max(patientColEnd, appointmentColEnd) + 10;

      // Payment Summary with professional table
      pdf.setFontSize(12);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...darkColor);
      pdf.text("PAYMENT SUMMARY", marginLeft, yPos);

      pdf.setDrawColor(...lightColor);
      pdf.line(marginLeft, yPos + 1, marginLeft + 40, yPos + 1);

      yPos += 10;

      // Table header
      pdf.setFillColor(...lightColor);
      pdf.roundedRect(marginLeft, yPos, contentWidth, 8, 1, 1, "F");

      pdf.setFontSize(9);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...darkColor);
      pdf.text("Description", marginLeft + 5, yPos + 5.5);
      pdf.text("Amount", pageWidth - marginRight - 5, yPos + 5.5, {
        align: "right",
      });

      yPos += 9;

      // Table row
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(...textColor);
      pdf.text("Consultation Fee", marginLeft + 5, yPos + 5.5);
      pdf.text(
        `${data.amount}`,
        pageWidth - marginRight - 5,
        yPos + 5.5,
        { align: "right" },
      );

      yPos += 10;

      // Total row with emphasis
      pdf.setDrawColor(...successColor);
      pdf.setLineWidth(0.5);
      pdf.line(marginLeft, yPos, pageWidth - marginRight, yPos);

      yPos += 5;

      pdf.setFontSize(11);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...darkColor);
      pdf.text("TOTAL AMOUNT", marginLeft + 5, yPos + 5.5);

      pdf.setTextColor(...successColor);
      pdf.setFontSize(12);
      pdf.text(
        `${data.amount}`,
        pageWidth - marginRight - 5,
        yPos + 5.5,
        { align: "right" },
      );

      // Footer with company info
      yPos += 25;
      pdf.setDrawColor(...lightColor);
      pdf.setLineWidth(0.2);
      pdf.line(marginLeft, yPos, pageWidth - marginRight, yPos);

      yPos += 8;

      pdf.setFontSize(8);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(150, 150, 150);

      const footerLines = [
        `Payment ID: ${data.paymentID} | Transaction Ref: ${data.trxID}`,
        "Thank you for your payment. This is an auto-generated receipt.",
        "For any queries, please contact support@healthcareclinic.com",
        `Document generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
      ];

      footerLines.forEach((line, index) => {
        pdf.text(line, pageWidth / 2, yPos + index * 3.5, {
          align: "center",
        });
      });

      // Page number
      pdf.setFontSize(7);
      pdf.text(
        "Page 1 of 1",
        pageWidth / 2,
        pdf.internal.pageSize.getHeight() - 10,
        { align: "center" },
      );

      // Save PDF with professional filename
      const pdfBlob = pdf.output("blob");

      await sendPdfByEmail(pdfBlob, data);

      const timestamp = new Date().toISOString().split("T")[0];
      pdf.save(`Receipt_${data.trxID}_${timestamp}.pdf`);

      setDownloadComplete(true);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert(
        "Could not generate PDF automatically. Please try again or contact support.",
      );
    } finally {
      setIsDownloading(false);
    }
  };

  useEffect(() => {
    if (
      data &&
      !isLoading &&
      !downloadComplete &&
      !isDownloading &&
      !downloadAttempted.current
    ) {
      const timer = setTimeout(() => {
        generatePDF();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [data, isLoading, downloadComplete, isDownloading]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">
            Loading payment details...
          </p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Payment not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Confirmation Message */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Payment Confirmed
          </h1>
          <p className="text-gray-600">
            {isDownloading
              ? "Generating receipt..."
              : downloadComplete
                ? "Receipt downloaded successfully!"
                : "Receipt will download automatically in a few seconds"}
          </p>
        </div>

        {/* Visible Receipt Preview */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Payment Summary
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Transaction ID</span>
              <span className="font-medium">{data.trxID}</span>
            </div>

            <div className="flex justify-between py-2">
              <span className="text-gray-600">Patient Name</span>
              <span className="font-medium">
                {data.appointmentId.patientName}
              </span>
            </div>

            <div className="flex justify-between py-2">
              <span className="text-gray-600">Email</span>
              <span className="font-medium">
                {data.appointmentId.patientEmail}
              </span>
            </div>

            <div className="flex justify-between py-2">
              <span className="text-gray-600">Appointment Date</span>
              <span className="font-medium">
                {formatDate(data.appointmentId.date)}
              </span>
            </div>

            <div className="flex justify-between py-2">
              <span className="text-gray-600">Appointment Time</span>
              <span className="font-medium">
                {formatTime(data.appointmentId.startTime)} -{" "}
                {formatTime(data.appointmentId.endTime)}
              </span>
            </div>

            <div className="flex justify-between py-2">
              <span className="text-gray-600">Appointment Type</span>
              <span className="font-medium">
                {data.appointmentId.type}
              </span>
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between py-2">
                <span className="text-gray-600">
                  Consultation Fee
                </span>
                <span>৳{data.amount}</span>
              </div>
              <div className="flex justify-between py-2 border-t pt-4">
                <span className="text-gray-600">Amount Paid</span>
                <span className="text-lg font-bold text-green-600">
                  ৳{data.amount}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="text-center text-sm text-gray-500">
          {!downloadComplete && (
            <div className="flex items-center justify-center mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
              <span>
                {isDownloading
                  ? "Generating PDF..."
                  : `Download will start in ${isLoading ? "..." : "a few seconds"}`}
              </span>
            </div>
          )}

          {downloadComplete ? (
            <div>
              <div className="flex items-center justify-center mb-2 text-green-600">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Receipt downloaded successfully!</span>
              </div>

              <Button
                onClick={() => router.push("/")}
                className="mt-5"
              >
                Back To Home
              </Button>
            </div>
          ) : (
            <p className="text-xs">
              If download doesn't start, please enable pop-ups or
              <button
                onClick={generatePDF}
                className="ml-1 text-blue-600 hover:text-blue-800 underline"
              >
                click here to download manually
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
