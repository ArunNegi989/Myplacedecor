import type { Metadata } from "next";
import PageHero from "@/components/common/PageHero";
import PrivacyContent from "@/components/legal/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | MyplaceDecor",
  description:
    "How MyplaceDecor collects, uses and protects the information you share with us through our website, enquiry forms and WhatsApp.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        crumb="Privacy Policy"
        eyebrow="Legal"
        title={
          <>
            Your privacy, <em>our responsibility.</em>
          </>
        }
        text="A plain-language explanation of what information we collect, why we collect it and how we look after it."
      />
      <PrivacyContent />
    </>
  );
}