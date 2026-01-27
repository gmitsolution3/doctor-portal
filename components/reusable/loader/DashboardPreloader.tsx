// components/DashboardPreloader.tsx
import { Loader2, Shield } from "lucide-react";

export default function DashboardPreloader() {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-white">
      <div className="relative flex flex-col items-center">
        {/* Pulsing circles */}
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 animate-ping rounded-full bg-blue-100"></div>
          <div className="absolute inset-2 animate-ping rounded-full bg-blue-200 delay-300"></div>
          <div className="absolute inset-4 flex items-center justify-center rounded-full bg-blue-600">
            <svg
              className="h-8 w-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
        </div>

        {/* Text with animated dots */}
        <div className="mt-8 text-center">
          <h3 className="text-lg font-semibold text-gray-800">
            Securing Access
            <span className="inline-block">
              <span className="animate-pulse">.</span>
              <span className="animate-pulse delay-150">.</span>
              <span className="animate-pulse delay-300">.</span>
            </span>
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Checking your authentication status
          </p>
        </div>

        {/* Animated bar */}
        <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full w-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
        </div>
      </div>
    </div>
  );
}
