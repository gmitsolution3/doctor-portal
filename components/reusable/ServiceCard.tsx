import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface IServiceProps {
  service: {
    _id: string;
    title: string;
    description: string;
    image?: string;
    icon?: string;
    images?: {
      primary?: string;
      thumbnail?: string;
    };
  };
}

export default function ServiceCard({ service }: IServiceProps) {
  const isDefaultPlaceholder =
    !service.icon || service.icon.endsWith("/static/images/services.png");
  const cardImage =
    (!isDefaultPlaceholder ? service.icon : undefined) ||
    service.images?.thumbnail ||
    service.images?.primary ||
    service.icon ||
    "/static/images/services.png";

  return (
    <div className="border-2 border-[#E5E7EB] p-5 rounded-lg hover:border-primary duration-300">
      <div className="text-center">
        <div className="bg-[#EAF2FC] p-3 rounded-full inline-block">
          <Image
            src={cardImage}
            alt="Service Icon"
            height={500}
            width={500}
            className="w-8 h-8 object-cover rounded-full"
          />
        </div>
      </div>

      <div>
        <h3 className="text-heading-primary text-center font-semibold text-xl mt-3">
          {service.title}
        </h3>
        <p className="text-paragraph-secondary text-center mt-2">
          {service.description}
        </p>
      </div>

      <div className="text-center">
        <Button
          variant="ghost"
          className="text-primary hover:text-primary hover:bg-transparent group p-0 mt-4 md:mt-5 font-semibold text-sm md:text-base"
          asChild
        >
          <Link href={`/my-services/${service._id}`}>
            Read More{" "}
            <span className="group-hover:translate-x-1 duration-300 transition-transform">
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
