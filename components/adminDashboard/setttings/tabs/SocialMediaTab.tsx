import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { UseFormReturn } from 'react-hook-form';
import { Facebook, Linkedin, Instagram, Twitter } from 'lucide-react';

interface SocialMediaTabProps {
  form: UseFormReturn<any>;
}

export default function SocialMediaTab({ form }: SocialMediaTabProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="socialProfiles.facebook"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center space-x-2">
                <Facebook className="h-4 w-4 text-blue-600" />
                <span>Facebook</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="https://facebook.com/username"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="socialProfiles.linkedin"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center space-x-2">
                <Linkedin className="h-4 w-4 text-blue-700" />
                <span>LinkedIn</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="https://linkedin.com/in/username"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="socialProfiles.instagram"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center space-x-2">
                <Instagram className="h-4 w-4 text-pink-600" />
                <span>Instagram</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="https://instagram.com/username"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="socialProfiles.twitter"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center space-x-2">
                <Twitter className="h-4 w-4 text-blue-400" />
                <span>Twitter/X</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="https://twitter.com/username"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="bg-muted/50 p-4 rounded-lg">
        <h4 className="font-medium mb-2">Profile Links Preview</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {(
            Object.entries(
              (form.watch('socialProfiles') ?? {}) as Record<string, string | undefined>
            )
          )
            .filter(([, url]) => Boolean(url))
            .map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline flex items-center space-x-2"
              >
                <span className="capitalize">{platform}</span>
                <span className="text-muted-foreground truncate">
                  {url}
                </span>
              </a>
            ))}
        </div>
      </div>
    </div>
  );
}