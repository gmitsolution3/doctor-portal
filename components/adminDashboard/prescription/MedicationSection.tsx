"use client";

import { Control, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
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
import { X, Pill } from "lucide-react";

interface MedicationSectionProps {
  control: Control<PrescriptionFormData>;
  index: number;
  onRemove: () => void;
}

const COMMON_MEDICATIONS = [
  "Paracetamol",
  "Ibuprofen",
  "Amoxicillin",
  "Aspirin",
  "Cetirizine",
  "Metformin",
  "Atorvastatin",
  "Levothyroxine",
  "Lisinopril",
  "Metoprolol",
  "Amlodipine",
  "Omeprazole",
  "Simvastatin",
  "Losartan",
  "Gabapentin",
  "Hydrochlorothiazide",
  "Sertraline",
  "Albuterol",
  "Fluoxetine",
  "Tramadol",
];

const DOSAGE_UNITS = ["mg", "g", "ml", "tablet", "capsule", "drop", "spray"];
const FREQUENCY_OPTIONS = [
  "Once daily",
  "Twice daily",
  "Three times daily",
  "Four times daily",
  "Every 6 hours",
  "Every 8 hours",
  "Every 12 hours",
  "As needed",
  "At bedtime",
];
const DURATION_OPTIONS = [
  "1 day",
  "3 days",
  "5 days",
  "7 days",
  "10 days",
  "14 days",
  "21 days",
  "28 days",
  "30 days",
  "Until finished",
  "As directed",
];

export default function MedicationSection({
  control,
  index,
  onRemove,
}: MedicationSectionProps) {
  const medicationName = useWatch({
    control,
    name: `medications.${index}.name`,
  });

  return (
    <div className="border rounded-lg p-4 space-y-4 relative">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Pill className="h-4 w-4 text-primary" />
          <span className="font-medium">Medication {index + 1}</span>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onRemove}
          className="h-8 w-8 p-0"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Medication Name */}
        <FormField
          control={control}
          name={`medications.${index}.name`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Medication Name *</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select or type medication" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <div className="p-2">
                    <Input
                      placeholder="Search medication..."
                      value={medicationName}
                      onChange={(e) => field.onChange(e.target.value)}
                      className="mb-2"
                    />
                  </div>
                  {COMMON_MEDICATIONS.map((med) => (
                    <SelectItem key={med} value={med}>
                      {med}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Dosage */}
        <div className="grid grid-cols-2 gap-2">
          <FormField
            control={control}
            name={`medications.${index}.dosage`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dosage *</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 500" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`medications.${index}.dosage`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Unit</FormLabel>
                <Select
                  onValueChange={(value) => {
                    const currentValue = field.value.split(" ")[0];
                    field.onChange(`${currentValue} ${value}`);
                  }}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {DOSAGE_UNITS.map((unit) => (
                      <SelectItem key={unit} value={unit}>
                        {unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Frequency */}
        <FormField
          control={control}
          name={`medications.${index}.frequency`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Frequency *</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {FREQUENCY_OPTIONS.map((freq) => (
                    <SelectItem key={freq} value={freq}>
                      {freq}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Duration */}
        <FormField
          control={control}
          name={`medications.${index}.duration`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Duration *</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {DURATION_OPTIONS.map((duration) => (
                    <SelectItem key={duration} value={duration}>
                      {duration}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      {/* Instructions */}
      <FormField
        control={control}
        name={`medications.${index}.instructions`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Special Instructions</FormLabel>
            <FormControl>
              <Textarea
                placeholder="e.g., Take with food, Avoid alcohol, etc."
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}