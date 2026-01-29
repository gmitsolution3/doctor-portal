"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, Phone } from "lucide-react";
import Container from "../reusable/Container";
import { socialData } from "@/data/socialData";
import { Facebook, Linkedin, Instagram } from "lucide-react";

import useGetDoctorProfile from "./../../hooks/adminDashboard/settings/useGetDoctorProfile";

export default function HeaderTopBar() {
  const { data, isLoading } = useGetDoctorProfile();

  const doctorInformation = data?.[0] || {};

  console.log(doctorInformation);

  return (
    <section className="py-3 md:py-5 bg-white">
      <Container>
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                height={150}
                width={150}
                src="/static/images/logo.png"
                alt="Header Logo"
                className="w-24 md:w-32 lg:w-38"
                priority
              />
            </Link>
          </div>

          {/* Time and socials - Desktop */}
          <div className="hidden lg:flex items-center">
            {/* doctor's time */}

            {isLoading ? (
              <div className="flex items-center gap-x-3 text-sm text-paragraph-third border-r border-[#E8E8E8] px-6">
                <span className="flex-shrink-0">
                  <div className="w-5 h-5 bg-gray-200 rounded animate-pulse"></div>
                </span>
                <div className="font-medium space-y-2">
                  <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ) : (
              // Your original content here
              <div className="flex items-center gap-x-3 text-sm text-paragraph-third border-r border-[#E8E8E8] px-6">
                <span className="flex-shrink-0">
                  <Clock />
                </span>
                <div className="font-medium">
                  <p>
                    {doctorInformation?.startTime} -{" "}
                    {doctorInformation?.endTime}
                  </p>
                  <p>
                    {new Date().toLocaleString("en-US", {
                      weekday: "long",
                    })}
                  </p>
                </div>
              </div>
            )}

            {/* doctor's contact */}
            {isLoading ? (
              <div className="flex items-center gap-x-3 text-sm text-paragraph-third border-r border-[#E8E8E8] px-6">
                <span className="flex-shrink-0">
                  <div className="w-5 h-5 bg-gray-200 rounded animate-pulse"></div>
                </span>
                <div className="font-medium flex flex-col">
                  <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-x-3 text-sm text-paragraph-third border-r border-[#E8E8E8] px-6">
                <span className="flex-shrink-0">
                  <Phone />
                </span>
                <div className="font-medium flex flex-col">
                  <a
                    href={`tel:${doctorInformation?.contactNumber}}`}
                    className="hover:text-brand-primary transition-colors"
                  >
                    {doctorInformation?.contactNumber}
                  </a>
                </div>
              </div>
            )}

            {/* doctors social */}
            {isLoading ? (
              <div className="px-6 flex gap-x-3">
                <div className="inline-flex bg-gray-200 size-9 rounded-full items-center justify-center animate-pulse"></div>
                <div className="inline-flex bg-gray-200 size-9 rounded-full items-center justify-center animate-pulse"></div>
                <div className="inline-flex bg-gray-200 size-9 rounded-full items-center justify-center animate-pulse"></div>
              </div>
            ) : (
              <div className="px-6 flex gap-x-3">
                <a
                  href={doctorInformation?.socialProfiles?.facebook}
                  className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-9 p-2 text-white rounded-full items-center justify-center transition-all duration-200"
                  target="_blank"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href={doctorInformation?.socialProfiles?.linkedin}
                  className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-9 p-2 text-white rounded-full items-center justify-center transition-all duration-200"
                  target="_blank"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={doctorInformation?.socialProfiles?.instagram}
                  className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-9 p-2 text-white rounded-full items-center justify-center transition-all duration-200"
                  target="_blank"
                >
                  <Instagram size={18} />
                </a>
              </div>
            )}
          </div>

          {/* Social icons only - Tablet */}
          {isLoading ? (
            <div className="hidden md:flex lg:hidden gap-x-2 px-6 flex gap-x-3">
              <div className="inline-flex bg-gray-200 size-9 rounded-full items-center justify-center animate-pulse"></div>
              <div className="inline-flex bg-gray-200 size-9 rounded-full items-center justify-center animate-pulse"></div>
              <div className="inline-flex bg-gray-200 size-9 rounded-full items-center justify-center animate-pulse"></div>
            </div>
          ) : (
            <div className="hidden md:flex lg:hidden gap-x-2">
              <a
                href={doctorInformation?.socialProfiles?.facebook}
                className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-9 p-2 text-white rounded-full items-center justify-center transition-all duration-200"
                target="_blank"
              >
                <Facebook size={18} />
              </a>
              <a
                href={doctorInformation?.socialProfiles?.linkedin}
                className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-9 p-2 text-white rounded-full items-center justify-center transition-all duration-200"
                target="_blank"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={doctorInformation?.socialProfiles?.instagram}
                className="inline-flex bg-brand-primary hover:bg-brand-primary/90 size-9 p-2 text-white rounded-full items-center justify-center transition-all duration-200"
                target="_blank"
              >
                <Instagram size={18} />
              </a>
            </div>
          )}

          {/* Contact info - Mobile (compact) */}
          {isLoading ? (
            <div className="flex md:hidden items-center gap-2 text-xs text-paragraph-third">
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="w-8 h-3.5 bg-gray-200 rounded animate-pulse"></div>
              </div>
            </div>
          ) : (
            <div className="flex md:hidden items-center gap-2 text-xs text-paragraph-third">
              <a
                href={`tel:${doctorInformation?.contactNumber}}`}
                className="flex items-center gap-1 hover:text-brand-primary transition-colors"
              >
                <Phone size={16} />
                <span className="font-medium">Call</span>
              </a>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
