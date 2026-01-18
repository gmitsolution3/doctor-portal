import DoctorIntroduction from "../../../components/appointment/DoctorIntroduction";
import BookAppointment from "../../../components/appointment/BookAppointment";

export default async function OfflineAppointment({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type: appointmentType } = await params;

  const doctorInfo = {
    doctorName: "Dr. John Doe",
    specialty: "Cardiologist",
    experience: "10 years",
    bio: "Dr. John Doe is a highly experienced cardiologist specializing in heart health and preventive care.",
    photoUrl: "https://i.ibb.co.com/LsT3v8v/Rectangle-21.png",
    consultantFee: 700,
  };

  return (
    <main className="!py-[80px]">
      <div className="max-w-6xl mx-auto">
        <div>
          <DoctorIntroduction
            doctorInfo={doctorInfo}
            type="Offline"
          />
        </div>

        <div className="mt-10">
          <BookAppointment appointmentType={appointmentType} />
        </div>
      </div>
    </main>
  );
}
