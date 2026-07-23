import type { Metadata } from "next";
import { MarketView } from "@/components/MarketView";

export const metadata: Metadata = {
  title: "Behavioral Health",
  description: "Proximity-verified patient safety for behavioral health units — elopement, self-harm precautions, and 1:1 reduction.",
};

export default function Page() {
  return <MarketView slug="behavioral-health" />;
}
