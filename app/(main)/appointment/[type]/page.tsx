import DoctorIntroduction from "@/components/appointment/DoctorIntroduction";
import BookAppointment from "@/components/appointment/BookAppointment";
import { getDoctorInformation } from "@/lib/services/getDoctorInformation";
import { IDoctorProfile } from "@/types/doctorProfile.type";
import { Suspense } from "react";
import DoctorIntroductionLoader from "@/components/reusable/loader/DoctorIntroductionLoader";
import LocationMap from "@/components/home/LocationMap";

export default async function OfflineAppointment({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type: appointmentType } = await params;

  const doctorInformationData = await getDoctorInformation();

  const doctorInformation = doctorInformationData?.[0] || {};

  return (
    <main className="!py-[80px]">
      <div className="max-w-6xl mx-auto px-5 lg:px-0">
        <Suspense fallback={<DoctorIntroductionLoader />}>
          <DoctorIntroduction
            doctorInfo={doctorInformation as IDoctorProfile}
            type={appointmentType}
          />
        </Suspense>

        <div className="mt-10">
          <BookAppointment
            appointmentType={appointmentType}
            doctorInfo={doctorInformation as IDoctorProfile}
          />
        </div>

        <div className="mt-10">
          <LocationMap />
        </div>
      </div>
    </main>
  );
}
