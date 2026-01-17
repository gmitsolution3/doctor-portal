import { Button } from "@/components/ui/button";

export default function DateLoader() {
  return (
    <Button
      variant="outline"
      className="w-12 h-14 rounded-t-lg rounded-b-lg border-[#E0E0E0] shadow-none animate-pulse pointer-events-none"
      disabled
    >
      <div className="bg-gray-200 rounded-full p-2 rounded-full animate-pulse opacity-0">
        1
      </div>
    </Button>
  );
}
