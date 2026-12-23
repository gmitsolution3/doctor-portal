import { useState } from "react";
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
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface BasicInfoTabProps {
  form: UseFormReturn<any>;
}

export default function BasicInfoTab({ form }: BasicInfoTabProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Handle file selection and auto-upload to Cloudinary
  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    // Validate file type
    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!validTypes.includes(file.type)) {
      setUploadError(
        "Please upload a valid image (JPEG, PNG, GIF, WEBP)",
      );
      return;
    }

    // Validate file size (4MB)
    if (file.size > 4 * 1024 * 1024) {
      setUploadError("File size must be less than 4MB");
      return;
    }

    setSelectedFile(file);
    setUploadError(null);

    await uploadToCloudinary(file);
  };

  // Remove selected image
  const handleRemoveImage = () => {
    if (selectedFile) {
      URL.revokeObjectURL(form.getValues("photoUrl") || "");
    }
    setSelectedFile(null);
    form.setValue("photoUrl", "", { shouldValidate: true });
    setUploadError(null);
  };

  // Upload to Cloudinary
  const uploadToCloudinary = async (fileToUpload?: File) => {
    const targetFile = fileToUpload ?? selectedFile;
    if (!targetFile) {
      setUploadError("Please select an image first");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);

    try {
      // Simulate progress (in real implementation, you'd use Cloudinary's upload progress)
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      // Create form data
      const formData = new FormData();
      formData.append("file", targetFile);
      formData.append(
        "upload_preset",
        process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ||
          "your_upload_preset",
      );
      formData.append("folder", "doctors/profiles");

      // Upload to Cloudinary
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();

      // Set the secure URL from Cloudinary to the form
      form.setValue("photoUrl", data.secure_url, {
        shouldValidate: true,
      });

      // Return the uploaded file and URL for further processing
      return {
        file: selectedFile,
        url: data.secure_url,
        publicId: data.public_id,
        cloudinaryData: data,
      };
    } catch (error) {
      console.error("Upload error:", error);
      setUploadError("Failed to upload image. Please try again.");
      throw error;
    } finally {
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 500);
    }
  };

  // Trigger upload when selected file changes (auto-upload)
  // Or you can call uploadToCloudinary() manually when needed
  const currentPhotoUrl = form.watch("photoUrl");
  const isExternalUrl =
    currentPhotoUrl &&
    currentPhotoUrl.startsWith("http") &&
    !currentPhotoUrl.includes("blob:");

  return (
    <div className="space-y-6">
      {/* Personal Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="Dr. John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="doctor@hospital.com"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="contactNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Number</FormLabel>
              <FormControl>
                <Input placeholder="+8801712345678" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Image Upload Field */}
        <FormItem>
          <FormLabel>Profile Photo</FormLabel>
          <div className="space-y-4">
            {/* File Input */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="photo-upload"
                className="cursor-pointer"
              >
                <div
                  className={cn(
                    "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    "h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90",
                  )}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  {selectedFile || currentPhotoUrl
                    ? "Change Photo"
                    : "Upload Photo"}
                </div>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileSelect}
                  disabled={isUploading}
                />
              </label>

              {isUploading && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => uploadToCloudinary()}
                  disabled={isUploading}
                >
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </Button>
              )}
            </div>

            {/* Upload Progress */}
            {isUploading && (
              <div className="space-y-2">
                <Progress value={uploadProgress} className="w-full" />
                <p className="text-xs text-muted-foreground">
                  Uploading... {uploadProgress}%
                </p>
              </div>
            )}

            {/* Error Message */}
            {uploadError && (
              <p className="text-sm text-destructive">
                {uploadError}
              </p>
            )}

            {/* File Info */}
            {selectedFile && (
              <div className="flex items-center justify-between p-3 bg-muted rounded-md">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-primary/10 rounded flex items-center justify-center">
                    <span className="text-xs font-medium">
                      {selectedFile.name
                        .split(".")
                        .pop()
                        ?.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium truncate max-w-[200px]">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)}{" "}
                      MB
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={handleRemoveImage}
                  disabled={isUploading}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
          <FormMessage>
            {form.formState.errors.photoUrl?.message as string}
          </FormMessage>
        </FormItem>
      </div>

      {/* Image Preview */}
      {(selectedFile || currentPhotoUrl) && (
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <Avatar className="h-32 w-32 border-4 border-background shadow-lg">
              <AvatarImage
                src={currentPhotoUrl}
                alt="Profile preview"
                className="object-cover"
              />
              <AvatarFallback className="text-2xl">
                {form
                  .watch("name")
                  ?.split(" ")
                  .map((n: string) => n[0])
                  .join("")
                  .toUpperCase() || "DR"}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                Profile photo preview
              </p>
              {selectedFile && !isUploading && !isExternalUrl && (
                <Button
                  type="button"
                  onClick={() => uploadToCloudinary()}
                  className="mt-2"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload to Cloudinary
                </Button>
              )}
              {isExternalUrl && (
                <p className="text-xs text-green-600">
                  ✓ Image uploaded
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bio */}
      <FormField
        control={form.control}
        name="bio"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Bio</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Doctor's biography and expertise..."
                className="min-h-[120px] resize-none"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Instructions */}
      <div className="text-sm text-muted-foreground space-y-2">
        <p className="font-medium">Image Requirements:</p>
        <ul className="list-disc list-inside space-y-1 pl-2">
          <li>Maximum file size: 4MB</li>
          <li>Supported formats: JPG, PNG, GIF, WEBP</li>
          <li>Recommended: Square image, at least 400×400 pixels</li>
          <li>Click "Upload to Cloudinary" to save permanently</li>
        </ul>
      </div>
    </div>
  );
}
