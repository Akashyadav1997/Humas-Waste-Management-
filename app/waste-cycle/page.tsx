import type { Metadata } from "next";
import { LivingCycle } from "@/components/waste-cycle/living-cycle";
import "./waste-cycle.css";

export const metadata: Metadata = {
  title: "The Living Cycle — From Waste to Worth",
  description: "Follow the living cycle: from kitchen waste and thoughtful segregation to renewable biogas, healthier soil, farming and measurable impact.",
};

export default function WasteCyclePage() {
  return <LivingCycle />;
}
