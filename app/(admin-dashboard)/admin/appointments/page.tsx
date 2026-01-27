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
import { RefreshCw, Calendar, Download, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AdminAppointmentsTable from "@/components/adminDashboard/appointments/AdminAppointmentsTable";
import { useGetAllAppointments } from "@/hooks/adminDashboard/appointments/useGetAllAppointments";
import AdminAppointmentDetailModal from "@/components/modal/adminAppointmentDetailModal/AdminAppointmentDetailModal";
import AdminAppointmentChangeStatusModal from "./../../../../components/modal/adminAppointmentDetailModal/AdminAppointmentStatusChangeModal";
import RescheduleModal from "@/components/modal/adminAppointmentDetailModal/RescheduleModal";

interface Appointment {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  type: "ONLINE" | "OFFLINE";
  status: "BOOKED" | "COMPLETED" | "CANCELLED" | "PENDING";
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientGender: "male" | "female" | "other";
  patientDateOfBirth: string;
  patientProblem: string;
  consultationFee: number;
  isPaid: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function AppointmentsPage() {
  const [appointmentType, setAppointmentType] =
    useState<string>("ALL");
  const [appointmentStatus, setAppointmentStatus] =
    useState<string>("ALL");
  const [paymentStatus, setPaymentStatus] = useState<string>("ALL");

  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const [appointmentForStatusChange, setAppointmentForStatusChange] =
    useState<Appointment | null>(null);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

  const [appointmentForReschedule, setAppointmentForReschedule] =
    useState<Appointment | null>(null);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] =
    useState(false);

  let isPaidStatus =
    paymentStatus === "ALL"
      ? ""
      : paymentStatus === "PAID"
        ? true
        : false;

  const {
    data: appointments = [],
    isLoading,
    refetch,
  } = useGetAllAppointments({
    type: appointmentType === "ALL" ? "" : appointmentType,
    status: appointmentStatus === "ALL" ? "" : appointmentStatus,
    isPaid: isPaidStatus,
  });

  // Calculate statistics
  const totalAppointments = appointments?.length || 0;
  const totalRevenue =
    appointments?.reduce(
      (sum: number, app: Appointment) => sum + (app.isPaid ? app.consultationFee : 0),
      0,
    ) || 0;
  const onlineAppointments =
    appointments?.filter((app: Appointment) => app.type === "ONLINE")
      .length || 0;
  const offlineAppointments =
    appointments?.filter((app: Appointment) => app.type === "OFFLINE")
      .length || 0;

  const handleRefresh = () => {
    setAppointmentType("ALL");
    setAppointmentStatus("ALL");
    setPaymentStatus("ALL");
    refetch();
  };

  const handleViewDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsDetailModalOpen(true);
  };

  const handleChangeStatusClick = (appointment: Appointment) => {
    setAppointmentForStatusChange(appointment);
    setIsStatusModalOpen(true);
  };

  const handleRescheduleClick = (appointment: Appointment) => {
    setAppointmentForReschedule(appointment);
    setIsRescheduleModalOpen(true);
  };

  return (
    <main>
      <div className="container mx-auto">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Appointments Dashboard
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              View and manage all patient appointments
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              className="w-full sm:w-auto text-paragraph-primary"
            >
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Appointments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  totalAppointments
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  `৳${totalRevenue}`
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Online
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  onlineAppointments
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Offline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  offlineAppointments
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div>
              <CardTitle>All Appointments</CardTitle>
              <CardDescription className="mt-2">
                View and manage all patient appointments. Total: {appointments?.length} appointments
              </CardDescription>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center gap-4 w-full sm:w-auto">
              <Select
                value={appointmentType}
                onValueChange={setAppointmentType}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Type" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-gray-500" />
                      All Types
                    </div>
                  </SelectItem>
                  <SelectItem value="ONLINE">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      Online
                    </div>
                  </SelectItem>
                  <SelectItem value="OFFLINE">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      Offline
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={appointmentStatus}
                onValueChange={setAppointmentStatus}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Status" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-gray-500" />
                      All Status
                    </div>
                  </SelectItem>
                  <SelectItem value="BOOKED">Booked</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={paymentStatus}
                onValueChange={setPaymentStatus}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Payment" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Payment</SelectItem>
                  <SelectItem value="PAID">PAID</SelectItem>
                  <SelectItem value="NOT PAID">NOT PAID</SelectItem>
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
                  Loading appointments...
                </p>
              </div>
            ) : appointments?.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="rounded-full h-12 w-12 bg-gray-100 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-gray-400" />
                </div>
                <p className="text-muted-foreground">
                  No appointments found
                </p>
              </div>
            ) : (
              <AdminAppointmentsTable
                data={appointments}
                onViewDetails={handleViewDetails}
                onChangeStatus={handleChangeStatusClick}
                onReschedule={handleRescheduleClick}
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Appointment detail modal */}
      <AdminAppointmentDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedAppointment(null);
        }}
        appointment={selectedAppointment}
      />

      {/* Appointment status update modal */}
      <AdminAppointmentChangeStatusModal
        isOpen={isStatusModalOpen}
        onClose={() => {
          setIsStatusModalOpen(false);
          setAppointmentForStatusChange(null);
        }}
        appointment={appointmentForStatusChange}
      />

      {/* Reschedule modal */}
      <RescheduleModal
        isOpen={isRescheduleModalOpen}
        onClose={() => {
          setIsRescheduleModalOpen(false);
          setAppointmentForReschedule(null);
        }}
        appointment={appointmentForReschedule}
      />
    </main>
  );
}