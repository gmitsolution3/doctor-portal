// components/AuthGuard.tsx
"use client";

import { useEffect, useState } from "react";
import { ReactNode } from "react";

export function AuthGuard({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://doctor-portal-system-backend.vercel.app/api/v1/auth/me",
      { credentials: "include" },
    )
      .then(async (res) => {
        if (!res.ok) {
          window.location.href = "/login";
        } else {
          setLoading(false);

          console.log(await res.json());
        }
      })
      .catch(() => {
        window.location.href = "/login";
      });
  }, []);

  if (loading) {
    return <div className="p-4">Checking session...</div>;
  }

  return children;
}
