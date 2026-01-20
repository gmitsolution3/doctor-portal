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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Trash2, Power } from "lucide-react";
import { usePatchToggleDateAvailability } from "@/hooks/adminDashboard/timeSchedule/usePatchToggleDateAvailability";
import { useDeleteDateAvailability } from "@/hooks/adminDashboard/timeSchedule/useDeleteDateAvailability";
import { toast } from "sonner";
import { mutate } from "swr";

interface Appointment {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  type: string;
  isActive: boolean;
  createdAt: string;
}

interface Props {
  data: Appointment[];
}

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${m.toString().padStart(2, "0")} ${period}`;
}

function ActionMenu({ item, onToggle, onDelete }: any) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => onToggle(item._id, item.type)}
        >
          <Power className="mr-2 h-4 w-4" />
          {item.isActive ? "Disable" : "Enable"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => onDelete(item._id, item.type)}
          className="text-red-600"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function TimeScheduleTable({ data }: Props) {
  const { toggleAvailability } = usePatchToggleDateAvailability();
  const { deleteAvailability } = useDeleteDateAvailability();

  const handleToggleStatus = async (id: string, type: string) => {
    const res = await toggleAvailability({ id });
    res.success
      ? (toast.success(res.message),
        mutate(`/doctor-availability/all-dates?type=${type}`))
      : toast.error("Failed to update status");
  };

  const handleDelete = async (id: string, type: string) => {
    const res = await deleteAvailability({ id });
    res.success
      ? (toast.success(res.message),
        mutate(`/doctor-availability/all-dates?type=${type}`))
      : toast.error("Failed to delete");
  };

  const columns: ColumnDef<Appointment>[] = [
    {
      accessorKey: "date",
      header: "Date",
      cell: ({ row }) =>
        new Date(row.getValue("date")).toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
    },
    {
      accessorKey: "startTime",
      header: "Start",
      cell: ({ row }) => formatTime(row.getValue("startTime")),
    },
    {
      accessorKey: "endTime",
      header: "End",
      cell: ({ row }) => formatTime(row.getValue("endTime")),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => {
        const type = row.getValue("type") as string;
        return (
          <span className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                type === "OFFLINE" ? "bg-blue-500" : "bg-green-500"
              }`}
            />
            {type}
          </span>
        );
      },
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }) => (
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${
            row.getValue("isActive")
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {row.getValue("isActive") ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <ActionMenu
          item={row.original}
          onToggle={handleToggleStatus}
          onDelete={handleDelete}
        />
      ),
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <div className="hidden sm:block rounded-md border overflow-x-auto">
        <Table className="min-w-[800px]">
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((header) => (
                  <TableHead key={header.id}>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext(),
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="sm:hidden space-y-4">
        {data.map((item) => (
          <div
            key={item._id}
            className="border rounded-lg p-4 space-y-2"
          >
            <div className="flex justify-between items-center">
              <p className="font-semibold">
                {new Date(item.date).toDateString()}
              </p>
              <ActionMenu
                item={item}
                onToggle={handleToggleStatus}
                onDelete={handleDelete}
              />
            </div>

            <div className="text-sm text-muted-foreground">
              {formatTime(item.startTime)} –{" "}
              {formatTime(item.endTime)}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">{item.type}</span>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  item.isActive
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {item.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
