"use client";

import { AdminStatsCard } from "@/components/adminDashboard/AdminStatCard";
import { AdminAppointmentsList } from "@/components/adminDashboard/AdminAppointmentList";
import { RecentPatients } from "@/components/adminDashboard/RecentPatients";
import { PatientChart} from "@/components/adminDashboard/PatientChart";
import { AdminQuickActions } from "@/components/adminDashboard/AdminQuickActions";
import { Users, Calendar, Activity, TrendingUp } from "lucide-react";

export default function AdminPage() {
  return (
    <main>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
            Welcome back, Dr. Wilson
          </h1>
          <p className="mt-1 text-muted-foreground">
            Here's what's happening with your practice today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AdminStatsCard
            title="Total Patients"
            value="1,284"
            change="+12% from last month"
            changeType="positive"
            icon={Users}
            iconColor="text-primary"
            iconBgColor="bg-primary/10"
          />
          <AdminStatsCard
            title="Appointments Today"
            value="18"
            change="5 pending confirmation"
            changeType="neutral"
            icon={Calendar}
            iconColor="text-[hsl(var(--success))]"
            iconBgColor="bg-[hsl(var(--success))]/10"
          />
          <AdminStatsCard
            title="Active Cases"
            value="42"
            change="-3 from last week"
            changeType="negative"
            icon={Activity}
            iconColor="text-[hsl(var(--warning))]"
            iconBgColor="bg-[hsl(var(--warning))]/10"
          />
          <AdminStatsCard
            title="Revenue"
            value="$24,580"
            change="+8.2% from last month"
            changeType="positive"
            icon={TrendingUp}
            iconColor="text-[hsl(var(--info))]"
            iconBgColor="bg-[hsl(var(--info))]/10"
          />
        </div>

        {/* Quick Actions */}
        <AdminQuickActions />

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          <AdminAppointmentsList />
          <RecentPatients />
        </div>

        {/* Chart Section */}
        <PatientChart />
      </div>
    </main>
  );
}
