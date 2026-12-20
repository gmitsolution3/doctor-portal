"use client";

import { AlertCircle, Inbox, LucideIcon, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DashboardFallbackProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  isError?: boolean;
  onRetry?: () => void;
  className?: string;
}

/** Reusable empty/error fallback state for admin dashboard sections. */
export function DashboardFallback({
  title,
  description,
  icon,
  isError = false,
  onRetry,
  className,
}: DashboardFallbackProps) {
  const Icon = icon ?? (isError ? AlertCircle : Inbox);

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/20 px-6 py-10 text-center",
        className,
      )}
    >
      <div
        className={cn(
          "mb-3 flex h-11 w-11 items-center justify-center rounded-full",
          isError
            ? "bg-destructive/10 text-destructive"
            : "bg-muted text-muted-foreground",
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-semibold text-foreground">
        {title ?? (isError ? "Something went wrong" : "No data available")}
      </p>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground">
        {description ??
          (isError
            ? "We couldn't load this information right now."
            : "There is no data to display yet.")}
      </p>
      {onRetry && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="mt-4 gap-1.5"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Try again
        </Button>
      )}
    </div>
  );
}
