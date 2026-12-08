import type { Metadata } from "next";
import { PageHeading } from "@/components/SiteChrome";
import { TrustSection, FinalCTA } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Clientele",
  description: "Government bodies, municipal corporations and public enterprises we have worked with.",
  alternates: { canonical: "/clientele/" },
};
export default function Page() {
  return (
    <>
      <PageHeading
        label="Clientele"
        title="From Thane Municipal Corporation to NHAI."
        description="Thane Municipal Corporation is our most frequent client, followed by the Municipal Corporation of Greater Mumbai and MMRDA."
        image="/images/buildings/tembha-hospital.webp"
      />
      <TrustSection />
      <FinalCTA />
    </>
  );
}
