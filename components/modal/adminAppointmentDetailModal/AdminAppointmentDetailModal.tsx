"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  CreditCard,
  FileText,
  X,
  Printer,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { format } from "date-fns";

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

interface AppointmentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
}

export default function AdminAppointmentDetailModal({
  isOpen,
  onClose,
  appointment,
}: AppointmentDetailModalProps) {
  if (!appointment) return null;

  const formatTime = (time24: string) => {
    const [hourStr, minuteStr] = time24.split(":");
    const hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;

    return `${displayHour}:${minute.toString().padStart(2, "0")} ${period}`;
  };

  const calculateAge = (dateOfBirth: string) => {
    const dob = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < dob.getDate())
    ) {
      age--;
    }

    return age;
  };

  const getStatusBadge = () => {
    const statusConfig = {
      BOOKED: { color: "bg-blue-100 text-blue-800", label: "Booked" },
      COMPLETED: {
        color: "bg-green-100 text-green-800",
        label: "Completed",
      },
      CANCELLED: {
        color: "bg-red-100 text-red-800",
        label: "Cancelled",
      },
      PENDING: {
        color: "bg-yellow-100 text-yellow-800",
        label: "Pending",
      },
    };

    const config =
      statusConfig[appointment.status] || statusConfig.BOOKED;
    return (
      <Badge variant="outline" className={`${config.color} border-0`}>
        {config.label}
      </Badge>
    );
  };

  const getTypeBadge = () => {
    const typeConfig = {
      ONLINE: {
        color: "bg-green-100 text-green-800",
        label: "Online",
      },
      OFFLINE: {
        color: "bg-blue-100 text-blue-800",
        label: "Offline",
      },
    };

    const config = typeConfig[appointment.type] || typeConfig.ONLINE;
    return (
      <Badge variant="outline" className={`${config.color} border-0`}>
        {config.label}
      </Badge>
    );
  };

  const getGenderBadge = () => {
    const genderConfig = {
      male: { color: "bg-blue-50 text-blue-700", label: "Male" },
      female: { color: "bg-pink-50 text-pink-700", label: "Female" },
      other: {
        color: "bg-purple-50 text-purple-700",
        label: "Other",
      },
    };

    const config =
      genderConfig[appointment.patientGender] || genderConfig.other;
    return (
      <Badge variant="outline" className={`${config.color} border-0`}>
        {config.label}
      </Badge>
    );
  };

  const handleCancel = () => {
    // Implement cancel functionality
    console.log("Cancelling appointment:", appointment._id);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between mt-8">
            <span>Appointment Details</span>
            <div className="flex items-center gap-2">
              {getStatusBadge()}
              {getTypeBadge()}
            </div>
          </DialogTitle>
          <DialogDescription>ID: {appointment._id}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Appointment Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Appointment Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Date:</span>
                  <span className="text-sm">
                    {format(
                      new Date(appointment.date),
                      "EEEE, MMMM dd, yyyy",
                    )}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Time:</span>
                  <span className="text-sm">
                    {formatTime(appointment.startTime)} -{" "}
                    {formatTime(appointment.endTime)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Fee:</span>
                  <span className="text-sm font-bold">
                    ৳{appointment.consultationFee}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {appointment.isPaid ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600" />
                  )}
                  <span className="text-sm font-medium">
                    Payment Status:
                  </span>
                  <Badge
                    variant="outline"
                    className={`border-0 ${appointment.isPaid ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                  >
                    {appointment.isPaid ? "Paid" : "Unpaid"}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    Created:
                  </span>
                  <span className="text-sm">
                    {format(
                      new Date(appointment.createdAt),
                      "MMM dd, yyyy HH:mm",
                    )}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    Last Updated:
                  </span>
                  <span className="text-sm">
                    {format(
                      new Date(appointment.updatedAt),
                      "MMM dd, yyyy HH:mm",
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Patient Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <User className="h-5 w-5" />
              Patient Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Name:</span>
                  <span className="text-sm">
                    {appointment.patientName}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {getGenderBadge()}
                  <span className="text-sm font-medium">Age:</span>
                  <span className="text-sm">
                    {calculateAge(appointment.patientDateOfBirth)}{" "}
                    years
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    Date of Birth:
                  </span>
                  <span className="text-sm">
                    {format(
                      new Date(appointment.patientDateOfBirth),
                      "MMM dd, yyyy",
                    )}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Email:</span>
                  <span className="text-sm">
                    {appointment.patientEmail}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Phone:</span>
                  <span className="text-sm">
                    {appointment.patientPhone}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Medical Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Medical Information
            </h3>
            <div>
              <span className="text-sm font-medium block mb-2">
                Problem Description:
              </span>
              <div className="bg-gray-50  p-4 rounded-lg border">
                <p className="text-sm whitespace-pre-wrap dark:text-black">
                  {appointment.patientProblem}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t">
          <div className="flex gap-2">
            <Button
              variant="destructive"
              onClick={handleCancel}
              className="flex items-center gap-2"
            >
              <X className="h-4 w-4" />
              Cancel Appointment
            </Button>
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
