"use client";

import dynamic from "next/dynamic";
import { LatLngExpression, LatLngTuple } from "leaflet";
import { Mail } from "lucide-react";

const Map = dynamic(() => import("@/components/reusable/Map"), {
  ssr: false,
});

interface IMapPosition {
  posix: LatLngExpression | LatLngTuple;
}

export default function MapCard({ posix }: IMapPosition) {
  return (
    <div className="bg-white p-2 rounded-lg w-full">
      <div className="w-[100%] h-[500px]">
        <Map posix={posix} />
      </div>

      <div className="mt-5 max-w-xl mx-auto text-center py-5">
        <h3 className="text-heading-primary font-semibold text-lg">Location 01</h3>
        <p className="text-paragraph-secondary mt-2">1/A Segun Bagicha Rd, Dhaka 1000</p>

        <p className="text-primary flex items-center justify-center mt-5 text-[15px] font-medium gap-x-2">
          <span>
            <Mail size={18} />
          </span>{" "}
          info@sdfdfsdfsdf.org
        </p>
      </div>
    </div>
  );
}
