import type { Metadata } from "next";
import { LandingTestClientPage } from "./LandingTestClientPage";

export const metadata: Metadata = {
  title: {
    absolute: "Få tilbud på 2 minutter | Perfect Blasting",
  },
  description:
    "Udfyld formularen og få et uforpligtende tilbud indenfor 24 timer.",
  alternates: {
    canonical: "/landing-test",
  },
};

export default function LandingTestPage() {
  return <LandingTestClientPage />;
}
