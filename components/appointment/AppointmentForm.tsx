import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import { CalendarIcon, ArrowRight } from "lucide-react";
import { appointmentSchema } from "./appointment.schema";
import Swal from "sweetalert2";
import { mutate } from "swr";

export default function AppointmentForm({
  onBook,
  isBookAppointmentLoading,
}: {
  onBook: (data: any) => Promise<{ success?: boolean } | any>;
  isBookAppointmentLoading: boolean;
}) {
  const form = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientName: "",
      patientGender: undefined,
      patientDateOfBirth: undefined,
      patientPhone: "",
      patientEmail: "",
      patientProblem: "",
    },
  });

  const onSubmit = async (data: any) => {
    try {
      const formattedData = {
        ...data,
        patientDateOfBirth: format(
          data.patientDateOfBirth,
          "yyyy-MM-dd",
        ),
      };

      const res = await onBook(formattedData);

      if (res?.success) {
        console.log(res);
        Swal.fire({
          title: "Success",
          text: res.message || "Appointment booked successfully!",
          icon: "success",
        });

        form.reset();

        mutate([
          "doctor-time-slots",
          res.data.date,
          res.data.type,
          res.data.startTime,
          res.data.endTime,
        ]);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      
      const err = error as any;
      const message =
        err?.response?.data?.message ??
        (error instanceof Error ? error.message : String(error));

      Swal.fire({
        title: "Oops...",
        text: message || "Something went wrong!",
        icon: "error",
      });
    }
  };

  return (
    <div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5">
          <h1 className="text-2xl font-bold text-heading-primary">
            Book Your Appointment
          </h1>
          <p className="text-paragraph-secondary mt-2">
            Fill in your details to schedule a consultation
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="p-5 space-y-8"
          >
            {/* Personal Information Section */}
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-2">
                <h2 className="text-lg font-semibold text-slate-900">
                  Personal Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Patient Name */}
                <FormField
                  control={form.control}
                  name="patientName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-slate-700">
                        Patient Name{" "}
                        <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="John Doe"
                          className="h-11 bg-slate-50 border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                {/* Gender */}
                <FormField
                  control={form.control}
                  name="patientGender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-slate-700">
                        Gender <span className="text-red-500">*</span>
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl className="w-full p-5">
                          <SelectTrigger className="h-13 bg-slate-50 border-slate-200 ">
                            <SelectValue placeholder="Male" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">
                            Female
                          </SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                {/* Date of Birth */}
                <FormField
                  control={form.control}
                  name="patientDateOfBirth"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="text-sm font-medium text-slate-700 mb-2">
                        Date of Birth
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className="h-11 bg-slate-50 border-slate-200 hover:bg-slate-100 justify-start text-left font-normal text-paragraph-secondary"
                            >
                              {field.value ? (
                                format(field.value, "dd-MM-yyyy")
                              ) : (
                                <span className="text-paragraph-secondary">
                                  25-07-1997
                                </span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            captionLayout="dropdown"
                            fromYear={1900}
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() ||
                              date < new Date("1900-01-01")
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                {/* Contact Number */}
                <FormField
                  control={form.control}
                  name="patientPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-slate-700">
                        Contact Number{" "}
                        <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="01625706129"
                          className="h-11 bg-slate-50 border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                {/* Email Address */}
                <FormField
                  control={form.control}
                  name="patientEmail"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel className="text-sm font-medium text-slate-700">
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john.doe@example.com"
                          className="h-11 bg-slate-50 border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Appointment Details Section */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Patient Problem */}
                <FormField
                  control={form.control}
                  name="patientProblem"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel className="text-sm font-medium text-slate-700">
                        Describe Your Problem{" "}
                        <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Please describe your symptoms or reason for visit..."
                          className="min-h-[120px] bg-slate-50 border-slate-200 focus:border-teal-500 focus:ring-teal-500 resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-start pt-4">
              <Button
                disabled={isBookAppointmentLoading}
                type="submit"
                className="font-semibold px-8 h-12 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 w-full"
              >
                {isBookAppointmentLoading ? (
                  <>
                    <Spinner className="w-5 h-5 text-white" />
                    Booking...
                  </>
                ) : (
                  <>
                    Book Appointment
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
