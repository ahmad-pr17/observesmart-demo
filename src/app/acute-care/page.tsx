import type { Metadata } from "next";
import { MarketView } from "@/components/MarketView";

export const metadata: Metadata = {
  title: "Acute Care",
  description: "Proximity-verified patient safety for acute care — falls, missed checks, and survey readiness.",
};

export default function Page() {
  return <MarketView slug="acute-care" />;
}
