import React from "react";
import { Facebook, Linkedin, Instagram } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DoctorIntroductionSkeleton() {
  return (
    <div className="doctor-profile-container w-full animate-pulse">
      <div className="px-6 py-10 bg-[#F7F7F7] rounded-lg">
        <div className="flex flex-col md:flex-row items-start gap-10">
          {/* Doctor Image Skeleton */}
          <div className="image-container flex-shrink-0">
            <div className="relative w-82 h-70 rounded-lg overflow-hidden bg-gray-300 shadow-lg"></div>
          </div>

          {/* Doctor Information Skeleton */}
          <div className="info-container flex-1 flex flex-col justify-between min-h-[240px]">
            <div>
              {/* Name and Badge Skeleton */}
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-48 bg-gray-300 rounded"></div>
                <Badge
                  variant="secondary"
                  className="bg-gray-300 text-transparent border-gray-300 px-3 py-1 text-xs font-medium w-20 h-6"
                >
                  Online
                </Badge>
              </div>

              {/* Specialty Skeleton */}
              <div className="h-5 w-64 bg-gray-300 rounded mb-3"></div>

              {/* Credentials Skeleton */}
              <div className="h-4 w-72 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 w-56 bg-gray-300 rounded mb-2"></div>

              {/* Role Skeleton */}
              <div className="h-4 w-60 bg-gray-300 rounded mb-6"></div>

              {/* Consultation Button Skeleton */}
              <Button
                disabled
                className="bg-gray-300 text-transparent px-6 py-2 rounded-md font-medium text-sm shadow-md w-32 h-9"
              >
                Loading...
              </Button>

              {/* Fee Skeleton */}
              <div className="h-4 w-40 bg-gray-300 rounded mt-6"></div>
            </div>

            {/* Social Media Icons Skeleton */}
            <div className="social-icons flex items-center gap-4 mt-8">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-5 h-5 bg-gray-300 rounded-full"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
