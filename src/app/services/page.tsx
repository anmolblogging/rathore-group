import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { ServicesIndex } from "@/components/LegacyPages";
import { FinalCTA } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Infrastructure and civil construction, solar solutions, CCTV and security, and asphalt and RMC plant.",
  alternates: { canonical: "/services/" },
};
export default function Page() {
  return (
    <>
      <PageHeading
        label="Services"
        title="Construction, plant, solar and CCTV."
        description="Civil construction is our main business. We also run our own asphalt and concrete plants, and supply solar systems and CCTV."
        image="/images/services/infrastructure.webp"
      />
      <ServicesIndex />
      <FinalCTA />
    </>
  );
}
