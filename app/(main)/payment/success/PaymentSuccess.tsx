"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { usePostExecutePayment } from "@/hooks/payment/usePostExecutePayment";

export default function PaymentSuccess() {
  const params = useSearchParams();
  const router = useRouter();

  const [paymentStatus, setPaymentStatus] = useState<
    "processing" | "success" | "failed" | "invalid"
  >("processing");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const paymentID = params.get("paymentID");
  const status = params.get("status");

  const { executePayment } = usePostExecutePayment();

  useEffect(() => {
    const processPayment = async () => {
      // Check if required parameters exist
      if (!paymentID || !status) {
        setPaymentStatus("invalid");
        setLoading(false);
        return;
      }

      // Validate status parameter
      if (status !== "success") {
        setPaymentStatus("failed");
        setLoading(false);
        return;
      }

      try {
        // Execute the payment
        const data = await executePayment({ paymentID });

        if (data?.data?.statusCode === "0000") {
          setPaymentStatus("success");
          // Redirect to confirmed page after 2 seconds
          setTimeout(() => {
            router.push(`/payment/confirmed?paymentID=${paymentID}`);
          }, 2000);
        } else {
          setPaymentStatus("failed");
          // Redirect to failed page after 3 seconds
          setTimeout(() => {
            router.push("/payment/failed");
          }, 3000);
        }
      } catch (err) {
        console.error("Payment processing error:", err);
        setError(
          err instanceof Error
            ? err.message
            : "An unknown error occurred",
        );
        setPaymentStatus("failed");
      } finally {
        setLoading(false);
      }
    };

    processPayment();
  }, [paymentID, status, router]);

  // Render different states
  if (paymentStatus === "invalid") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Invalid Payment
          </h1>
          <p className="text-gray-600 mb-6">
            Missing or invalid payment parameters. Please try again.
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition-colors"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  if (paymentStatus === "failed") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Payment Failed
          </h1>
          <p className="text-gray-600 mb-6">
            {error ||
              "Your payment could not be processed. Please try again."}
          </p>
          <button
            onClick={() => router.push("/payment/failed")}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    );
  }

  if (paymentStatus === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4 animate-pulse" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Payment Successful!
          </h1>
          <p className="text-gray-600 mb-6">
            Your payment has been processed successfully.
            Redirecting...
          </p>
          <div className="flex justify-center">
            <Loader2 className="h-6 w-6 text-green-500 animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  // Default processing state
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
        <Loader2 className="h-12 w-12 text-blue-500 mx-auto mb-4 animate-spin" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Processing Payment
        </h1>
        <p className="text-gray-600 mb-6">
          Please wait while we confirm your payment...
        </p>
        <div className="space-y-2 text-sm text-gray-500">
          <p>Payment ID: {paymentID || "N/A"}</p>
          <p>Status: {status || "N/A"}</p>
        </div>
      </div>
    </div>
  );
}
