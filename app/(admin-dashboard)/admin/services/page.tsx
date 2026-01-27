// app/services/page.tsx
"use client";

import Container from "@/components/reusable/Container";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Plus, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AdminServicesTable from "@/components/adminDashboard/services/AdminServiceTable";
import { useGetService } from "./../../../../hooks/adminDashboard/service/useGetService";
import { useDeleteService } from "@/hooks/adminDashboard/service/useDeleteService";
import { useRouter } from "next/navigation";
import { mutate } from "swr";
import { toast } from "sonner";

interface ServiceImage {
  primary: string;
  banner: string;
  thumbnail: string;
  gallery: string[];
}

interface ServiceFeature {
  title: string;
  description: string;
  icon: string;
}

interface ServiceProcedure {
  name: string;
  description: string;
  duration: string;
  preparation?: string;
}

interface ServiceStats {
  successRate: string;
  patientsTreated: string;
  yearsExperience: string;
  satisfactionRate: string;
  specialists?: string;
}

interface ServiceMeta {
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
}

interface ServiceFAQ {
  question: string;
  answer: string;
}

interface ConsultationInfo {
  duration: string;
  preparation?: string;
  followUp: string;
  emergencyContact?: string;
}

interface IDoctorService {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  detailedDescription: string;
  icon: string;
  images: ServiceImage;
  features: ServiceFeature[];
  conditionsTreated: string[];
  procedures: ServiceProcedure[];
  doctors: string[];
  stats: ServiceStats;
  meta: ServiceMeta;
  faqs: ServiceFAQ[];
  consultationInfo: ConsultationInfo;
  isActive: boolean;
  order: number;
  category:
    | "specialty"
    | "department"
    | "diagnostic"
    | "treatment"
    | "surgery";
  createdAt: string;
  updatedAt: string;
  formattedStats: {
    successRate: string;
    patientsTreated: string;
    yearsExperience: string;
    satisfactionRate: string;
    specialists: string | null;
  };
}

export default function AdminServicesPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: services = [], isLoading, refetch } = useGetService();

  const { deleteService } = useDeleteService();

  const router = useRouter();

  // Calculate statistics
  const totalServices = services?.length;
  const activeServices = services?.filter(
    (s: IDoctorService) => s.isActive,
  ).length;
  const specialtyServices = services?.filter(
    (s: IDoctorService) => s.category === "specialty",
  ).length;

  const handleRefresh = () => {
    refetch();
  };

  // Update the add service handler
  const handleAddService = () => {
    router.push("/admin/services/add");
  };

  const handleViewService = (service: IDoctorService) => {
    window.open(
      `/my-services/${service._id}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleEditService = (service: IDoctorService) => {
    router.push(`/admin/services/update/${service._id}`);
    console.log("Editing service:", service._id);
  };

  const handleDeleteService = async (service: IDoctorService) => {
    const res = await deleteService({ id: service._id });

    if (res.success) {
      toast.success(res.message);
      mutate("/doctor-service");
    }
  };

  return (
    <main>
      <div className="container mx-auto">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Services Management
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Manage and organize all medical services
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button
              className="w-full sm:w-auto"
              onClick={handleAddService}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add New Service
            </Button>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  totalServices
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  activeServices
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Specialty
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  specialtyServices
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                General
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  0
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div>
              <CardTitle>All Services</CardTitle>
              <CardDescription className="mt-2">
                Manage all medical services. Total: {services?.length}{" "}
                services
              </CardDescription>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto">
              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Status" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-gray-500" />
                      All Status
                    </div>
                  </SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={handleRefresh}
                disabled={isLoading}
                className="text-paragraph-primary"
              >
                {isLoading ? (
                  <RefreshCw className="animate-spin" />
                ) : (
                  <RefreshCw />
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="text-muted-foreground">
                  Loading services...
                </p>
              </div>
            ) : services?.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="rounded-full h-12 w-12 bg-gray-100 flex items-center justify-center">
                  <Plus className="h-6 w-6 text-gray-400" />
                </div>
                <p className="text-muted-foreground">
                  No services found
                </p>
                <Button onClick={handleAddService}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Service
                </Button>
              </div>
            ) : (
              <AdminServicesTable
                data={services}
                onView={handleViewService}
                onEdit={handleEditService}
                onDelete={handleDeleteService}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
