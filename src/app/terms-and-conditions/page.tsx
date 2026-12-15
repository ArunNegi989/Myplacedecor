import type { Metadata } from "next";
import PageHero from "@/components/common/PageHero";
import TermsContent from "@/components/legal/TermsContent";

export const metadata: Metadata = {
  title: "Terms & Conditions | MyplaceDecor",
  description:
    "The terms that apply when you use the MyplaceDecor website and engage us for interior design, execution and furniture services.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumb="Terms & Conditions"
        eyebrow="Legal"
        title={
          <>
            Clear terms, <em>no surprises.</em>
          </>
        }
        text="The ground rules for using our website and working with us, from the first consultation to handover and after-sales support."
      />
      <TermsContent />
    </>
  );
}