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
  ClipboardList,
  ClipboardClock
} from "lucide-react";
import Link from "next/link";

const actions = [
  {
    icon: ClipboardClock,
    label: "Appointment",
    color: "bg-primary/10 hover:bg-primary/20 text-primary",
    href: "/",
  },
  {
    icon: Calendar,
    label: "Schedule",
    color:
      "bg-[hsl(var(--success))]/10 hover:bg-[hsl(var(--success))]/20 text-[hsl(var(--success))]",
    href: "/admin/time-schedule",
  },
  {
    icon: FileText,
    label: "Add Service",
    color:
      "bg-[hsl(var(--info))]/10 hover:bg-[hsl(var(--info))]/20 text-[hsl(var(--info))]",
      href: "/admin/services/add",
  },
  {
    icon: ClipboardList,
    label: "Prescribe",
    color:
      "bg-[hsl(var(--warning))]/10 hover:bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))]",
      href: "/admin/prescription",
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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {actions.map((action) => (
            <Button
              key={action.label}
              className={`flex h-auto flex-col gap-2 py-4 ${action.color}`}
              asChild
            >
              <Link href={action.href as string}>
                {" "}
                <action.icon className="h-5 w-5" />
                <span className="text-xs font-medium">
                  {action.label}
                </span>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
