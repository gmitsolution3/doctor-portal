import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { UseFormReturn } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ScheduleTabProps {
  form: UseFormReturn<any>;
}

export default function ScheduleTab({ form }: ScheduleTabProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Consultation Hours</CardTitle>
            <CardDescription>Daily schedule</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="startTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Time</FormLabel>
                  <FormControl>
                    <Input placeholder="10:00 AM" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="endTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End Time</FormLabel>
                  <FormControl>
                    <Input placeholder="4:00 PM" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Session Details</CardTitle>
            <CardDescription>Consultation settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="consultationFee"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Consultation Fee (BDT)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      placeholder="1200"
                      {...field}
                      onChange={e => field.onChange(parseInt(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="sessionDuration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Session Duration (Minutes)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="5"
                      placeholder="20"
                      {...field}
                      onChange={e => field.onChange(parseInt(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Schedule Summary</CardTitle>
          <CardDescription>Calculated based on your settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Daily Slots</p>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary">
                  {calculateDailySlots(
                    form.watch('startTime'),
                    form.watch('endTime'),
                    form.watch('sessionDuration')
                  )}
                </Badge>
                <span className="text-sm">available slots</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Working Hours</p>
              <div className="text-lg font-semibold">
                {form.watch('startTime')} - {form.watch('endTime')}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Session Length</p>
              <div className="text-lg font-semibold">
                {form.watch('sessionDuration')} minutes
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function calculateDailySlots(startTime: string, endTime: string, duration: number) {
  if (!startTime || !endTime || !duration) return 0;
  
  // Simple calculation - in production, parse times properly
  const start = parseInt(startTime);
  const end = parseInt(endTime);
  const hours = Math.abs(end - start);
  
  return Math.floor((hours * 60) / duration);
}