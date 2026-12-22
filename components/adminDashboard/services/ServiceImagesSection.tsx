"use client";

import { UseFormReturn } from "react-hook-form";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CloudinaryImageUpload } from "@/components/reusable/CloudinaryImageUpload";

interface ServiceImagesSectionProps {
  form: UseFormReturn<any>;
  isOpen: boolean;
  onToggle: () => void;
  description?: string;
}

/** Shared Service Images upload section for add and update service forms. */
export function ServiceImagesSection({
  form,
  isOpen,
  onToggle,
  description = "Upload images for different display purposes",
}: ServiceImagesSectionProps) {
  const gallery: string[] = form.watch("images.gallery") || [];

  return (
    <Card>
      <CardHeader className="bg-muted/50">
        <div className="flex items-center justify-between">
          <CardTitle>Service Images</CardTitle>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onToggle}
          >
            {isOpen ? <ChevronUp /> : <ChevronDown />}
          </Button>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <Collapsible open={isOpen}>
        <CollapsibleContent>
          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="icon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Icon Image *</FormLabel>
                    <FormControl>
                      <CloudinaryImageUpload
                        value={field.value}
                        onChange={(url) =>
                          form.setValue("icon", url, {
                            shouldValidate: true,
                          })
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="images.primary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Image *</FormLabel>
                    <FormControl>
                      <CloudinaryImageUpload
                        value={field.value}
                        onChange={(url) =>
                          form.setValue("images.primary", url, {
                            shouldValidate: true,
                          })
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="images.banner"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Banner Image</FormLabel>
                    <FormControl>
                      <CloudinaryImageUpload
                        value={field.value}
                        onChange={(url) =>
                          form.setValue("images.banner", url, {
                            shouldValidate: true,
                          })
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="images.thumbnail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thumbnail Image</FormLabel>
                    <FormControl>
                      <CloudinaryImageUpload
                        value={field.value}
                        onChange={(url) =>
                          form.setValue("images.thumbnail", url, {
                            shouldValidate: true,
                          })
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              <FormLabel>Gallery Images</FormLabel>
              <div className="space-y-4">
                {gallery.map((url, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between gap-3 rounded-lg border border-border p-3"
                  >
                    <div className="flex-1">
                      <CloudinaryImageUpload
                        value={url}
                        onChange={(uploadedUrl) => {
                          const updated = [
                            ...(form.getValues("images.gallery") || []),
                          ];
                          updated[index] = uploadedUrl;
                          form.setValue("images.gallery", updated, {
                            shouldValidate: true,
                          });
                        }}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        const updated = [
                          ...(form.getValues("images.gallery") || []),
                        ];
                        updated.splice(index, 1);
                        form.setValue("images.gallery", updated, {
                          shouldValidate: true,
                        });
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="text-paragraph-primary"
                  onClick={() => {
                    const updated = [
                      ...(form.getValues("images.gallery") || []),
                    ];
                    form.setValue("images.gallery", [...updated, ""]);
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Gallery Image
                </Button>
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
