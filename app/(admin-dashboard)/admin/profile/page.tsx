"use client";

import { useRef, useState } from "react";
import DoctorProfileForm, {
  DoctorProfileFormRef,
} from "@/components/adminDashboard/setttings/DoctorProfileForm";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, Save, UserCircle } from "lucide-react";
import useGetDoctorProfile from "@/hooks/adminDashboard/profile/useGetDoctorProfile";
import DoctorProfileLoader from "@/components/reusable/loader/DoctorProfileLoader";
import { DashboardFallback } from "@/components/adminDashboard/DashboardFallback";

export default function AdminSettings() {
  const { data, isLoading, isError, refetch } = useGetDoctorProfile();
  const [isCreating, setIsCreating] = useState(false);
  const formRef = useRef<DoctorProfileFormRef>(null);

  if (isLoading) return <DoctorProfileLoader />;

  const doctor = data?.[0];
  const showForm = Boolean(doctor) || isCreating;

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between lg:space-y-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {doctor ? "Edit Doctor Profile" : "Create Doctor Profile"}
            </h1>
            <p className="text-muted-foreground">
              {doctor
                ? "Update doctor information and settings"
                : "Add doctor information and settings"}
            </p>
          </div>
        </div>
        {showForm ? (
          <Button onClick={() => formRef.current?.submit()}>
            <Save className="mr-2 h-4 w-4" />
            {doctor ? "Save Changes" : "Create Profile"}
          </Button>
        ) : (
          !isError && (
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Doctor Profile
            </Button>
          )
        )}
      </div>

      {isError ? (
        <DashboardFallback
          isError
          title="Failed to load doctor profile"
          description="Could not fetch the doctor profile. Please try again."
          onRetry={() => refetch()}
        />
      ) : !showForm ? (
        <DashboardFallback
          icon={UserCircle}
          title="No doctor profile found"
          description="Add your doctor profile information to get started."
        />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>{doctor?.name || "New Doctor Profile"}</CardTitle>
            <CardDescription>
              {doctor?.updatedAt
                ? `• Last updated: ${new Date(doctor.updatedAt).toLocaleDateString()}`
                : "Fill out the tabs below and click Create Profile."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DoctorProfileForm
              ref={formRef}
              doctor={doctor}
              onSuccess={() => setIsCreating(false)}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
