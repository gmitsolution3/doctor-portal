import { Button } from "@/components/ui/button";

export default function TimeLoader() {
  return (
    <Button
      variant="outline"
      className="rounded-t-lg rounded-b-lg border-[#E0E0E0] shadow-none bg-gray-100 animate-pulse pointer-events-none px-4 py-2 h-10"
      disabled
    >
      <div className="bg-gray-300 h-4 w-24 rounded"></div>
    </Button>
  );
}
