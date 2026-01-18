import { Button } from "@/components/ui/button";

export default function DateLoader() {
  return (
    <Button
      variant="outline"
      className="w-12 h-20 rounded-3xl border-[#E0E0E0] flex flex-col items-center justify-center bg-gray-100 animate-pulse pointer-events-none"
      disabled
    >
      {/* Day of week skeleton */}
      <div className="bg-gray-300 h-3 w-8 rounded-full mb-2"></div>

      {/* Date circle skeleton */}
      <div className="bg-gray-300 w-8 h-8 rounded-full"></div>
    </Button>
  );
}
