"use client";

import { useRef } from "react";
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
import { ArrowLeft, Save } from "lucide-react";
import useGetDoctorProfile from "@/hooks/adminDashboard/settings/useGetDoctorProfile";
import DoctorProfileLoader from "@/components/reusable/loader/DoctorProfileLoader";

export default function AdminSettings() {
  const { data, isLoading } = useGetDoctorProfile();
  const formRef = useRef<DoctorProfileFormRef>(null);

  if (isLoading) return <DoctorProfileLoader />;

  const doctor = data[0] || {};

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between lg:space-y-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Edit Doctor Profile
            </h1>
            <p className="text-muted-foreground">
              Update doctor information and settings
            </p>
          </div>
        </div>
        <Button onClick={() => formRef.current?.submit()}>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{doctor.name}</CardTitle>
          <CardDescription>
            • Last updated:{" "}
            {new Date(doctor.updatedAt).toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DoctorProfileForm ref={formRef} doctor={doctor} />
        </CardContent>
      </Card>
    </div>
  );
}
