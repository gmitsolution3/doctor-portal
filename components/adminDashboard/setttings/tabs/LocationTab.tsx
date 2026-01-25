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
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">
            Practice Locations
          </h3>
          <p className="text-sm text-muted-foreground">
            Add all locations where the doctor practices
          </p>
        </div>
        <Button type="button" onClick={addLocation}>
          <Plus className="mr-2 h-4 w-4" />
          Add Location
        </Button>
      </div>

      <Separator />

      <div className="space-y-6">
        {locations.map((location: any, index: number) => (
          <div
            key={index}
            className="border rounded-lg p-4 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <h4 className="font-medium">Location {index + 1}</h4>
                {location.isPrimary && (
                  <Badge variant="default">Primary</Badge>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPrimaryLocation(index)}
                  disabled={location.isPrimary}
                  className="text-paragraph-primary"
                >
                  Set as Primary
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeLocation(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormItem>
                <FormLabel>Location Title</FormLabel>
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
                  />
                </FormControl>
              </FormItem>

              <FormItem>
                <FormLabel>Phone</FormLabel>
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
                  />
                </FormControl>
              </FormItem>

              <FormItem className="md:col-span-2">
                <FormLabel>Address Details</FormLabel>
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
                  />
                </FormControl>
              </FormItem>

              <FormItem className="md:col-span-2">
                <FormLabel>Email</FormLabel>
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
                  />
                </FormControl>
              </FormItem>

              <FormItem>
                <FormLabel>Latitude</FormLabel>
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
                  />
                </FormControl>
              </FormItem>

              <FormItem>
                <FormLabel>Longitude</FormLabel>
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
                  />
                </FormControl>
              </FormItem>
            </div>
          </div>
        ))}
      </div>

      {locations.length === 0 && (
        <div className="text-center py-8 border rounded-lg">
          <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h4 className="font-medium mb-2">No locations added</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Add at least one practice location for the doctor
          </p>
          <Button type="button" onClick={addLocation}>
            <Plus className="mr-2 h-4 w-4" />
            Add First Location
          </Button>
        </div>
      )}
    </div>
  );
}
