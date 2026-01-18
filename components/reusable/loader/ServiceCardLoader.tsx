import { Button } from "@/components/ui/button";

export default function ServiceCardLoader() {
  return (
    <div className="border-2 border-[#E5E7EB] p-5 rounded-lg relative overflow-hidden">
      {/* Shimmer overlay */}
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Icon container skeleton */}
      <div className="text-center">
        <div className="bg-gray-100 p-3 rounded-full inline-block">
          <div className="w-8 h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full"></div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="mt-4 space-y-3">
        {/* Title skeleton */}
        <div className="h-6 w-32 bg-gradient-to-r from-gray-200 to-gray-300 rounded mx-auto"></div>

        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-3 w-full bg-gradient-to-r from-gray-200 to-gray-300 rounded"></div>
          <div className="h-3 w-5/6 bg-gradient-to-r from-gray-200 to-gray-300 rounded mx-auto"></div>
          <div className="h-3 w-4/5 bg-gradient-to-r from-gray-200 to-gray-300 rounded mx-auto"></div>
        </div>
      </div>

      {/* Button skeleton */}
      <div className="text-center mt-6">
        <div className="inline-flex items-center gap-1 bg-gray-100 px-4 py-2 rounded-md">
          <div className="h-4 w-16 bg-gradient-to-r from-gray-200 to-gray-300 rounded"></div>
          <div className="w-4 h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );
}
