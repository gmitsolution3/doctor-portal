import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface StepperItemProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number
  label: string
  onClick?: () => void
}

interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
}

const StepperItem = React.forwardRef<HTMLDivElement, StepperItemProps>(
  ({ className, step, label, onClick, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center space-x-4",
          className
        )}
        onClick={onClick}
        {...props}
      >
        <div className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full border-2",
          step <= props["data-value"] 
            ? "border-primary bg-primary text-primary-foreground" 
            : "border-muted-foreground/25"
        )}>
          {step < props["data-value"] ? (
            <Check className="h-4 w-4" />
          ) : (
            <span className="text-sm font-medium">{step + 1}</span>
          )}
        </div>
        <div className={cn(
          "text-sm font-medium",
          step <= props["data-value"] ? "text-primary" : "text-muted-foreground"
        )}>
          {label}
        </div>
      </div>
    )
  }
)
StepperItem.displayName = "StepperItem"

const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({ className, value, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("space-y-4", className)}
        data-value={value}
        {...props}
      >
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, {
              // @ts-ignore
              "data-value": value,
            })
          }
          return child
        })}
      </div>
    )
  }
)
Stepper.displayName = "Stepper"

export { Stepper, StepperItem }