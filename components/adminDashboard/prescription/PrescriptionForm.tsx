"use client";

import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PrescriptionFormData } from "./PrescriptionGenerator";
import MedicationSection from "./MedicationSection";
import { Plus, Save, Loader2 } from "lucide-react";

interface PrescriptionFormProps {
  form: UseFormReturn<PrescriptionFormData>;
  onSubmit: (data: PrescriptionFormData) => void;
}

export default function PrescriptionForm({
  form,
  onSubmit,
}: PrescriptionFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const medications = form.watch("medications");

  const addMedication = () => {
    const currentMedications = form.getValues("medications");
    form.setValue("medications", [
      ...currentMedications,
      {
        id: crypto.randomUUID(),
        name: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: "",
      },
    ]);
  };

  const removeMedication = (index: number) => {
    const currentMedications = form.getValues("medications");
    if (currentMedications.length > 1) {
      form.setValue(
        "medications",
        currentMedications.filter((_, i) => i !== index),
      );
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Patient Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            control={control}
            name="patientName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Patient Name *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter patient name"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="patientAge"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Age *</FormLabel>
                <FormControl>
                  <Input placeholder="Age" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            key={form.watch("patientGender")}
            control={control}
            name="patientGender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender *</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Diagnosis */}
        <FormField
          control={control}
          name="diagnosis"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Diagnosis *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter diagnosis"
                  className="min-h-[80px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Medications */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <FormLabel>Medications *</FormLabel>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addMedication}
              className="gap-2 text-paragraph-primary"
            >
              <Plus className="h-4 w-4" />
              Add Medication
            </Button>
          </div>

          {medications.map((_, index) => (
            <MedicationSection
              key={index}
              control={control}
              index={index}
              onRemove={() => removeMedication(index)}
            />
          ))}
        </div>

        {/* Additional Notes */}
        <FormField
          control={control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Notes</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter any additional notes or instructions"
                  className="min-h-[60px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Doctor Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            key={form.watch("doctorName")}
            control={control}
            name="doctorName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Doctor's Name *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter doctor's name"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date *</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Follow-up */}
        <FormField
          control={control}
          name="followUpDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Follow-up Date (Optional)</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <div className="flex gap-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="gap-2"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Generate Prescription
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={isSubmitting}
            className="text-paragraph-primary"
          >
            Clear Form
          </Button>
        </div>
      </form>
    </Form>
  );
}
