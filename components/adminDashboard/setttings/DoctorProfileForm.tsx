"use client";

import { forwardRef, useImperativeHandle } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Stepper, StepperItem } from "@/components/ui/stepper";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";
import { formSchema } from "./dortorFormSchema";
import { IDoctorProfile } from "@/types";
import BasicInfoTab from "./tabs/BasicInfoTab";
import ProfessionalInfoTab from "./tabs/ProfessionalInfoTab";
import LocationTab from "./tabs/LocationTab";
import ScheduleTab from "./tabs/ScheduleTab";
import SocialMediaTab from "./tabs/SocialMediaTab";
import { usePatchUpdateDoctorProfile } from "@/hooks/adminDashboard/profile/usePatchUpdateDoctorProfile";
import { usePostCreateDoctorProfile } from "@/hooks/adminDashboard/profile/usePostCreateDoctorProfile";
import { toast } from "sonner";
import { mutate } from "swr";

export interface DoctorProfileFormRef {
  submit: () => void;
}

interface DoctorFormProps {
  doctor?: IDoctorProfile;
  onSuccess?: () => void;
}

const DoctorProfileForm = forwardRef<
  DoctorProfileFormRef,
  DoctorFormProps
>(({ doctor, onSuccess }, ref) => {
  const [activeTab, setActiveTab] = useState("basic");
  const [currentStep, setCurrentStep] = useState(0);

  const { updateDoctorProfile } = usePatchUpdateDoctorProfile();
  const { createDoctorProfile } = usePostCreateDoctorProfile();

  const steps = [
    { id: "basic", label: "Basic Info" },
    { id: "professional", label: "Professional" },
    { id: "location", label: "Locations" },
    { id: "schedule", label: "Schedule" },
    { id: "social", label: "Social Media" },
  ];

  const defaultValues: z.infer<typeof formSchema> = {
    name: doctor?.name ?? "",
    email: doctor?.email ?? "",
    contactNumber: doctor?.contactNumber ?? "",
    photoUrl: doctor?.photoUrl ?? "",
    bio: doctor?.bio ?? "",
    specialization: doctor?.specialization ?? "",
    qualifications: doctor?.qualifications ?? [],
    designation: doctor?.designation ?? "",
    department: doctor?.department ?? "",
    hospital: doctor?.hospital ?? "",
    experience: doctor?.experience ?? 0,
    startTime: doctor?.startTime ?? "",
    endTime: doctor?.endTime ?? "",
    consultationFee: doctor?.consultationFee ?? 0,
    sessionDuration: doctor?.sessionDuration ?? 30,
    locations: doctor?.locations ?? [],
    socialProfiles: {
      facebook: doctor?.socialProfiles?.facebook ?? "",
      linkedin: doctor?.socialProfiles?.linkedin ?? "",
      instagram: doctor?.socialProfiles?.instagram ?? "",
      twitter: doctor?.socialProfiles?.twitter ?? "",
    },
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setCurrentStep(steps.findIndex((step) => step.id === value));
  };

  const handleNext = () => {
    const currentIndex = steps.findIndex(
      (step) => step.id === activeTab,
    );
    if (currentIndex < steps.length - 1) {
      setActiveTab(steps[currentIndex + 1].id);
      setCurrentStep(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    const currentIndex = steps.findIndex(
      (step) => step.id === activeTab,
    );
    if (currentIndex > 0) {
      setActiveTab(steps[currentIndex - 1].id);
      setCurrentStep(currentIndex - 1);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const res = doctor?._id
        ? await updateDoctorProfile({
            id: doctor._id,
            ...values,
          })
        : await createDoctorProfile(values);

      if (res.success) {
        toast.success(res.message);
        mutate("/doctor-profile");
        onSuccess?.();
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to save doctor profile");
    }
  }

  const onInvalid = (errors: Record<string, any>) => {
    const firstKey = Object.keys(errors)[0];
    const firstError = firstKey ? errors[firstKey] : null;
    const message =
      firstError?.message ||
      "Please complete all required fields across all tabs before saving.";
    toast.error(message);
  };

  useImperativeHandle(ref, () => ({
    submit: () => form.handleSubmit(onSubmit, onInvalid)(),
  }));

  return (
    <Form {...form}>
      <form className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">
                  Edit Profile
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Complete all sections to update doctor profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex flex-col items-center space-y-3 sm:space-y-4">
                    <Avatar className="h-24 w-24 sm:h-32 sm:w-32">
                      <AvatarImage
                        src={doctor?.photoUrl}
                        alt={doctor?.name || "Doctor"}
                        className="object-cover"
                      />
                      <AvatarFallback className="text-lg sm:text-2xl">
                        {doctor?.name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("") || "DR"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                      <h3 className="text-base sm:text-lg font-semibold">
                        {doctor?.name || "New Doctor"}
                      </h3>
                      {doctor?.designation && (
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {doctor.designation}
                        </p>
                      )}
                      {doctor?.specialization && (
                        <Badge
                          variant="secondary"
                          className="mt-1 sm:mt-2 text-xs"
                        >
                          {doctor.specialization}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Separator />

                  <Stepper value={currentStep} className="w-full">
                    {steps.map((step, index) => (
                      <StepperItem
                        key={step.id}
                        step={index}
                        label={step.label}
                        onClick={() => {
                          setActiveTab(step.id);
                          setCurrentStep(index);
                        }}
                        className="cursor-pointer text-xs sm:text-sm"
                      />
                    ))}
                  </Stepper>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="px-4 sm:px-6">
                <Tabs
                  value={activeTab}
                  onValueChange={handleTabChange}
                >
                  <TabsList className="grid grid-cols-5 mb-4 gap-2">
                    {steps.map((step) => (
                      <TabsTrigger
                        key={step.id}
                        value={step.id}
                        className="text-xs sm:text-sm px-2 py-1.5 sm:px-3 sm:py-2 truncate"
                      >
                        <span className="hidden xs:inline">
                          {step.label}
                        </span>
                        <span className="xs:hidden">
                          {step.id === "basic" && "Basic"}
                          {step.id === "professional" && "Prof"}
                          {step.id === "location" && "Location"}
                          {step.id === "schedule" && "Schedule"}
                          {step.id === "social" && "Social"}
                        </span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent className="px-4 sm:px-6">
                <Tabs
                  value={activeTab}
                  onValueChange={handleTabChange}
                >
                  <TabsContent value="basic" className="space-y-4">
                    <BasicInfoTab form={form} />
                  </TabsContent>

                  <TabsContent
                    value="professional"
                    className="space-y-4"
                  >
                    <ProfessionalInfoTab form={form} />
                  </TabsContent>

                  <TabsContent value="location" className="space-y-4">
                    <LocationTab form={form} />
                  </TabsContent>

                  <TabsContent value="schedule" className="space-y-4">
                    <ScheduleTab form={form} />
                  </TabsContent>

                  <TabsContent value="social" className="space-y-4">
                    <SocialMediaTab form={form} />
                  </TabsContent>
                </Tabs>

                <div className="flex justify-between pt-4 sm:pt-6 flex-wrap gap-2 sm:gap-0">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="text-paragraph-primary text-xs sm:text-sm px-3 sm:px-4 py-2 h-9 sm:h-10"
                  >
                    Previous
                  </Button>
                  <div className="flex gap-2">
                    {currentStep < steps.length - 1 && (
                      <Button
                        type="button"
                        onClick={handleNext}
                        className="text-xs sm:text-sm px-3 sm:px-4 py-2 h-9 sm:h-10"
                      >
                        Next Step
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </Form>
  );
});

export default DoctorProfileForm;
