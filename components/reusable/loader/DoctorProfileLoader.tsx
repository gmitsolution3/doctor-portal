import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function DoctorProfileLoader() {
  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 rounded-md" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <Skeleton className="h-10 w-32" />
      </div>

      <Card>
        <CardHeader>
          <div className="space-y-2">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-64" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left sidebar skeleton */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-48" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Profile picture skeleton */}
                    <div className="flex flex-col items-center space-y-4">
                      <Skeleton className="h-32 w-32 rounded-full" />
                      <div className="space-y-2 text-center">
                        <Skeleton className="h-6 w-36" />
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-6 w-20 mx-auto" />
                      </div>
                    </div>

                    <Separator />

                    {/* Stepper skeleton */}
                    <div className="space-y-4">
                      {[1, 2, 3, 4, 5].map((item) => (
                        <div
                          key={item}
                          className="flex items-center space-x-4"
                        >
                          <Skeleton className="h-8 w-8 rounded-full" />
                          <Skeleton className="h-4 w-24" />
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main content skeleton */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  {/* Tabs skeleton */}
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {[1, 2, 3, 4, 5].map((tab) => (
                      <Skeleton
                        key={tab}
                        className="h-10 rounded-md"
                      />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Form content skeleton */}
                  <div className="space-y-6">
                    {/* Two-column grid skeleton */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map((field) => (
                        <div key={field} className="space-y-2">
                          <Skeleton className="h-4 w-24" />
                          <Skeleton className="h-10" />
                        </div>
                      ))}
                    </div>

                    {/* Bio skeleton */}
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-32 rounded-md" />
                    </div>

                    {/* Navigation buttons skeleton */}
                    <div className="flex justify-between pt-6">
                      <Skeleton className="h-10 w-24" />
                      <Skeleton className="h-10 w-24" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
