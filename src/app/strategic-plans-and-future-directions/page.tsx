"use client";

import React from "react";
import { StrategicDevelopmentPlan } from "@/components/about/governance-administration/StrategicDevelopmentPlan";

export default function StrategicPlansFutureDirectionsPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc] font-sans text-slate-900 selection:bg-[#002147] selection:text-white">
      <h1 className="sr-only">Strategic Plans and Future Directions</h1>
      <StrategicDevelopmentPlan />
    </div>
  );
}
