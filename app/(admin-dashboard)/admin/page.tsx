"use client";

import { AdminStatsCard } from "@/components/adminDashboard/AdminStatCard";
import { AdminAppointmentsList } from "@/components/adminDashboard/AdminAppointmentList";
import { RecentPatients } from "@/components/adminDashboard/RecentPatients";
import { PatientChart } from "@/components/adminDashboard/PatientChart";
import { AdminQuickActions } from "@/components/adminDashboard/AdminQuickActions";
import { Users, Calendar, Activity, TrendingUp } from "lucide-react";
import useGetDoctorProfile from "./../../../hooks/adminDashboard/settings/useGetDoctorProfile";
import { useGetDashboardStats } from "@/hooks/adminDashboard/dashboard/useGetDashboardStats";
import { DashboardCardLoader } from "@/components/reusable/loader/DashboardCardLoader";

export default function AdminPage() {
  const { data, isLoading: isDoctorProfileLoading } =
    useGetDoctorProfile();

  const { data: dashboardStats, isLoading: isDashboardSatsLoading } =
    useGetDashboardStats();

  const doctorInformation = data?.[0];

  const {
    totalPatients,
    todayAppointments,
    monthlyRevenue,
    totalRevenue,
  } = dashboardStats || {};

  return (
    <main>
      <div className="container mx-auto space-y-6">
        {/* Page Header */}
        {isDoctorProfileLoading ? (
          <div>
            <div className="h-7 w-48 bg-gray-200 rounded animate-pulse lg:h-8"></div>
            <div className="mt-1 h-4 w-64 bg-gray-200 rounded animate-pulse"></div>
          </div>
        ) : (
          <div>
            <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
              Welcome back, {doctorInformation.name}
            </h1>
            <p className="mt-1 text-muted-foreground">
              Here's what's happening with your application today.
            </p>
          </div>
        )}

        {/* Stats Cards */}

        {isDashboardSatsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <DashboardCardLoader key={index} />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AdminStatsCard
              title="Total Patients"
              value={totalPatients?.count}
              change="+12% from last month"
              changeType="positive"
              icon={Users}
              iconColor="text-primary"
              iconBgColor="bg-primary/10"
            />
            <AdminStatsCard
              title="Appointments Today"
              value={todayAppointments?.count}
              change="5 pending confirmation"
              changeType="neutral"
              icon={Calendar}
              iconColor="text-[hsl(var(--success))]"
              iconBgColor="bg-[hsl(var(--success))]/10"
            />
            <AdminStatsCard
              title="Monthly Revenue"
              value={`$ ${monthlyRevenue?.amount}`}
              change="+8.2% from last month"
              changeType="positive"
              icon={TrendingUp}
              iconColor="text-[hsl(var(--info))]"
              iconBgColor="bg-[hsl(var(--info))]/10"
            />
            <AdminStatsCard
              title="Total Revenue"
              value={`$ ${totalRevenue?.amount}`}
              change="+88.2% from last month"
              changeType="positive"
              icon={TrendingUp}
              iconColor="text-[hsl(var(--info))]"
              iconBgColor="bg-[hsl(var(--info))]/10"
            />
          </div>
        )}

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
