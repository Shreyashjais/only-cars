"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useInspectionStore } from "@/store/inspectionStore";

export default function InspectionInitializer() {
  const params = useSearchParams();
  const setPlan = useInspectionStore((s) => s.setPlan);

  useEffect(() => {
    const plan = params.get("plan");

    if (plan === "essential" || plan === "premium" || plan === "dealer") {
      setPlan(plan);
    }
  }, [params, setPlan]);

  return null;
}