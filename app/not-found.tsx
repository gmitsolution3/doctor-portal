"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="min-h-[calc(100vh-200px)] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-heading-primary">
          404
        </h1>
        <p className="mt-5 text-xl text-paragraph-third">
          Page you are looking for could not be found.
        </p>

        <div className="mt-10">
          <Button onClick={() => router.replace("/")}>
            {" "}
            <span>
              <ArrowLeft />
            </span>{" "}
            Go Home
          </Button>
        </div>
      </div>
    </main>
  );
}
