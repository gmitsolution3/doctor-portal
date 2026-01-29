import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DashboardCardLoaderProps {
  className?: string;
}

export function DashboardCardLoader({
  className,
}: DashboardCardLoaderProps) {
  return (
    <Card
      className={cn("transition-shadow hover:shadow-md", className)}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1 flex-1">
            {/* Title skeleton - variable width for different titles */}
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>

            {/* Value skeleton */}
            <div className="h-7 bg-gray-200 rounded animate-pulse w-1/2 lg:h-8"></div>

            {/* Change skeleton - always shown but thinner */}
            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
          </div>

          {/* Icon container skeleton */}
          <div className="ml-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gray-200 animate-pulse">
            <div className="h-6 w-6 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
