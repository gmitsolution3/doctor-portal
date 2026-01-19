import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Calendar,
  FileText,
  Users,
  Video,
  ClipboardList,
} from "lucide-react";

const actions = [
  {
    icon: Plus,
    label: "New Patient",
    color: "bg-primary hover:bg-primary/90 text-primary-foreground",
  },
  {
    icon: Calendar,
    label: "Schedule",
    color:
      "bg-[hsl(var(--success))] hover:bg-[hsl(var(--success))]/90 text-white",
  },
  {
    icon: FileText,
    label: "Add Record",
    color:
      "bg-[hsl(var(--info))] hover:bg-[hsl(var(--info))]/90 text-white",
  },
  {
    icon: ClipboardList,
    label: "Prescribe",
    color:
      "bg-[hsl(var(--warning))] hover:bg-[hsl(var(--warning))]/90 text-white",
  },
  {
    icon: Video,
    label: "Video Call",
    color: "bg-accent hover:bg-accent/90 text-accent-foreground",
  },
  {
    icon: Users,
    label: "Team Chat",
    color:
      "bg-secondary hover:bg-secondary/80 text-secondary-foreground",
  },
];

export function AdminQuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {actions.map((action) => (
            <Button
              key={action.label}
              className={`flex h-auto flex-col gap-2 py-4 ${action.color}`}
            >
              <action.icon className="h-5 w-5" />
              <span className="text-xs font-medium">
                {action.label}
              </span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
