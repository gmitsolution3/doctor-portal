import Container from "../reusable/Container";
import { User, Calendar, Video, RefreshCw } from "lucide-react";

const timelineData = [
  {
    title: "My Values",
    description:
      "My approach to healthcare is centered on understanding the person behind every patient. I believe effective treatment begins with empathy.",
    icon: User,
  },
  {
    title: "Easy Appointment",
    description:
      "A collaborative approach where patients are partners in their own healthcare journey.",
    icon: Calendar,
  },
  {
    title: "Live Video Consultancy",
    description:
      "Get expert medical advice from the comfort of your home through secure video consultations.",
    icon: Video,
  },
  {
    title: "Routine Followup",
    description:
      "Continuous care and follow-ups ensure long-term health and treatment success.",
    icon: RefreshCw,
  },
];

export default function Stepper() {
  return (
    <section className="relative py-[80px] bg-white">
      <Container>
        {/* Heading */}
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <h2 className="text-heading-primary text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 px-4">
            Why I’m better than other{" "}
            <span className="text-primary">Doctor?</span>
          </h2>
          <p className="max-w-full sm:max-w-2xl md:max-w-xl mx-auto text-paragraph-secondary text-sm md:text-base px-4">
            Hello! I’m Dr. Lorem Ipsum, a dedicated physician with a
            deep passion for helping people live healthier
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto mt-15 lg:mt-0">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 border-l-2 border-dashed border-gray-200" />

          <div className="space-y-16">
            {timelineData.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex items-center${
                    isLeft ? "justify-start" : "justify-end"
                  }`}
                >
                  {/* Card */}
                  <div
                    className={`w-full md:w-[45%] bg-white shadow-md rounded-xl p-6 ${
                      isLeft ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <h3 className="text-lg font-semibold text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">
                      {item.description}
                    </p>
                  </div>

                  {/* Icon */}
                  <div className="absolute left-1/2 -translate-x-1/2 bg-white p-3 rounded-full shadow-md border -top-8 md:-top-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
