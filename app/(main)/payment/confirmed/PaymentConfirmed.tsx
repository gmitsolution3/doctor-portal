"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useGetPaymentDetail } from "@/hooks/payment/useGetPaymentDetail";
import { useEffect, useRef } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

export default function PaymentConfirmed() {
  const router = useRouter();
  const params = useSearchParams();
  const paymentID = params.get("paymentID") as string;
  const receiptRef = useRef<HTMLDivElement>(null);
  const hasDownloaded = useRef(false);

  const { data, isLoading } = useGetPaymentDetail({ paymentID });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(`1970-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const downloadReceiptAsPDF = async () => {
    if (!receiptRef.current || hasDownloaded.current) return;
    
    try {
      console.log("hello")
      hasDownloaded.current = true;
      const canvas = await html2canvas(receiptRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a5'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`receipt-${data?.trxID || 'payment'}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  useEffect(() => {
    if (data && !isLoading && !hasDownloaded.current) {
      const timer = setTimeout(() => {
        downloadReceiptAsPDF();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [data, isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading payment details...</p>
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
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Confirmed</h1>
          <p className="text-gray-600">Receipt will download automatically in a few seconds</p>
        </div>

        {/* Receipt - Hidden from view but will be captured for PDF */}
        <div ref={receiptRef} className="hidden">
          <div className="bg-white p-8 max-w-md mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-xl font-bold text-gray-900">Payment Receipt</h2>
              <p className="text-gray-500 text-sm">Transaction ID: {data.trxID}</p>
            </div>

            {/* Status Badge */}
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                {data.status}
              </span>
              <p className="text-gray-500 text-sm mt-1">Paid on {formatDate(data.createdAt)}</p>
            </div>

            {/* Patient Info */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Patient Information</h3>
              <div className="space-y-1 text-sm">
                <p><span className="text-gray-500">Name:</span> {data.appointmentId.patientName}</p>
                <p><span className="text-gray-500">Email:</span> {data.appointmentId.patientEmail}</p>
                <p><span className="text-gray-500">Phone:</span> {data.appointmentId.patientPhone}</p>
                <p><span className="text-gray-500">Gender:</span> {data.appointmentId.patientGender}</p>
                <p><span className="text-gray-500">Date of Birth:</span> {formatDate(data.appointmentId.patientDateOfBirth)}</p>
              </div>
            </div>

            {/* Appointment Details */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Appointment Details</h3>
              <div className="space-y-1 text-sm">
                <p><span className="text-gray-500">Date:</span> {formatDate(data.appointmentId.date)}</p>
                <p><span className="text-gray-500">Time:</span> {formatTime(data.appointmentId.startTime)} - {formatTime(data.appointmentId.endTime)}</p>
                <p><span className="text-gray-500">Type:</span> {data.appointmentId.type}</p>
                <p><span className="text-gray-500">Problem:</span> {data.appointmentId.patientProblem}</p>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="border-t pt-4">
              <h3 className="font-semibold text-gray-900 mb-2">Payment Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Consultation Fee</span>
                  <span>৳{data.amount}</span>
                </div>
                <div className="flex justify-between border-t pt-2 font-semibold">
                  <span>Total Amount</span>
                  <span>৳{data.amount}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t text-center text-xs text-gray-500">
              <p>Payment ID: {data.paymentID}</p>
              <p className="mt-1">Thank you for your payment. This is an auto-generated receipt.</p>
            </div>
          </div>
        </div>

        {/* Visible Receipt Preview */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Payment Summary</h2>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Transaction ID</span>
              <span className="font-medium">{data.trxID}</span>
            </div>
            
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Patient Name</span>
              <span className="font-medium">{data.appointmentId.patientName}</span>
            </div>
            
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Appointment Date</span>
              <span className="font-medium">{formatDate(data.appointmentId.date)}</span>
            </div>
            
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Appointment Time</span>
              <span className="font-medium">{formatTime(data.appointmentId.startTime)} - {formatTime(data.appointmentId.endTime)}</span>
            </div>
            
            <div className="flex justify-between py-2 border-t pt-4">
              <span className="text-gray-600">Amount Paid</span>
              <span className="text-lg font-bold text-green-600">৳{data.amount}</span>
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="text-center text-sm text-gray-500">
          <div className="flex items-center justify-center mb-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
            <span>Preparing receipt download...</span>
          </div>
          <p>If download doesn't start automatically, check your browser settings or <button onClick={downloadReceiptAsPDF}>click here</button></p>
        </div>
      </div>
    </div>
  );
}