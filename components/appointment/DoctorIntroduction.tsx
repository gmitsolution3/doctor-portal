import React from "react";
import { Facebook, Linkedin, Instagram } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IDoctorProfile } from "@/types/doctorProfile.type";
import Image from "next/image";

export default function DoctorIntroduction({
  doctorInfo,
  type,
}: {
  doctorInfo: IDoctorProfile;
  type: string;
}) {
  return (
    <div className="doctor-profile-container w-full">
      <div className="px-6 py-10 bg-[#F7F7F7] rounded-lg">
        <div className="flex flex-col md:flex-row items-start gap-10">
          {/* Doctor Image */}
          <div className="image-container flex-shrink-0">
            <div className="relative w-82 h-70 rounded-lg overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-lg">
              <Image
                height={800}
                width={800}
                src={doctorInfo.photoUrl as string}
                alt={doctorInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Doctor Information */}
          <div className="info-container flex-1 flex flex-col justify-between min-h-[240px]">
            {/* Name and Online Status */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                  {doctorInfo.name}
                </h1>
                <Badge
                  variant="secondary"
                  className="online-badge-pulse bg-emerald-50 text-emerald-600 border-emerald-200 px-3 py-1 text-xs font-medium"
                >
                  {type}
                </Badge>
              </div>

              {/* Specialty */}
              <p className="text-gray-600 text-base font-medium mb-3">
                {doctorInfo.designation}
              </p>

              {/* Credentials */}
              <p className="text-gray-500 text-sm mb-2">
                {doctorInfo?.qualifications?.join(", ")}
              </p>

              {/* Role */}
              <p className="text-gray-500 text-sm mb-6">
                {doctorInfo.specialization} | {doctorInfo.experience}{" "}
                years
              </p>

              {/* Consultation Button */}
              <Button className="bg-primary text-white px-6 py-2 rounded-md font-medium text-sm shadow-md transition-all duration-300 hover:shadow-lg">
                {doctorInfo.startTime} - {doctorInfo.endTime}
              </Button>

              {/* Role */}
              <p className="text-gray-500 text-sm mt-6 font-semibold">
                Consultant Fee: {doctorInfo.consultationFee} BDT
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="social-icons flex items-center gap-4 mt-6">
              {Object?.keys(doctorInfo?.socialProfiles || {})
                ?.length > 0 &&
                Object?.keys(doctorInfo?.socialProfiles || {})?.map(
                  (platform) => (
                    <a
                      key={platform}
                      href={
                        doctorInfo.socialProfiles[
                          platform as keyof typeof doctorInfo.socialProfiles
                        ]
                      }
                      className="text-gray-400 hover:text-blue-600 transition-all duration-300 hover:-translate-y-1"
                      aria-label={platform}
                      target="_blank"
                    >
                      {platform === "facebook" && (
                        <Facebook className="w-5 h-5" />
                      )}
                      {platform === "linkedin" && (
                        <Linkedin className="w-5 h-5" />
                      )}
                      {platform === "instagram" && (
                        <Instagram className="w-5 h-5" />
                      )}
                    </a>
                  ),
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
