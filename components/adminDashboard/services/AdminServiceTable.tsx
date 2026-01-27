// components/adminDashboard/services/ServicesTable.tsx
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
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Eye, Edit, Trash2, ToggleLeft, ToggleRight, ExternalLink, Users, Activity } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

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
  category: "specialty" | "department" | "diagnostic" | "treatment" | "surgery";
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

interface ServicesTableProps {
  data: IDoctorService[];
  onView?: (service: IDoctorService) => void;
  onEdit?: (service: IDoctorService) => void;
  onDelete?: (service: IDoctorService) => void;
}

function ActionMenu({ service, onView, onEdit, onDelete }: any) {
  const handleView = () => {
    if (onView) onView(service);
  };

  const handleEdit = () => {
    if (onEdit) onEdit(service);
  };

  const handleDelete = () => {
    if (onDelete) onDelete(service);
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
        <DropdownMenuItem onClick={handleView}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleEdit}>
          <Edit className="mr-2 h-4 w-4" />
          Edit Service
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleDelete}
          className="text-red-600 focus:text-red-600"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const getCategoryBadge = (category: string) => {
  const categoryConfig = {
    specialty: { color: "bg-purple-100 text-purple-800", label: "Specialty", icon: "⭐" },
    department: { color: "bg-blue-100 text-blue-800", label: "Department", icon: "🏢" },
    diagnostic: { color: "bg-green-100 text-green-800", label: "Diagnostic", icon: "🔬" },
    treatment: { color: "bg-yellow-100 text-yellow-800", label: "Treatment", icon: "💊" },
    surgery: { color: "bg-red-100 text-red-800", label: "Surgery", icon: "🔪" },
  };
  
  const config = categoryConfig[category as keyof typeof categoryConfig] || categoryConfig.specialty;
  return (
    <Badge variant="outline" className={`${config.color} border-0 text-xs`}>
      <span className="mr-1">{config.icon}</span>
      {config.label}
    </Badge>
  );
};

const getStatusBadge = (isActive: boolean) => {
  return (
    <div className="flex items-center gap-2">
      <Badge 
        variant="outline" 
        className={`border-0 ${isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
      >
        {isActive ? "Active" : "Inactive"}
      </Badge>
      <div className={`h-2 w-2 rounded-full ${isActive ? "bg-green-500" : "bg-red-500"}`} />
    </div>
  );
};

export default function ServicesTable({
  data,
  onView,
  onEdit,
  onDelete,
}: ServicesTableProps) {
  // Define columns for desktop
  const columns: ColumnDef<IDoctorService>[] = [
    {
      accessorKey: "title",
      header: "Service",
      cell: ({ row }) => {
        const service = row.original;
        return (
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border">
              {service.images?.thumbnail ? (
                <Image
                  src={service.images.thumbnail}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              ) : (
                <div className="flex items-center justify-center h-full w-full bg-gray-100 text-gray-400">
                  <Activity className="h-6 w-6" />
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="font-medium">{service.title}</span>
              <span className="text-sm text-muted-foreground truncate max-w-[200px]">
                {service.shortDescription}
              </span>
              <div className="flex items-center gap-2 mt-1">
                {getCategoryBadge(service.category)}
                <span className="text-xs text-muted-foreground">
                  Order: {service.order}
                </span>
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "slug",
      header: "Slug & Stats",
      cell: ({ row }) => {
        const service = row.original;
        return (
          <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-2">
              <code className="relative rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm font-semibold text-gray-900">
                /{service.slug}
              </code>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(`/my-services/${service._id}`, '_blank')}
                className="h-6 w-6 p-0"
              >
                <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3 text-blue-500" />
                <span>{service.stats.patientsTreated}+</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-green-600 font-medium">{service.stats.successRate}%</span>
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "doctors",
      header: "Doctors",
      cell: ({ row }) => {
        const doctors = row.getValue("doctors") as string[];
        return (
          <div className="flex items-center">
            {doctors?.length > 0 ? (
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-0">
                <Users className="h-3 w-3 mr-1" />
                {doctors.length} {doctors.length === 1 ? "Doctor" : "Doctors"}
              </Badge>
            ) : (
              <span className="text-sm text-muted-foreground">No doctors</span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "consultationInfo",
      header: "Consultation",
      cell: ({ row }) => {
        const consultationInfo = row.getValue("consultationInfo") as ConsultationInfo;
        return (
          <div className="text-sm">
            <div className="font-medium">{consultationInfo?.duration}</div>
            <div className="text-muted-foreground">Follow-up: {consultationInfo?.followUp}</div>
          </div>
        );
      },
    },
    {
      accessorKey: "features",
      header: "Features",
      cell: ({ row }) => {
        const features = row.getValue("features") as ServiceFeature[];
        return (
          <div className="max-w-[150px]">
            <div className="text-sm line-clamp-2">
              {features?.slice(0, 2).map(f => f.title).join(", ")}
              {features?.length > 2 && ` +${features?.length - 2} more`}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }) => {
        const isActive = row.getValue("isActive") as boolean;
        return getStatusBadge(isActive);
      },
    },
    {
      accessorKey: "updatedAt",
      header: "Last Updated",
      cell: ({ row }) => {
        const date = new Date(row.getValue("updatedAt"));
        return (
          <div className="flex flex-col text-sm">
            <span className="text-muted-foreground">
              {format(date, "MM dd")}
            </span>
            <span className="text-xs text-gray-500">
              {format(date, "hh:mm a")}
            </span>
          </div>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const service = row.original;
        return (
          <ActionMenu
            service={service}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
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
        <Table className="min-w-[1200px]">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table?.getRowModel()?.rows?.length ? (
              table?.getRowModel()?.rows?.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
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
                  No services found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards - shown on small screens */}
      <div className="sm:hidden space-y-4">
        {data.map((service) => {
          const doctorsCount = service.doctors?.length || 0;
          const features = service.features || [];
          
          return (
            <div
              key={service._id}
              className="border rounded-lg p-4 space-y-3"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border">
                    {service.images?.thumbnail ? (
                      <Image
                        src={service.images.thumbnail}
                        alt={service.title}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full w-full bg-gray-100 text-gray-400">
                        <Activity className="h-6 w-6" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium">{service.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {getCategoryBadge(service.category)}
                      <span className="text-xs text-muted-foreground">
                        Order: {service.order}
                      </span>
                    </div>
                  </div>
                </div>
                <ActionMenu
                  service={service}
                  onView={onView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </div>

              <p className="text-sm text-muted-foreground">
                {service.shortDescription}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <code className="relative rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs text-gray-900">
                    /{service.slug}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(`/my-services/${service._id}`, '_blank')}
                    className="h-5 w-5 p-0"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
                {getStatusBadge(service.isActive)}
              </div>

              <div className="grid grid-cols-2 gap-4 py-2 border-y">
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground">Consultation</div>
                  <div className="font-medium text-sm">{service.consultationInfo?.duration}</div>
                  <div className="text-xs text-muted-foreground">
                    Follow-up: {service.consultationInfo?.followUp}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground">Doctors</div>
                  <div className="flex items-center">
                    {doctorsCount > 0 ? (
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-0 text-xs">
                        <Users className="h-3 w-3 mr-1" />
                        {doctorsCount} {doctorsCount === 1 ? "Doctor" : "Doctors"}
                      </Badge>
                    ) : (
                      <span className="text-sm text-muted-foreground">No doctors</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3 text-blue-500" />
                    <span>{service.stats.patientsTreated}+ patients</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-green-600 font-medium">{service.stats.successRate}% success</span>
                  </div>
                </div>
                
                <div className="text-right text-xs text-gray-500">
                  <div>Updated {format(new Date(service.updatedAt), "MM/dd")}</div>
                  <div>{format(new Date(service.updatedAt), "hh:mm a")}</div>
                </div>
              </div>

              {features.length > 0 && (
                <div className="pt-2 border-t">
                  <div className="text-xs text-muted-foreground mb-1">Features</div>
                  <div className="text-sm line-clamp-2">
                    {features.slice(0, 2).map(f => f.title).join(", ")}
                    {features.length > 2 && ` +${features.length - 2} more`}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        
        {data.length === 0 && (
          <div className="border rounded-lg p-8 text-center">
            <p className="text-muted-foreground">No services found.</p>
          </div>
        )}
      </div>
    </>
  );
}