import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Plus, X, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { IDoctorLocation } from "@/types";

interface LocationTabProps {
  form: UseFormReturn<any>;
}

export default function LocationTab({ form }: LocationTabProps) {
  const locations = form.watch("locations") || [];

  const addLocation = () => {
    form.setValue("locations", [
      ...locations,
      {
        geolocation: { lat: 0, long: 0 },
        locationInfo: {
          title: "",
          detail: "",
          email: "",
          phone: "",
        },
        isPrimary: locations.length === 0,
      },
    ]);
  };

  const removeLocation = (index: number) => {
    form.setValue(
      "locations",
      locations.filter((_: IDoctorLocation, i: number) => i !== index),
    );
  };

  const setPrimaryLocation = (index: number) => {
    const updated = locations.map((loc: any, i: number) => ({
      ...loc,
      isPrimary: i === index,
    }));
    form.setValue("locations", updated);
  };

  const updateLocation = (
    index: number,
    field: string,
    value: any,
  ) => {
    const updated = [...locations];
    if (field.includes(".")) {
      const [parent, child] = field.split(".");
      updated[index][parent][child] = value;
    } else {
      updated[index][field] = value;
    }
    form.setValue("locations", updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
        <div>
          <h3 className="text-base sm:text-lg font-semibold">
            Practice Locations
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Add all locations where the doctor practices
          </p>
        </div>
        <Button 
          type="button" 
          onClick={addLocation}
          className="w-full sm:w-auto text-xs sm:text-sm px-3 sm:px-4 py-2 h-9 sm:h-10"
        >
          <Plus className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
          Add Location
        </Button>
      </div>

      <Separator />

      <div className="space-y-4 sm:space-y-6">
        {locations.map((location: any, index: number) => (
          <div
            key={index}
            className="border rounded-lg p-3 sm:p-4 space-y-3 sm:space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
              <div className="flex items-center space-x-2">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                <h4 className="font-medium text-sm sm:text-base">Location {index + 1}</h4>
                {location.isPrimary && (
                  <Badge variant="default" className="text-xs">Primary</Badge>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPrimaryLocation(index)}
                  disabled={location.isPrimary}
                  className="text-paragraph-primary text-xs sm:text-sm px-2 sm:px-3 py-1 h-7 sm:h-9"
                >
                  Set as Primary
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeLocation(index)}
                  className="h-7 w-7 sm:h-9 sm:w-9"
                >
                  <X className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Location Title</FormLabel>
                <FormControl>
                  <Input
                    value={location.locationInfo.title}
                    onChange={(e) =>
                      updateLocation(
                        index,
                        "locationInfo.title",
                        e.target.value,
                      )
                    }
                    placeholder="Hospital Name"
                    className="text-xs sm:text-sm h-8 sm:h-10"
                  />
                </FormControl>
              </FormItem>

              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Phone</FormLabel>
                <FormControl>
                  <Input
                    value={location.locationInfo.phone}
                    onChange={(e) =>
                      updateLocation(
                        index,
                        "locationInfo.phone",
                        e.target.value,
                      )
                    }
                    placeholder="+8801712345678"
                    className="text-xs sm:text-sm h-8 sm:h-10"
                  />
                </FormControl>
              </FormItem>

              <FormItem className="sm:col-span-2">
                <FormLabel className="text-xs sm:text-sm">Address Details</FormLabel>
                <FormControl>
                  <Input
                    value={location.locationInfo.detail}
                    onChange={(e) =>
                      updateLocation(
                        index,
                        "locationInfo.detail",
                        e.target.value,
                      )
                    }
                    placeholder="Full address details"
                    className="text-xs sm:text-sm h-8 sm:h-10"
                  />
                </FormControl>
              </FormItem>

              <FormItem className="sm:col-span-2">
                <FormLabel className="text-xs sm:text-sm">Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    value={location.locationInfo.email}
                    onChange={(e) =>
                      updateLocation(
                        index,
                        "locationInfo.email",
                        e.target.value,
                      )
                    }
                    placeholder="location@hospital.com"
                    className="text-xs sm:text-sm h-8 sm:h-10"
                  />
                </FormControl>
              </FormItem>

              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Latitude</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="any"
                    value={location.geolocation.lat}
                    onChange={(e) =>
                      updateLocation(
                        index,
                        "geolocation.lat",
                        parseFloat(e.target.value),
                      )
                    }
                    placeholder="23.8103"
                    className="text-xs sm:text-sm h-8 sm:h-10"
                  />
                </FormControl>
              </FormItem>

              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Longitude</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="any"
                    value={location.geolocation.long}
                    onChange={(e) =>
                      updateLocation(
                        index,
                        "geolocation.long",
                        parseFloat(e.target.value),
                      )
                    }
                    placeholder="90.4125"
                    className="text-xs sm:text-sm h-8 sm:h-10"
                  />
                </FormControl>
              </FormItem>
            </div>
          </div>
        ))}
      </div>

      {locations.length === 0 && (
        <div className="text-center py-6 sm:py-8 border rounded-lg">
          <MapPin className="h-8 w-8 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-3 sm:mb-4" />
          <h4 className="font-medium text-sm sm:text-base mb-1 sm:mb-2">No locations added</h4>
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
            Add at least one practice location for the doctor
          </p>
          <Button 
            type="button" 
            onClick={addLocation}
            className="text-xs sm:text-sm px-3 sm:px-4 py-2 h-9 sm:h-10"
          >
            <Plus className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
            Add First Location
          </Button>
        </div>
      )}
    </div>
  );
}