import DoctorIntroduction from "@/components/appointment/DoctorIntroduction";
import BookAppointment from "@/components/appointment/BookAppointment";
import { getDoctorInformation } from "@/lib/services/getDoctorInformation";
import { IDoctorProfile } from "@/types/doctorProfile.type";
import { Suspense } from "react";
import DoctorIntroductionLoader from "@/components/reusable/loader/DoctorIntroductionLoader";

export default async function OfflineAppointment({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type: appointmentType } = await params;

  const doctorInformationData = await getDoctorInformation();

  const doctorInformation: IDoctorProfile =
    doctorInformationData?.data[0] || {};

  return (
    <main className="!py-[80px]">
      <div className="max-w-6xl mx-auto">
        <Suspense fallback={<DoctorIntroductionLoader />}>
          <DoctorIntroduction
            doctorInfo={doctorInformation}
            type={appointmentType}
          />
        </Suspense>

        <div className="mt-10">
          <BookAppointment appointmentType={appointmentType} />
        </div>
      </div>
    </main>
  );
}
