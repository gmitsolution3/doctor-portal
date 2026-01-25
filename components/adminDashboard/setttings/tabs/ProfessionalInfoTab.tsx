import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";

interface ProfessionalInfoTabProps {
  form: UseFormReturn<any>;
}

export default function ProfessionalInfoTab({
  form,
}: ProfessionalInfoTabProps) {
  const qualifications = form.watch("qualifications") || [];

  const addQualification = () => {
    form.setValue("qualifications", [...qualifications, ""]);
  };

  const removeQualification = (index: number) => {
    form.setValue(
      "qualifications",
      qualifications.filter((_: string, i: number) => i !== index),
    );
  };

  const updateQualification = (index: number, value: string) => {
    const updated = [...qualifications];
    updated[index] = value;
    form.setValue("qualifications", updated);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="specialization"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Specialization</FormLabel>
              <FormControl>
                <Input placeholder="Neurologist" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="designation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Designation</FormLabel>
              <FormControl>
                <Input
                  placeholder="Professor & Consultant"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="department"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Department</FormLabel>
              <FormControl>
                <Input placeholder="Neurology" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="hospital"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hospital</FormLabel>
              <FormControl>
                <Input placeholder="Hospital Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="experience"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Experience (Years)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min="0"
                  placeholder="15"
                  {...field}
                  onChange={(e) =>
                    field.onChange(parseInt(e.target.value))
                  }
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="space-y-2">
        <FormLabel>Qualifications</FormLabel>
        <div className="space-y-2">
          {qualifications.map((qual: string, index: number) => (
            <div key={index} className="flex items-center space-x-2">
              <Input
                value={qual}
                onChange={(e) =>
                  updateQualification(index, e.target.value)
                }
                placeholder="MBBS (BSMMU)"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => removeQualification(index)}
                className="text-paragraph-primary"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={addQualification}
            className="text-paragraph-primary"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Qualification
          </Button>
        </div>
        <FormMessage>
          {(() => {
            const err = form.formState.errors.qualifications as any;
            if (!err) return null;
            if (Array.isArray(err)) {
              const msgs = err.map((e: any) => e?.message ?? e).filter(Boolean);
              return msgs.length ? msgs.join(", ") : null;
            }
            if (typeof err === "string") return err;
            return err?.message ?? JSON.stringify(err);
          })()}
        </FormMessage>
      </div>
    </div>
  );
}
