"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  serviceFormSchema,
  ServiceFormValues,
} from "./service.schema";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Shadcn UI Components
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  X,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Loader2,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { mutate } from "swr";
import { useGetServiceById } from "@/hooks/adminDashboard/service/useGetServiceById";
import { useParams } from "next/navigation";
import { usePatchUpdateService } from "./../../../../../../hooks/adminDashboard/service/usePatchUpdateService";

const CATEGORIES = [
  { value: "specialty", label: "Specialty" },
  { value: "department", label: "Department" },
  { value: "diagnostic", label: "Diagnostic" },
  { value: "treatment", label: "Treatment" },
  { value: "surgery", label: "Surgery" },
];

const ICONS = [
  "brain",
  "heart",
  "bone",
  "eye",
  "tooth",
  "stethoscope",
  "syringe",
  "pill",
  "microscope",
  "thermometer",
];

export default function UpdateServiceForm() {
  const router = useRouter();
  const [currentConditions, setCurrentConditions] = useState("");
  const [currentKeyword, setCurrentKeyword] = useState("");
  const [openSections, setOpenSections] = useState<
    Record<string, boolean>
  >({
    basic: true,
    images: false,
    features: false,
    conditions: false,
    procedures: false,
    stats: false,
    meta: false,
    faqs: false,
    consultation: false,
    settings: false,
  });

  const { id } = useParams<{ id: string }>();

  // Fetch existing service data
  const { data: serviceData, isLoading: isServiceLoading } =
    useGetServiceById(id);

  const { updateService } = usePatchUpdateService();

  const form = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceFormSchema) as any,
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      shortDescription: "",
      detailedDescription: "",
      icon: "",
      images: {
        primary: "",
        banner: "",
        thumbnail: "",
        gallery: [],
      },
      features: [],
      conditionsTreated: [],
      procedures: [],
      doctors: [],
      stats: {
        successRate: "0",
        patientsTreated: "0",
        yearsExperience: "0",
        satisfactionRate: "0",
        specialists: "",
      },
      meta: {
        keywords: [],
        seoTitle: "",
        seoDescription: "",
      },
      faqs: [],
      consultationInfo: {
        duration: "",
        preparation: "",
        followUp: "",
        emergencyContact: "",
      },
      isActive: true,
      order: 0,
      category: "specialty",
    },
  });

  // Field arrays for dynamic fields
  const {
    fields: featureFields,
    append: appendFeature,
    remove: removeFeature,
  } = useFieldArray({
    control: form.control,
    name: "features",
  });

  const {
    fields: procedureFields,
    append: appendProcedure,
    remove: removeProcedure,
  } = useFieldArray({
    control: form.control,
    name: "procedures",
  });

  const {
    fields: faqFields,
    append: appendFaq,
    remove: removeFaq,
  } = useFieldArray({
    control: form.control,
    name: "faqs",
  });

  console.log(serviceData);

  // Load existing service data into form
  useEffect(() => {
    if (serviceData) {
      // Convert the service data to match the form schema
      const formData = {
        title: serviceData.title || "",
        slug: serviceData.slug || "",
        description: serviceData.description || "",
        shortDescription: serviceData.shortDescription || "",
        detailedDescription: serviceData.detailedDescription || "",
        icon: serviceData.icon || "",
        images: {
          primary: serviceData.images?.primary || "",
          banner: serviceData.images?.banner || "",
          thumbnail: serviceData.images?.thumbnail || "",
          gallery: serviceData.images?.gallery || [],
        },
        features: serviceData.features || [],
        conditionsTreated: serviceData.conditionsTreated || [],
        procedures: serviceData.procedures || [],
        doctors: serviceData.doctors || [],
        stats: {
          successRate: serviceData.stats?.successRate || "0",
          patientsTreated: serviceData.stats?.patientsTreated || "0",
          yearsExperience: serviceData.stats?.yearsExperience || "0",
          satisfactionRate:
            serviceData.stats?.satisfactionRate || "0",
          specialists: serviceData.stats?.specialists || "",
        },
        meta: {
          keywords: serviceData.meta?.keywords || [],
          seoTitle: serviceData.meta?.seoTitle || "",
          seoDescription: serviceData.meta?.seoDescription || "",
        },
        faqs: serviceData.faqs || [],
        consultationInfo: {
          duration: serviceData.consultationInfo?.duration || "",
          preparation:
            serviceData.consultationInfo?.preparation || "",
          followUp: serviceData.consultationInfo?.followUp || "",
          emergencyContact:
            serviceData.consultationInfo?.emergencyContact || "",
        },
        isActive: serviceData.isActive ?? true,
        order: serviceData.order || 0,
        category: serviceData.category || "specialty",
      };

      form.reset(formData);
    }
  }, [serviceData, form]);

  const onSubmit = async (data: ServiceFormValues) => {
    try {
      console.log(data);
      const payload = {
        _id: id!,
        title: data.title,
        slug: data.slug,
        description: data.description,
        shortDescription: data.shortDescription,
        detailedDescription: data.detailedDescription,
        icon: data.icon,
        images: {
          primary: data.images?.primary ?? "",
          banner: data.images?.banner ?? "",
          thumbnail: data.images?.thumbnail ?? "",
          gallery: data.images?.gallery ?? [],
        },
        features: data.features ?? [],
        conditionsTreated: data.conditionsTreated ?? [],
        procedures: data.procedures ?? [],
        doctors: data.doctors ?? [],
        stats: {
          successRate: data.stats?.successRate ?? "0",
          patientsTreated: data.stats?.patientsTreated ?? "0",
          yearsExperience: data.stats?.yearsExperience ?? "0",
          satisfactionRate: data.stats?.satisfactionRate ?? "0",
          specialists: data.stats?.specialists ?? "",
        },
        meta: {
          keywords: data.meta?.keywords ?? [],
          seoTitle: data.meta?.seoTitle ?? "",
          seoDescription: data.meta?.seoDescription ?? "",
        },
        faqs: data.faqs ?? [],
        consultationInfo: {
          duration: data.consultationInfo?.duration ?? "",
          preparation: data.consultationInfo?.preparation ?? "",
          followUp: data.consultationInfo?.followUp ?? "",
          emergencyContact:
            data.consultationInfo?.emergencyContact ?? "",
        },
        isActive: data.isActive ?? true,
        order: data.order ?? 0,
        category: data.category ?? "specialty",
      };

      const res = await updateService(payload);

      if (res.success) {
        toast.success(res.message);
        mutate("/doctor-service");
        router.push("/admin/services");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update service. Please try again.");
    }
  };

  const addCondition = () => {
    if (currentConditions.trim()) {
      const currentConditionsTreated = form.getValues(
        "conditionsTreated",
      );
      form.setValue("conditionsTreated", [
        ...currentConditionsTreated,
        currentConditions.trim(),
      ]);
      setCurrentConditions("");
    }
  };

  const removeCondition = (index: number) => {
    const currentConditionsTreated = form.getValues(
      "conditionsTreated",
    );
    form.setValue(
      "conditionsTreated",
      currentConditionsTreated.filter((_, i) => i !== index),
    );
  };

  const addKeyword = () => {
    if (currentKeyword.trim()) {
      const currentKeywords = form.getValues("meta.keywords");
      form.setValue("meta.keywords", [
        ...currentKeywords,
        currentKeyword.trim(),
      ]);
      setCurrentKeyword("");
    }
  };

  const removeKeyword = (index: number) => {
    const currentKeywords = form.getValues("meta.keywords");
    form.setValue(
      "meta.keywords",
      currentKeywords.filter((_, i) => i !== index),
    );
  };

  const generateSlug = () => {
    const title = form.getValues("title");
    if (title) {
      const slug = title
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, "-");
      form.setValue("slug", slug);
    }
  };

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  if (isServiceLoading) {
    return (
      <div className="container mx-auto py-6 max-w-6xl">
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-2">Loading service data...</span>
        </div>
      </div>
    );
  }

  /* if (error) {
    return (
      <div className="container mx-auto py-6 max-w-6xl">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold text-destructive">
                Error Loading Service
              </h3>
              <p className="text-muted-foreground mt-2">
                Failed to load service data. Please try again.
              </p>
              <Button
                onClick={() => router.back()}
                variant="outline"
                className="mt-4"
              >
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  } */

  return (
    <div className="container mx-auto py-6 max-w-6xl">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Update Service
            </h1>
            <p className="text-muted-foreground mt-2">
              Edit the service details below
            </p>
          </div>
          <Badge variant="outline" className="text-sm">
            ID: {id?.slice(0, 8)}...
          </Badge>
        </div>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8"
        >
          {/* Basic Information Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Basic Information</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("basic")}
                >
                  {openSections.basic ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Edit the fundamental details about the service
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.basic}>
              <CollapsibleContent>
                <CardContent className="pt-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Title *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Neurology Consultation"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            The main title of the service (max 100
                            characters)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-2">
                      <FormField
                        control={form.control}
                        name="slug"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Slug *</FormLabel>
                            <div className="flex gap-2">
                              <FormControl>
                                <Input
                                  placeholder="neurology-consultation"
                                  {...field}
                                />
                              </FormControl>
                              <Button
                                type="button"
                                variant="outline"
                                onClick={generateSlug}
                                className="text-paragraph-primary"
                              >
                                Regenerate
                              </Button>
                            </div>
                            <FormDescription>
                              URL-friendly identifier (lowercase,
                              hyphens, no spaces)
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      key={form.watch("category")}
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category *</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {CATEGORIES.map((category) => (
                                <SelectItem
                                  key={category.value}
                                  value={category.value}
                                >
                                  {category.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="shortDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Short Description *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Brief description (max 150 characters)"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          A concise summary displayed in listings
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Detailed description of the service (max 200 characters)"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Medium-length description for service cards
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="detailedDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Detailed Description *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Comprehensive description of the service"
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Full, detailed description for the service
                          page
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* Images Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Service Images</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("images")}
                >
                  {openSections.images ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Edit image URLs for different display purposes
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.images}>
              <CollapsibleContent>
                <CardContent className="pt-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="icon"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Icon Image URL *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://example.com/image.jpg"
                              {...field}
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
                          <FormLabel>Primary Image URL *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://example.com/image.jpg"
                              {...field}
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
                          <FormLabel>Banner Image URL</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://example.com/banner.jpg"
                              {...field}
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
                          <FormLabel>Thumbnail Image URL</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://example.com/thumbnail.jpg"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-4">
                    <FormLabel>Gallery Images</FormLabel>
                    <div className="space-y-2">
                      {form
                        .watch("images.gallery")
                        .map((url, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2"
                          >
                            <Input
                              value={url}
                              onChange={(e) => {
                                const gallery = [
                                  ...form.getValues("images.gallery"),
                                ];
                                gallery[index] = e.target.value;
                                form.setValue(
                                  "images.gallery",
                                  gallery,
                                );
                              }}
                              placeholder="https://example.com/gallery-image.jpg"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                const gallery = [
                                  ...form.getValues("images.gallery"),
                                ];
                                gallery.splice(index, 1);
                                form.setValue(
                                  "images.gallery",
                                  gallery,
                                );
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
                          const gallery = [
                            ...form.getValues("images.gallery"),
                          ];
                          form.setValue("images.gallery", [
                            ...gallery,
                            "",
                          ]);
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

          {/* Features Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Service Features</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("features")}
                >
                  {openSections.features ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Edit or add key features of this service
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.features}>
              <CollapsibleContent>
                <CardContent className="pt-6 space-y-6">
                  {featureFields.map((field, index) => (
                    <div
                      key={field.id}
                      className="space-y-4 p-4 border rounded-lg"
                    >
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium">
                          Feature {index + 1}
                        </h4>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFeature(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name={`features.${index}.title`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Title *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Advanced Technology"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name={`features.${index}.icon`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Icon</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                value={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select icon" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {ICONS.map((icon) => (
                                    <SelectItem
                                      key={icon}
                                      value={icon}
                                    >
                                      {icon}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name={`features.${index}.description`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Description *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Describe this feature..."
                                className="min-h-[80px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="text-paragraph-primary"
                    onClick={() =>
                      appendFeature({
                        title: "",
                        description: "",
                        icon: "brain",
                      })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Feature
                  </Button>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* Conditions Treated Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Conditions Treated</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("conditions")}
                >
                  {openSections.conditions ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Edit or add medical conditions treated by this service
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.conditions}>
              <CollapsibleContent>
                <CardContent className="pt-6 space-y-6">
                  <div className="flex gap-2">
                    <Input
                      value={currentConditions}
                      onChange={(e) =>
                        setCurrentConditions(e.target.value)
                      }
                      placeholder="e.g., Migraine, Epilepsy"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCondition();
                        }
                      }}
                    />
                    <Button type="button" onClick={addCondition}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {form
                      .watch("conditionsTreated")
                      .map((condition, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="gap-1"
                        >
                          {condition}
                          <button
                            type="button"
                            onClick={() => removeCondition(index)}
                            className="ml-1 hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* Procedures Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Procedures</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("procedures")}
                >
                  {openSections.procedures ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Edit or add medical procedures offered in this service
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.procedures}>
              <CollapsibleContent>
                <CardContent className="pt-6 space-y-6">
                  {procedureFields.map((field, index) => (
                    <div
                      key={field.id}
                      className="space-y-4 p-4 border rounded-lg"
                    >
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium">
                          Procedure {index + 1}
                        </h4>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeProcedure(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name={`procedures.${index}.name`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Name *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="EEG Test"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name={`procedures.${index}.duration`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Duration *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="30-45 minutes"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name={`procedures.${index}.description`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Description *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Describe the procedure..."
                                className="min-h-[80px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`procedures.${index}.preparation`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Preparation Instructions
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Any special preparation needed..."
                                className="min-h-[60px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="text-paragraph-primary"
                    onClick={() =>
                      appendProcedure({
                        name: "",
                        description: "",
                        duration: "",
                        preparation: "",
                      })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Procedure
                  </Button>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* Statistics Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Service Statistics</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("stats")}
                >
                  {openSections.stats ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Update success metrics and statistics
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.stats}>
              <CollapsibleContent>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="stats.successRate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Success Rate (%)</FormLabel>
                          <FormControl>
                            <Input placeholder="95" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="stats.patientsTreated"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Patients Treated</FormLabel>
                          <FormControl>
                            <Input placeholder="1000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="stats.yearsExperience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Years Experience</FormLabel>
                          <FormControl>
                            <Input placeholder="10" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="stats.satisfactionRate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Satisfaction Rate (%)</FormLabel>
                          <FormControl>
                            <Input placeholder="98" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="stats.specialists"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Specialists</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="5 Certified Specialists"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* Consultation Information */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Consultation Information</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("consultation")}
                >
                  {openSections.consultation ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Update consultation details
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.consultation}>
              <CollapsibleContent>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="consultationInfo.duration"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Duration *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="30-60 minutes"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="consultationInfo.followUp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Follow-up *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="1-2 weeks after treatment"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="consultationInfo.preparation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preparation</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Bring medical records, fast for 8 hours..."
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="consultationInfo.emergencyContact"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Emergency Contact</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="+1-234-567-8900"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* FAQs Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Frequently Asked Questions</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("faqs")}
                >
                  {openSections.faqs ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Edit or add common questions and answers
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.faqs}>
              <CollapsibleContent>
                <CardContent className="pt-6 space-y-6">
                  {faqFields.map((field, index) => (
                    <div
                      key={field.id}
                      className="space-y-4 p-4 border rounded-lg"
                    >
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium">
                          FAQ {index + 1}
                        </h4>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFaq(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <FormField
                        control={form.control}
                        name={`faqs.${index}.question`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Question *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="What is the recovery time?"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`faqs.${index}.answer`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Answer *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Provide detailed answer..."
                                className="min-h-[80px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="text-paragraph-primary"
                    onClick={() =>
                      appendFaq({ question: "", answer: "" })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add New FAQ
                  </Button>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* SEO/Meta Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>SEO & Meta Information</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("meta")}
                >
                  {openSections.meta ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
              <CardDescription>
                Update search engine optimization details
              </CardDescription>
            </CardHeader>
            <Collapsible open={openSections.meta}>
              <CollapsibleContent>
                <CardContent className="pt-6 space-y-6">
                  <FormField
                    control={form.control}
                    name="meta.seoTitle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>SEO Title</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Best Neurology Consultation | Medical Center"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Will auto-generate if left blank
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="meta.seoDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>SEO Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Meta description for search engines"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Will use short description if left blank
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="space-y-4">
                    <FormLabel>Keywords</FormLabel>
                    <div className="flex gap-2">
                      <Input
                        value={currentKeyword}
                        onChange={(e) =>
                          setCurrentKeyword(e.target.value)
                        }
                        placeholder="neurology, brain health, consultation"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addKeyword();
                          }
                        }}
                      />
                      <Button type="button" onClick={addKeyword}>
                        Add
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {form
                        .watch("meta.keywords")
                        .map((keyword, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="gap-1"
                          >
                            {keyword}
                            <button
                              type="button"
                              onClick={() => removeKeyword(index)}
                              className="ml-1 hover:text-destructive"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* Settings Section */}
          <Card>
            <CardHeader className="bg-muted/50">
              <div className="flex items-center justify-between">
                <CardTitle>Settings</CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection("settings")}
                >
                  {openSections.settings ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </Button>
              </div>
            </CardHeader>
            <Collapsible open={openSections.settings}>
              <CollapsibleContent>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="order"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Display Order</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min="0"
                              {...field}
                              onChange={(e) =>
                                field.onChange(
                                  parseInt(e.target.value) || 0,
                                )
                              }
                            />
                          </FormControl>
                          <FormDescription>
                            Lower numbers appear first
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="isActive"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Active Status
                            </FormLabel>
                            <FormDescription>
                              Make this service visible to users
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={false}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                if (serviceData) {
                  const formData = {
                    title: serviceData.title || "",
                    slug: serviceData.slug || "",
                    description: serviceData.description || "",
                    shortDescription:
                      serviceData.shortDescription || "",
                    detailedDescription:
                      serviceData.detailedDescription || "",
                    icon: serviceData.icon || "",
                    images: {
                      primary: serviceData.images?.primary || "",
                      banner: serviceData.images?.banner || "",
                      thumbnail: serviceData.images?.thumbnail || "",
                      gallery: serviceData.images?.gallery || [],
                    },
                    features: serviceData.features || [],
                    conditionsTreated:
                      serviceData.conditionsTreated || [],
                    procedures: serviceData.procedures || [],
                    doctors: serviceData.doctors || [],
                    stats: {
                      successRate:
                        serviceData.stats?.successRate || "0",
                      patientsTreated:
                        serviceData.stats?.patientsTreated || "0",
                      yearsExperience:
                        serviceData.stats?.yearsExperience || "0",
                      satisfactionRate:
                        serviceData.stats?.satisfactionRate || "0",
                      specialists:
                        serviceData.stats?.specialists || "",
                    },
                    meta: {
                      keywords: serviceData.meta?.keywords || [],
                      seoTitle: serviceData.meta?.seoTitle || "",
                      seoDescription:
                        serviceData.meta?.seoDescription || "",
                    },
                    faqs: serviceData.faqs || [],
                    consultationInfo: {
                      duration:
                        serviceData.consultationInfo?.duration || "",
                      preparation:
                        serviceData.consultationInfo?.preparation ||
                        "",
                      followUp:
                        serviceData.consultationInfo?.followUp || "",
                      emergencyContact:
                        serviceData.consultationInfo
                          ?.emergencyContact || "",
                    },
                    isActive: serviceData.isActive ?? true,
                    order: serviceData.order || 0,
                    category: serviceData.category || "specialty",
                  };
                  form.reset(formData);
                  toast.info("Form reset to original values");
                }
              }}
              disabled={false || isServiceLoading}
            >
              Reset to Original
            </Button>
            <Button type="submit" disabled={false}>
              {false ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Updating Service...
                </>
              ) : (
                "Update Service"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
