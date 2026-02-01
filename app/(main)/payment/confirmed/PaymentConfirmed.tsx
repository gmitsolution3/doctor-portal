"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircle,
  Download,
  Home,
  Printer,
  Mail,
  Share2,
  Clock,
  CreditCard,
  User,
  Calendar,
} from "lucide-react";
import Link from "next/link";

export default function PaymentConfirmed() {
  const router = useRouter();
  const params = useSearchParams();
  const [paymentDetails, setPaymentDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState(10);
  const receiptRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  // Mock payment details - in real app, fetch from API
  useEffect(() => {
    const fetchPaymentDetails = async () => {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const mockData = {
          transactionId:
            params.get("transactionId") ||
            "TXN-" +
              Math.random().toString(36).substr(2, 9).toUpperCase(),
          amount: "৳ 1,500.00",
          date: new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          paymentMethod: "bKash",
          customerName: "John Doe",
          customerEmail: "john.doe@example.com",
          customerPhone: "+880 1XXX-XXXXXX",
          invoiceNumber:
            "INV-" + Math.floor(100000 + Math.random() * 900000),
          status: "Completed",
          items: [
            {
              name: "Premium Subscription",
              quantity: 1,
              price: "৳ 1,200.00",
            },
            { name: "Service Fee", quantity: 1, price: "৳ 300.00" },
          ],
          subtotal: "৳ 1,500.00",
          tax: "৳ 0.00",
          total: "৳ 1,500.00",
        };

        setPaymentDetails(mockData);
        
        // Trigger auto PDF download after 3 seconds (let content render first)
        setTimeout(async () => {
          await autoDownloadPDF();
        }, 3000);
        
      } catch (error) {
        console.error("Error fetching payment details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentDetails();
  }, [params]);

  const autoDownloadPDF = async () => {
    if (!receiptRef.current || !paymentDetails) return;
    
    try {
      setDownloading(true);
      setPdfError(null);
      
      // Dynamically import the required libraries
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;
      
      // Create a simplified copy of the receipt for PDF generation
      const receiptElement = receiptRef.current;
      const clone = receiptElement.cloneNode(true) as HTMLElement;
      
      // Remove problematic CSS classes
      clone.classList.remove("bg-gradient-to-br", "from-green-50", "to-blue-50");
      clone.classList.add("bg-white");
      
      // Remove any gradient backgrounds from children
      const elementsWithGradients = clone.querySelectorAll('[class*="gradient"], [class*="from-"], [class*="to-"]');
      elementsWithGradients.forEach(el => {
        el.classList.remove("bg-gradient-to-br", "from-green-50", "to-blue-50");
        el.classList.add("bg-white");
      });
      
      // Set position for PDF generation
      clone.style.position = 'fixed';
      clone.style.left = '-9999px';
      clone.style.top = '0';
      clone.style.width = '800px';
      clone.style.backgroundColor = '#ffffff';
      document.body.appendChild(clone);
      
      const canvas = await html2canvas(clone, {
        scale: 1.5,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        removeContainer: true,
        allowTaint: true,
        foreignObjectRendering: true,
        onclone: function(clonedDoc) {
          // Ensure all backgrounds are white in the cloned document
          const allElements = clonedDoc.querySelectorAll('*');
          allElements.forEach(el => {
            if (el instanceof HTMLElement) {
              el.style.background = '#ffffff';
              el.style.backgroundColor = '#ffffff';
              el.style.backgroundImage = 'none';
            }
          });
        }
      });
      
      // Clean up
      document.body.removeChild(clone);
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      // Calculate dimensions
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 5;
      
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      
      // Add metadata
      pdf.setProperties({
        title: `Payment Receipt - ${paymentDetails.transactionId}`,
        subject: 'Payment Confirmation Receipt',
        author: 'Payment System',
        keywords: 'receipt, payment, invoice',
        creator: 'Payment System'
      });
      
      // Add footer
      pdf.setFontSize(8);
      pdf.setTextColor(100, 100, 100);
      pdf.text("Payment Confirmation Receipt", pdfWidth / 2, pdfHeight - 20, { align: "center" });
      pdf.text(`Transaction ID: ${paymentDetails.transactionId}`, pdfWidth / 2, pdfHeight - 15, { align: "center" });
      pdf.text(`Date: ${new Date().toLocaleDateString()}`, pdfWidth / 2, pdfHeight - 10, { align: "center" });
      
      pdf.save(`payment-receipt-${paymentDetails.transactionId}.pdf`);
      
    } catch (error: any) {
      console.error("Error generating PDF:", error);
      setPdfError("Failed to generate PDF. You can still print the receipt.");
      
      // Fallback: Provide text-based receipt download
      setTimeout(() => {
        downloadTextReceipt();
      }, 500);
      
    } finally {
      setDownloading(false);
    }
  };

  const downloadTextReceipt = () => {
    if (!paymentDetails) return;
    
    const receiptText = `
PAYMENT CONFIRMATION RECEIPT
===============================

Transaction ID: ${paymentDetails.transactionId}
Invoice #: ${paymentDetails.invoiceNumber}
Date: ${paymentDetails.date}
Status: ${paymentDetails.status}

PAYMENT DETAILS
---------------
Total Amount: ${paymentDetails.total}
Payment Method: ${paymentDetails.paymentMethod}
Customer: ${paymentDetails.customerName}
Email: ${paymentDetails.customerEmail}
Phone: ${paymentDetails.customerPhone}

ITEMS
-----
${paymentDetails.items.map((item: any) => 
  `${item.name} x${item.quantity}: ${item.price}`
).join('\n')}

SUMMARY
-------
Subtotal: ${paymentDetails.subtotal}
Tax: ${paymentDetails.tax}
Total: ${paymentDetails.total}

Thank you for your payment!

Generated on: ${new Date().toLocaleString()}
    `;
    
    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payment-receipt-${paymentDetails.transactionId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPDF = async () => {
    await autoDownloadPDF();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Payment Confirmation",
          text: `Payment of ${paymentDetails?.amount} confirmed successfully!`,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const handleEmailReceipt = () => {
    // Implement email receipt functionality
    alert("Receipt email will be sent shortly!");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">
            Loading payment confirmation...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      {downloading && (
        <div className="fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Downloading PDF...
          </div>
        </div>
      )}
      
      {pdfError && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          <div className="flex items-center">
            <span className="mr-2">⚠️</span>
            {pdfError}
          </div>
        </div>
      )}
      
      <div className="max-w-4xl mx-auto">
        {/* This div will be used for PDF generation */}
        <div ref={receiptRef} className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 sm:p-10">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                Payment Confirmed!
              </h1>

              <p className="text-gray-600 mb-2">
                Thank you for your payment. Your transaction has been
                completed successfully.
              </p>

              <div className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full mb-8">
                <Clock className="inline-block h-4 w-4 mr-1" />
                Receipt will be sent to your email
              </div>

              {/* Payment Summary */}
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-500">
                      Total Amount
                    </p>
                    <p className="text-4xl font-bold text-gray-900">
                      {paymentDetails?.amount}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      Transaction ID
                    </p>
                    <p className="text-lg font-mono font-semibold text-gray-900">
                      {paymentDetails?.transactionId}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-white rounded-lg">
                    <CreditCard className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">
                      Payment Method
                    </p>
                    <p className="font-semibold">
                      {paymentDetails?.paymentMethod}
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-lg">
                    <User className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Customer</p>
                    <p className="font-semibold">
                      {paymentDetails?.customerName}
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-lg">
                    <Calendar className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">
                      Date & Time
                    </p>
                    <p className="font-semibold text-sm">
                      {paymentDetails?.date}
                    </p>
                  </div>
                </div>
              </div>

              {/* Invoice Details */}
              <div className="border rounded-xl overflow-hidden mb-8">
                <div className="bg-gray-900 text-white p-4">
                  <h2 className="text-xl font-bold">
                    Invoice Details
                  </h2>
                  <p className="text-gray-300 text-sm">
                    Invoice #{paymentDetails?.invoiceNumber}
                  </p>
                </div>

                <div className="p-6">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 text-gray-600 font-semibold">
                          Description
                        </th>
                        <th className="text-right py-3 text-gray-600 font-semibold">
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {paymentDetails?.items.map(
                        (item: any, index: number) => (
                          <tr key={index} className="border-b">
                            <td className="py-4">
                              <p className="font-medium">
                                {item.name}
                              </p>
                              <p className="text-sm text-gray-500">
                                Quantity: {item.quantity}
                              </p>
                            </td>
                            <td className="py-4 text-right font-semibold">
                              {item.price}
                            </td>
                          </tr>
                        ),
                      )}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td className="py-4 font-semibold">
                          Subtotal
                        </td>
                        <td className="py-4 text-right">
                          {paymentDetails?.subtotal}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-4 font-semibold">Tax</td>
                        <td className="py-4 text-right">
                          {paymentDetails?.tax}
                        </td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="py-4 font-bold text-lg">
                          Total
                        </td>
                        <td className="py-4 text-right font-bold text-lg">
                          {paymentDetails?.total}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Navigation */}
              <div className="border-t pt-8">
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center p-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                  >
                    <Home className="h-5 w-5 mr-2" />
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}