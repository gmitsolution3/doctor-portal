"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", patients: 120, appointments: 180 },
  { month: "Feb", patients: 150, appointments: 220 },
  { month: "Mar", patients: 180, appointments: 260 },
  { month: "Apr", patients: 165, appointments: 240 },
  { month: "May", patients: 200, appointments: 300 },
  { month: "Jun", patients: 220, appointments: 340 },
  { month: "Jul", patients: 250, appointments: 380 },
];

export function PatientChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Patient & Appointment Trends
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="colorPatients"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="hsl(187, 70%, 42%)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="hsl(187, 70%, 42%)"
                    stopOpacity={0}
                  />
                </linearGradient>
                <linearGradient
                  id="colorAppointments"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="hsl(173, 58%, 39%)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="hsl(173, 58%, 39%)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                className="stroke-border"
              />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Area
                type="monotone"
                dataKey="patients"
                stroke="hsl(187, 70%, 42%)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPatients)"
                name="Patients"
              />
              <Area
                type="monotone"
                dataKey="appointments"
                stroke="hsl(173, 58%, 39%)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorAppointments)"
                name="Appointments"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">
              Patients
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-accent" />
            <span className="text-sm text-muted-foreground">
              Appointments
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
