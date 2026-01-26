import Container from "@/components/reusable/Container";
import Image from "next/image";
import {
  Brain,
  Stethoscope,
  Clock,
  HeartPulse,
  CheckCircle,
  Users,
  Award,
  Star,
  Calendar,
  Phone,
  ChevronRight,
  MapPin,
  AlertCircle,
} from "lucide-react";
import { getServiceById } from "@/lib/services/getServiceById";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const iconMap: Record<string, React.ReactNode> = {
  brain: <Brain className="w-6 h-6" />,
  stethoscope: <Stethoscope className="w-6 h-6" />,
  clock: <Clock className="w-6 h-6" />,
  "heart-pulse": <HeartPulse className="w-6 h-6" />,
};

export default async function MyServiceDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = await getServiceById(id);

  console.log(service);

  if (!service) {
    return (
      <section className="py-12 md:py-16 lg:py-[80px]">
        <Container>
          <div className="text-center">
            <h2 className="text-heading-primary font-bold text-2xl md:text-4xl mb-4">
              Service Not Found
            </h2>
            <p className="text-paragraph">
              The requested service could not be found.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 lg:py-[80px]">
      <Container>
        {/* Hero Section */}
        <div className="mb-12">
          <div className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden mb-8">
            <Image
              src={service?.images?.banner}
              alt={service.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
              <div className="p-6 md:p-8 text-white">
                <h1 className="text-3xl md:text-5xl font-bold mb-2">
                  {service.title}
                </h1>
                <p className="text-lg md:text-xl opacity-90">
                  {service.shortDescription}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Service Overview */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-heading-primary mb-4">
                Service Overview
              </h2>
              <p className="text-paragraph leading-relaxed mb-6">
                {service.detailedDescription}
              </p>

              {/* Key Features */}
              <div className="mt-8">
                <h3 className="text-xl font-bold text-heading-primary mb-6">
                  Key Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {service.features.map(
                    (feature: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="bg-primary/10 p-3 rounded-full">
                          {iconMap[feature.icon] || (
                            <Brain className="w-6 h-6" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-semibold text-heading-primary mb-1">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-paragraph">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Conditions Treated */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-heading-primary mb-6">
                Conditions We Treat
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.conditionsTreated.map(
                  (condition: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-paragraph">
                        {condition}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Procedures */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-heading-primary mb-6">
                Common Procedures
              </h2>
              <div className="space-y-6">
                {service.procedures.map(
                  (procedure: any, index: number) => (
                    <div
                      key={index}
                      className="border-b pb-6 last:border-b-0 last:pb-0"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-heading-primary">
                          {procedure.name}
                        </h3>
                        <span className="bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full">
                          {procedure.duration}
                        </span>
                      </div>
                      <p className="text-paragraph mb-3">
                        {procedure.description}
                      </p>
                      {procedure.preparation && (
                        <div className="flex items-start gap-2 text-sm text-gray-600">
                          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>
                            Preparation: {procedure.preparation}
                          </span>
                        </div>
                      )}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Statistics */}
            <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
              <h3 className="text-xl font-bold text-heading-primary mb-6">
                Service Statistics
              </h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Award className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Success Rate
                      </p>
                      <p className="text-2xl font-bold text-heading-primary">
                        {service.stats.successRate}%
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Patients Treated
                      </p>
                      <p className="text-2xl font-bold text-heading-primary">
                        {service.stats.patientsTreated}+
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <Calendar className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Years Experience
                      </p>
                      <p className="text-2xl font-bold text-heading-primary">
                        {service.stats.yearsExperience}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-yellow-100 p-2 rounded-full">
                      <Star className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Satisfaction Rate
                      </p>
                      <p className="text-2xl font-bold text-heading-primary">
                        {service.stats.satisfactionRate}%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Info */}
            <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
              <h3 className="text-xl font-bold text-heading-primary mb-6">
                Consultation Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-heading-primary">
                      Duration
                    </p>
                    <p className="text-sm text-paragraph">
                      {service?.consultationInfo?.duration}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-heading-primary">
                      Follow-up
                    </p>
                    <p className="text-sm text-paragraph">
                      {service?.consultationInfo?.followUp}
                    </p>
                  </div>
                </div>

                {service?.consultationInfo?.preparation && (
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-heading-primary">
                        Preparation
                      </p>
                      <p className="text-sm text-paragraph">
                        {service.consultationInfo.preparation}
                      </p>
                    </div>
                  </div>
                )}

                {service?.consultationInfo?.emergencyContact && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-heading-primary">
                        Emergency Contact
                      </p>
                      <p className="text-sm text-paragraph">
                        {service?.consultationInfo?.emergencyContact}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <Button
                asChild
                className="w-full mt-6 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                <Link href="/appointment">Book an Appointment</Link>
              </Button>
            </div>

            {/* FAQs */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-heading-primary mb-6">
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {service.faqs.map((faq: any, index: number) => (
                  <div
                    key={index}
                    className="border-b pb-4 last:border-b-0 last:pb-0"
                  >
                    <h4 className="font-semibold text-heading-primary mb-2 flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      {faq.question}
                    </h4>
                    <p className="text-sm text-paragraph">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        {service?.images?.gallery &&
          service?.images?.gallery?.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-heading-primary mb-6">
                Service Gallery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {service?.images?.gallery.map(
                  (image: string, index: number) => (
                    <div
                      key={index}
                      className="relative h-64 rounded-lg overflow-hidden"
                    >
                      <Image
                        src={image}
                        alt={`${service.title} - Image ${index + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ),
                )}
              </div>
            </div>
          )}
      </Container>
    </section>
  );
}

/* import Container from "@/components/reusable/Container";
import { Button } from '@/components/ui/button';
import { Link } from 'next/link';

export default async function MyServiceDetail({ params }: {
  params: Promise<{id: string}>
}) {
  const { id } = await params;

  console.log(id)
  return (
    <section className="py-12 md:py-16 lg:py-[80px]">
      <Container>
        <div>
          <h2 className="text-heading-primary font-bold text-base md:text-4xl">
            Service detail - {id}
          </h2>
        </div>
      </Container>
    </section>
  );
}
 */
