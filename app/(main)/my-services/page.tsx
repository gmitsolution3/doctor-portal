import { Suspense } from "react";
import Container from "@/components/reusable/Container";
import { getServices } from "@/lib/services/getServices";
import ServiceCardLoader from "@/components/reusable/loader/ServiceCardLoader";
import ServiceCard from "@/components/reusable/ServiceCard";

export const dynamic = "force-dynamic";

export default async function MyServices() {
  const serviceList = (await getServices()) ?? [];

  return (
    <section className="py-12 md:py-16 lg:py-[80px]">
      <Container>
        <div>
          <h2 className="text-heading-primary font-bold text-base md:text-4xl">
            My Services
          </h2>
        </div>

        <div className="w-full lg:basis-1/2 order-1 lg:order-2 mt-20">
          {serviceList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 md:gap-5 mb-6 md:mb-8">
              {serviceList?.map((service) => (
                <Suspense
                  key={service._id}
                  fallback={<ServiceCardLoader />}
                >
                  <ServiceCard service={service} />
                </Suspense>
              ))}
            </div>
          ) : (
            <h3 className="text-center my-5 font-bold text-3xl">
              No Services Available!
            </h3>
          )}
        </div>
      </Container>
    </section>
  );
}
