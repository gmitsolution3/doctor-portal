"use client";

import * as React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  MoreHorizontal,
  Eye,
  RefreshCw,
  X,
  Calendar,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { to12Hour } from "@/lib/timeFormater";
import { usePatchUpdateAppointmentStatus } from "./../../../hooks/adminDashboard/appointments/usePatchUpdateAppointmentStatus";
import { toast } from "sonner";
import { mutate } from "swr";
import { useRouter } from "next/navigation";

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

interface AppointmentsTableProps {
  data: Appointment[];
  onViewDetails: (appointment: Appointment) => void;
  onChangeStatus?: (appointment: Appointment) => void;
  onReschedule?: (appointment: Appointment) => void;
}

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

function ActionMenu({
  appointment,
  onViewDetails,
  onReschedule,
  onChangeStatus,
  handleCancelAppointment,
  handleGeneratePrescription,
}: any) {
  const router = useRouter();

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(appointment);
    }
  };

  const handleReschedule = () => {
    if (onReschedule) {
      onReschedule(appointment);
    }
  };

  const handleChangeStatus = () => {
    if (onChangeStatus) {
      onChangeStatus(appointment);
    }
  };

  const handleCancel = () => {
    handleCancelAppointment(appointment._id);
  };

  const handlePrescription = () => {
    router.push(
      `/admin/prescription?name=${appointment.patientName}&age=${calculateAge(appointment.patientDateOfBirth)}&gender=${appointment.patientGender}&diagnosis=${appointment.patientProblem}&email=${appointment.patientEmail}`,
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleViewDetails}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handlePrescription}>
          <Calendar className="mr-2 h-4 w-4" />
          Generate Prescription
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleReschedule}>
          <Calendar className="mr-2 h-4 w-4" />
          Reschedule
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleChangeStatus}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Change Status
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleCancel}
          className="text-red-600 focus:text-red-600"
        >
          <X className="mr-2 h-4 w-4" />
          Cancel Appointment
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function AdminAppointmentsTable({
  data,
  onViewDetails,
  onChangeStatus,
  onReschedule,
}: AppointmentsTableProps) {
  const { changeAppointmentStatus } =
    usePatchUpdateAppointmentStatus();

  const router = useRouter();

  const handleCancelAppointment = async (id: string) => {
    const res = await changeAppointmentStatus({
      id,
      status: "CANCELLED",
    });

    if (res.success) {
      toast.success(res.message);
      mutate(
        (key) =>
          typeof key === "string" && key.startsWith("/appointment"),
      );
    }
  };

  // Define columns
  const columns: ColumnDef<Appointment>[] = [
    {
      accessorKey: "date",
      header: "Date & Time",
      cell: ({ row }) => {
        const appointment = row.original;
        return (
          <div className="flex flex-col">
            <span className="font-medium">
              {format(new Date(appointment.date), "MMM dd, yyyy")}
            </span>
            <span className="text-sm text-muted-foreground">
              {to12Hour(appointment.startTime)} -{" "}
              {to12Hour(appointment.endTime)}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "patientName",
      header: "Patient",
      cell: ({ row }) => {
        const appointment = row.original;

        const getGenderBadge = (gender: string) => {
          const config = {
            male: {
              color: "bg-blue-50 text-blue-700",
              label: "Male",
            },
            female: {
              color: "bg-pink-50 text-pink-700",
              label: "Female",
            },
            other: {
              color: "bg-purple-50 text-purple-700",
              label: "Other",
            },
          }[gender] || {
            color: "bg-gray-50 text-gray-700",
            label: "Other",
          };

          return (
            <Badge
              variant="outline"
              className={`${config.color} border-0 text-xs`}
            >
              {config.label}
            </Badge>
          );
        };

        return (
          <div className="flex flex-col">
            <span className="font-medium">
              {appointment.patientName}
            </span>
            <div className="flex items-center gap-2 mt-1">
              {getGenderBadge(appointment.patientGender)}
              <span className="text-xs text-muted-foreground">
                {calculateAge(appointment.patientDateOfBirth)} yrs
              </span>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "patientEmail",
      header: "Contact",
      cell: ({ row }) => {
        const appointment = row.original;
        return (
          <div className="flex flex-col">
            <span className="text-sm">
              {appointment.patientEmail}
            </span>
            <span className="text-sm text-muted-foreground">
              {appointment.patientPhone}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => {
        const type = row.getValue("type") as string;
        const typeConfig = {
          ONLINE: {
            color: "bg-green-100 text-green-800",
            label: "Online",
          },
          OFFLINE: {
            color: "bg-blue-100 text-blue-800",
            label: "Offline",
          },
        }[type] || {
          color: "bg-gray-100 text-gray-800",
          label: type,
        };

        return (
          <Badge
            variant="outline"
            className={`${typeConfig.color} border-0`}
          >
            {typeConfig.label}
          </Badge>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        const statusConfig = {
          BOOKED: {
            color: "bg-blue-100 text-blue-800",
            label: "Booked",
          },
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
        }[status] || {
          color: "bg-gray-100 text-gray-800",
          label: status,
        };

        return (
          <Badge
            variant="outline"
            className={`${statusConfig.color} border-0`}
          >
            {statusConfig.label}
          </Badge>
        );
      },
    },
    {
      accessorKey: "isPaid",
      header: "Payment",
      cell: ({ row }) => {
        const status = row.getValue("isPaid") as string;
        const statusConfig = {
          ["true"]: {
            color: "bg-green-100 text-green-800",
            label: "Paid",
          },
          ["false"]: {
            color: "bg-red-100 text-red-800",
            label: "Not Paid",
          },
        }[status] || {
          color: "bg-gray-100 text-gray-800",
          label: status,
        };

        return (
          <Badge
            variant="outline"
            className={`${statusConfig.color} border-0`}
          >
            {statusConfig.label}
          </Badge>
        );
      },
    },
    {
      accessorKey: "consultationFee",
      header: "Fee",
      cell: ({ row }) => {
        const fee = row.getValue("consultationFee") as number;
        return <div className="font-medium">৳{fee}</div>;
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const appointment = row.original;

        return (
          <ActionMenu
            appointment={appointment}
            onViewDetails={onViewDetails}
            onReschedule={onReschedule}
            onChangeStatus={onChangeStatus}
            handleCancelAppointment={handleCancelAppointment}
            handleGeneratePrescription={() => {
              router.push(
                `/admin/prescription?name=${appointment.patientName}&age=${calculateAge(appointment.patientDateOfBirth)}&gender=${appointment.patientGender}&diagnosis=${appointment.patientProblem}&email=${appointment.patientEmail}`,
              );
            }}
          />
        );
      },
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      {/* Desktop Table - hidden on mobile */}
      <div className="hidden sm:block rounded-md border overflow-x-auto">
        <Table className="min-w-[1000px]">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No appointments found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards - shown on small screens */}
      <div className="sm:hidden space-y-4">
        {data.map((appointment) => {
          const getGenderBadge = (gender: string) => {
            const config = {
              male: {
                color: "bg-blue-50 text-blue-700",
                label: "Male",
              },
              female: {
                color: "bg-pink-50 text-pink-700",
                label: "Female",
              },
              other: {
                color: "bg-purple-50 text-purple-700",
                label: "Other",
              },
            }[gender] || {
              color: "bg-gray-50 text-gray-700",
              label: "Other",
            };

            return (
              <Badge
                variant="outline"
                className={`${config.color} border-0 text-xs`}
              >
                {config.label}
              </Badge>
            );
          };

          const getStatusBadge = (status: string) => {
            const statusConfig = {
              BOOKED: {
                color: "bg-blue-100 text-blue-800",
                label: "Booked",
              },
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
            }[status] || {
              color: "bg-gray-100 text-gray-800",
              label: status,
            };

            return (
              <Badge
                variant="outline"
                className={`${statusConfig.color} border-0 text-xs`}
              >
                {statusConfig.label}
              </Badge>
            );
          };

          const getTypeBadge = (type: string) => {
            const typeConfig = {
              ONLINE: {
                color: "bg-green-100 text-green-800",
                label: "Online",
              },
              OFFLINE: {
                color: "bg-blue-100 text-blue-800",
                label: "Offline",
              },
            }[type] || {
              color: "bg-gray-100 text-gray-800",
              label: type,
            };

            return (
              <Badge
                variant="outline"
                className={`${typeConfig.color} border-0 text-xs`}
              >
                {typeConfig.label}
              </Badge>
            );
          };

          const getPaymentBadge = (isPaid: boolean) => {
            const statusConfig = isPaid
              ? {
                  color: "bg-green-100 text-green-800",
                  label: "Paid",
                }
              : {
                  color: "bg-red-100 text-red-800",
                  label: "Not Paid",
                };

            return (
              <Badge
                variant="outline"
                className={`${statusConfig.color} border-0 text-xs`}
              >
                {statusConfig.label}
              </Badge>
            );
          };

          return (
            <div
              key={appointment._id}
              className="border rounded-lg p-4 space-y-3"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold">
                    {format(
                      new Date(appointment.date),
                      "MMM dd, yyyy",
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {to12Hour(appointment.startTime)} -{" "}
                    {to12Hour(appointment.endTime)}
                  </p>
                </div>
                <ActionMenu
                  appointment={appointment}
                  onViewDetails={onViewDetails}
                  onReschedule={onReschedule}
                  onChangeStatus={onChangeStatus}
                  handleCancelAppointment={handleCancelAppointment}
                  handleGeneratePrescription={() => {
                    router.push(
                      `/admin/prescription?name=${appointment.patientName}&age=${calculateAge(appointment.patientDateOfBirth)}&gender=${appointment.patientGender}&diagnosis=${appointment.patientProblem}`,
                    );
                  }}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">
                    {appointment.patientName}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {calculateAge(appointment.patientDateOfBirth)} yrs
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {getGenderBadge(appointment.patientGender)}
                  <span className="text-sm truncate">
                    {appointment.patientEmail}
                  </span>
                </div>
                <p className="text-sm">{appointment.patientPhone}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {getTypeBadge(appointment.type)}
                {getStatusBadge(appointment.status)}
                {getPaymentBadge(appointment.isPaid)}
              </div>

              <div className="flex justify-between items-center pt-2 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Consultation Fee
                  </p>
                  <p className="font-medium">
                    ৳{appointment.consultationFee}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground text-right">
                    Problem
                  </p>
                  <p className="text-sm truncate max-w-[150px]">
                    {appointment.patientProblem}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {data.length === 0 && (
          <div className="border rounded-lg p-8 text-center">
            <p className="text-muted-foreground">
              No appointments found.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
